import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GoogleGenAI, LiveSession, LiveServerMessage, Modality, Blob } from '@google/genai';
import { CloseIcon } from './icons/CloseIcon';
import { MicrophoneIcon } from './icons/MicrophoneIcon';
import { AlertTriangleIcon } from './icons/AlertTriangleIcon';

// --- Audio Helper Functions (as per guidelines) ---

function decode(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

function encode(bytes: Uint8Array): string {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function createBlob(data: Float32Array): Blob {
  const l = data.length;
  const int16 = new Int16Array(l);
  for (let i = 0; i < l; i++) {
    int16[i] = data[i] * 32768;
  }
  return {
    data: encode(new Uint8Array(int16.buffer)),
    mimeType: 'audio/pcm;rate=16000',
  };
}

// --- Component ---

type Status = 'idle' | 'requesting_mic' | 'connecting' | 'listening' | 'speaking' | 'error' | 'closed';
type TranscriptItem = { speaker: 'user' | 'model'; text: string; id: number };

interface LiveConversationProps {
  isOpen: boolean;
  onClose: () => void;
}

const LiveConversation: React.FC<LiveConversationProps> = ({ isOpen, onClose }) => {
  const [isRendered, setIsRendered] = useState(isOpen);
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [transcript, setTranscript] = useState<TranscriptItem[]>([]);
  const currentInputRef = useRef('');
  const currentOutputRef = useRef('');

  const [userInterim, setUserInterim] = useState('');
  const [modelInterim, setModelInterim] = useState('');

  const sessionPromiseRef = useRef<Promise<LiveSession> | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);
  const mediaStreamSourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const nextStartTimeRef = useRef(0);
  const audioSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  useEffect(() => {
    if (isOpen) {
      setIsRendered(true);
      startConversation();
    } else {
      stopConversation();
    }

    return () => {
      stopConversation();
    };
  }, [isOpen]);

  const handleAnimationEnd = () => {
    if (!isOpen) {
      setIsRendered(false);
    }
  };

  const stopConversation = useCallback(() => {
    if (sessionPromiseRef.current) {
      sessionPromiseRef.current.then(session => session.close());
      sessionPromiseRef.current = null;
    }

    if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach(track => track.stop());
        mediaStreamRef.current = null;
    }

    if (scriptProcessorRef.current) {
        scriptProcessorRef.current.disconnect();
        scriptProcessorRef.current = null;
    }

    if (mediaStreamSourceRef.current) {
        mediaStreamSourceRef.current.disconnect();
        mediaStreamSourceRef.current = null;
    }
    
    if (inputAudioContextRef.current && inputAudioContextRef.current.state !== 'closed') {
        inputAudioContextRef.current.close();
    }
    if (outputAudioContextRef.current && outputAudioContextRef.current.state !== 'closed') {
        outputAudioContextRef.current.close();
    }

    audioSourcesRef.current.forEach(source => source.stop());
    audioSourcesRef.current.clear();

    setStatus('closed');
  }, []);

  const startConversation = useCallback(async () => {
    if (sessionPromiseRef.current) return;
    setTranscript([]);
    setStatus('requesting_mic');

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

        mediaStreamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });
        
        inputAudioContextRef.current = new ((window as any).AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
        outputAudioContextRef.current = new ((window as any).AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });

        sessionPromiseRef.current = ai.live.connect({
            model: 'gemini-2.5-flash-native-audio-preview-09-2025',
            callbacks: {
                onopen: () => {
                    setStatus('listening');
                    if (!inputAudioContextRef.current || !mediaStreamRef.current) return;
                    
                    mediaStreamSourceRef.current = inputAudioContextRef.current.createMediaStreamSource(mediaStreamRef.current);
                    scriptProcessorRef.current = inputAudioContextRef.current.createScriptProcessor(4096, 1, 1);
                    
                    scriptProcessorRef.current.onaudioprocess = (audioProcessingEvent) => {
                        const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
                        const pcmBlob = createBlob(inputData);
                        if (sessionPromiseRef.current) {
                            sessionPromiseRef.current.then((session) => {
                                session.sendRealtimeInput({ media: pcmBlob });
                            });
                        }
                    };
                    
                    mediaStreamSourceRef.current.connect(scriptProcessorRef.current);
                    scriptProcessorRef.current.connect(inputAudioContextRef.current.destination);
                },
                onmessage: async (message: LiveServerMessage) => {
                    const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData.data;
                    if (base64Audio) {
                        setStatus('speaking');
                        const outputCtx = outputAudioContextRef.current;
                        if (!outputCtx) return;
                        
                        nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outputCtx.currentTime);
                        
                        const audioBuffer = await decodeAudioData(decode(base64Audio), outputCtx, 24000, 1);
                        const source = outputCtx.createBufferSource();
                        source.buffer = audioBuffer;
                        source.connect(outputCtx.destination);
                        
                        source.addEventListener('ended', () => {
                            audioSourcesRef.current.delete(source);
                            if (audioSourcesRef.current.size === 0) {
                                setStatus('listening');
                            }
                        });

                        source.start(nextStartTimeRef.current);
                        nextStartTimeRef.current += audioBuffer.duration;
                        audioSourcesRef.current.add(source);
                    }

                    if (message.serverContent?.outputTranscription) {
                        modelInterim !== "" ? setModelInterim(prev => prev + message.serverContent.outputTranscription.text) : setModelInterim(message.serverContent.outputTranscription.text);
                    }
                    if (message.serverContent?.inputTranscription) {
                        setUserInterim(message.serverContent.inputTranscription.text);
                        currentInputRef.current = message.serverContent.inputTranscription.text;
                    }
                    
                    if (message.serverContent?.turnComplete) {
                        const finalInput = currentInputRef.current.trim();
                        const finalOutput = modelInterim.trim();

                        if (finalInput) {
                            setTranscript(prev => [...prev, { speaker: 'user', text: finalInput, id: Date.now() }]);
                        }
                        if (finalOutput) {
                            setTranscript(prev => [...prev, { speaker: 'model', text: finalOutput, id: Date.now() + 1 }]);
                        }
                        
                        currentInputRef.current = '';
                        setUserInterim('');
                        setModelInterim('');
                    }

                    if (message.serverContent?.interrupted) {
                        audioSourcesRef.current.forEach(source => source.stop());
                        audioSourcesRef.current.clear();
                        nextStartTimeRef.current = 0;
                        setStatus('listening');
                    }
                },
                onerror: (e: ErrorEvent) => {
                    console.error('Live session error:', e);
                    setErrorMessage('연결 중 오류가 발생했습니다.');
                    setStatus('error');
                    stopConversation();
                },
                onclose: (e: CloseEvent) => {
                    setStatus('closed');
                    stopConversation();
                },
            },
            config: {
                responseModalities: [Modality.AUDIO],
                speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } } },
                systemInstruction: "You are a friendly, helpful, and concise AI assistant named NEKBLE. Your voice should be warm and engaging. Keep your answers brief and to the point unless asked for details.",
                inputAudioTranscription: {},
                outputAudioTranscription: {},
            },
        });
        setStatus('connecting');

    } catch (err: any) {
        console.error('Failed to start conversation:', err);
        let msg = '음성 대화를 시작할 수 없습니다.';
        if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
            msg = '마이크 접근 권한이 필요합니다.';
        }
        setErrorMessage(msg);
        setStatus('error');
    }
  }, []);

  if (!isRendered) return null;

  const statusText: Record<Status, string> = {
    idle: '대기 중',
    requesting_mic: '마이크 권한 요청 중...',
    connecting: 'AI 연결 중...',
    listening: '듣고 있어요...',
    speaking: 'AI 응답 중...',
    error: '오류',
    closed: '연결 종료됨'
  };

  const orbAnimationClass = status === 'listening' ? 'orb-listening' : status === 'speaking' ? 'orb-speaking' : 'orb-base';

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-900/50 dark:bg-black/70 backdrop-blur-xl ${isOpen ? 'animate-fade-in' : 'animate-fade-out'}`}
      onAnimationEnd={handleAnimationEnd}
      role="dialog"
      aria-modal="true"
    >
        <button onClick={onClose} className="absolute top-5 right-5 p-2 rounded-full text-white/70 hover:text-white hover:bg-white/10" aria-label="대화 종료">
            <CloseIcon className="w-8 h-8"/>
        </button>

        <div className="flex-1 flex flex-col items-center justify-center w-full max-w-2xl px-4 pt-20">
            <div className="flex-1 w-full transcript-container overflow-y-auto custom-scrollbar flex flex-col-reverse">
                <div className="pb-4">
                  {modelInterim && <div className="text-left text-xl text-white/80 p-3">{modelInterim}</div>}
                  {userInterim && <div className="text-right text-xl text-blue-300 p-3">{userInterim}</div>}
                  {transcript.slice().reverse().map(item => (
                      <div key={item.id} className={`w-full flex ${item.speaker === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`my-1 px-4 py-2 rounded-2xl max-w-[80%] text-xl ${item.speaker === 'user' ? 'bg-blue-500/50 text-blue-100 rounded-br-none' : 'bg-white/10 text-white rounded-bl-none'}`}>
                            {item.text}
                          </div>
                      </div>
                  ))}
                </div>
            </div>
        </div>

        <div className="w-full flex-shrink-0 pb-[calc(var(--safe-bottom)+2rem)] pt-6 flex flex-col items-center justify-center gap-4">
            {status === 'error' ? (
                <div className="flex flex-col items-center gap-2 text-red-400">
                    <AlertTriangleIcon className="w-10 h-10" />
                    <p className="text-lg font-semibold">{errorMessage}</p>
                </div>
            ) : (
                <>
                    <div className={`relative w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center transition-all duration-300 ${orbAnimationClass}`}>
                        <MicrophoneIcon className="w-10 h-10 sm:w-14 sm:h-14 text-white" />
                    </div>
                    <p className="text-lg font-semibold text-white/80 h-6">{statusText[status]}</p>
                </>
            )}
        </div>
    </div>
  );
};

export default LiveConversation;
