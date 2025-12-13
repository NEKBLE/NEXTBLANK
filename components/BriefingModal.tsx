
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GoogleGenAI, Modality, GenerateContentResponse, Chat } from '@google/genai';
import type { WeatherData } from '../services/weatherService';
import { generateAiBriefingScript, generateAudioForBriefing, startBriefingChatSession, type NewsSummary, type EntertainmentData, type MarketData } from '../services/geminiService';
import type { BreakingNewsItem } from '../types';
import { CloseIcon } from './icons/CloseIcon';
import { AlertTriangleIcon } from './icons/AlertTriangleIcon';
import ChatBox from './ChatBox';

// --- Audio Helper Functions ---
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

// --- Local Icon Components ---
const PlayIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M7 4.5L19 12L7 19.5V4.5Z" />
  </svg>
);
const PauseIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
  </svg>
);
const ReplayIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4"/>
    <path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/>
  </svg>
);

// --- Component ---
type Status = 'idle' | 'generating' | 'playing' | 'paused' | 'finished' | 'error';
type Sentence = { text: string; start: number; end: number };

interface BriefingModalProps {
  isOpen: boolean;
  onClose: () => void;
  keywords: string[];
  weatherData: WeatherData | null;
  newsData: NewsSummary | null;
  entertainmentData: EntertainmentData | null;
  marketData: MarketData | null;
  breakingNews: BreakingNewsItem[] | null;
}

const BriefingModal: React.FC<BriefingModalProps> = (props) => {
    const { isOpen, onClose } = props;
    const [isRendered, setIsRendered] = useState(isOpen);
    const [status, setStatus] = useState<Status>('idle');
    const [errorMessage, setErrorMessage] = useState('');
    const [progress, setProgress] = useState(0);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const [script, setScript] = useState<string | null>(null);
    const [chat, setChat] = useState<Chat | null>(null);

    const audioContextRef = useRef<AudioContext | null>(null);
    const audioSourceRef = useRef<AudioBufferSourceNode | null>(null);
    const audioBufferRef = useRef<AudioBuffer | null>(null);
    const analyserRef = useRef<AnalyserNode | null>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animationFrameIdRef = useRef<number | null>(null);
    const sentencesRef = useRef<Sentence[]>([]);
    const playbackStartedAtRef = useRef(0);
    const pausedAtRef = useRef(0);

    const cleanup = useCallback(() => {
        if (animationFrameIdRef.current) cancelAnimationFrame(animationFrameIdRef.current);
        if (audioSourceRef.current) {
            try { audioSourceRef.current.stop(0); } catch(e) {/* already stopped */}
        }
        if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
            audioContextRef.current.close();
        }
        audioSourceRef.current = null;
        audioContextRef.current = null;
        analyserRef.current = null;
        audioBufferRef.current = null;
        setChat(null);
        setProgress(0);
        setHighlightedIndex(-1);
    }, []);

    useEffect(() => {
        if (isOpen) {
            setIsRendered(true);
            setStatus('idle');
            setErrorMessage('');
            sentencesRef.current = [];
            setScript(null);
            setChat(null);
        } else {
            cleanup();
        }
    }, [isOpen, cleanup]);

    useEffect(() => {
        return cleanup;
    }, [cleanup]);

    const handleAnimationEnd = () => !isOpen && setIsRendered(false);

    const draw = useCallback(() => {
        if (status !== 'playing' || !analyserRef.current || !canvasRef.current || !audioContextRef.current) return;

        const analyser = analyserRef.current;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        
        const bufferLength = analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        analyser.getByteFrequencyData(dataArray);

        const width = canvas.width;
        const height = canvas.height;
        ctx.clearRect(0, 0, width, height);

        const barWidth = (width / bufferLength) * 2.5;
        let x = 0;
        for (let i = 0; i < bufferLength; i++) {
            const barHeight = (dataArray[i] / 255) * height * 0.8;
            const gradient = ctx.createLinearGradient(0, height, 0, height - barHeight);
            gradient.addColorStop(0, '#3b82f6');
            gradient.addColorStop(1, '#6366f1');
            ctx.fillStyle = gradient;
            ctx.fillRect(x, height - barHeight, barWidth, barHeight);
            x += barWidth + 1;
        }

        const currentTime = audioContextRef.current.currentTime - playbackStartedAtRef.current + pausedAtRef.current;
        if (audioBufferRef.current) {
            setProgress((currentTime / audioBufferRef.current.duration) * 100);
        }
        const newIndex = sentencesRef.current.findIndex(s => currentTime >= s.start && currentTime < s.end);
        if (newIndex !== -1 && newIndex !== highlightedIndex) {
            setHighlightedIndex(newIndex);
        }

        animationFrameIdRef.current = requestAnimationFrame(draw);
    }, [status, highlightedIndex]);

    const playAudio = useCallback((resumeTime = 0) => {
        if (!audioBufferRef.current) return;
        if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
            audioContextRef.current.close();
        }

        audioContextRef.current = new ((window as any).AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        const source = audioContextRef.current.createBufferSource();
        source.buffer = audioBufferRef.current;
        
        analyserRef.current = audioContextRef.current.createAnalyser();
        analyserRef.current.fftSize = 256;
        
        source.connect(analyserRef.current);
        analyserRef.current.connect(audioContextRef.current.destination);
        
        audioSourceRef.current = source;
        playbackStartedAtRef.current = audioContextRef.current.currentTime;
        pausedAtRef.current = resumeTime;
        source.start(0, resumeTime);
        setStatus('playing');

        source.onended = () => {
            if (audioSourceRef.current === source) {
                if (audioContextRef.current && audioBufferRef.current && (audioContextRef.current.currentTime - playbackStartedAtRef.current + pausedAtRef.current) >= audioBufferRef.current.duration - 0.1) {
                    setStatus('finished');
                    setProgress(100);
                    setHighlightedIndex(-1);
                }
                if (animationFrameIdRef.current) cancelAnimationFrame(animationFrameIdRef.current);
            }
        };
        draw();
    }, [draw]);

    const handlePlayPause = useCallback(() => {
        if (status === 'playing' && audioContextRef.current) {
            pausedAtRef.current += audioContextRef.current.currentTime - playbackStartedAtRef.current;
            if(audioSourceRef.current) {
                audioSourceRef.current.onended = null;
                audioSourceRef.current.stop();
            }
            if(animationFrameIdRef.current) cancelAnimationFrame(animationFrameIdRef.current);
            setStatus('paused');
        } else if (status === 'paused') {
            playAudio(pausedAtRef.current);
        }
    }, [status, playAudio]);

    const handleStartBriefing = useCallback(async () => {
        cleanup();
        setStatus('generating');
        setErrorMessage('');
        setScript(null);
        setChat(null);
        sentencesRef.current = [];
        
        try {
            // Stage 1: Generate Script
            const generatedScript = await generateAiBriefingScript(
                props.keywords, props.weatherData, props.newsData, 
                props.entertainmentData, null, props.marketData, props.breakingNews
            );
            setScript(generatedScript);
            
            const newChat = startBriefingChatSession(generatedScript);
            setChat(newChat);

            // Stage 2: Generate Audio
            const response = await generateAudioForBriefing(generatedScript);

            const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
            if (!base64Audio) throw new Error('AI가 오디오 응답을 반환하지 않았습니다.');

            const tempAudioContext = new ((window as any).AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
            const decodedBuffer = await decodeAudioData(decode(base64Audio), tempAudioContext, 24000, 1);
            audioBufferRef.current = decodedBuffer;
            await tempAudioContext.close();

            const sentences = generatedScript.match(/[^.!?]+[.!?]+\s*|[^.!?]+$/g) || [generatedScript];
            const totalChars = sentences.reduce((acc, s) => acc + s.length, 0);
            let cumulativeTime = 0;
            sentencesRef.current = sentences.map(text => {
                const duration = (text.length / totalChars) * decodedBuffer.duration;
                const sentence = { text, start: cumulativeTime, end: cumulativeTime + duration };
                cumulativeTime += duration;
                return sentence;
            });

            playAudio();
        } catch (error: any) {
            console.error("Briefing failed:", error);
            setErrorMessage(error.message || "브리핑을 생성하지 못했습니다. 다시 시도해주세요.");
            setStatus('error');
        }
    }, [props, cleanup, playAudio]);

    if (!isRendered) return null;

    const showPlayer = ['playing', 'paused', 'finished'].includes(status);

    return (
        <div
            className={`fixed inset-0 z-50 flex flex-col p-4 bg-slate-900/50 dark:bg-black/70 backdrop-blur-xl ${isOpen ? 'animate-fade-in' : 'animate-fade-out'}`}
            onAnimationEnd={handleAnimationEnd} role="dialog" aria-modal="true"
        >
            <header className="flex-shrink-0 flex justify-between items-center pt-safe-top text-white">
                <h2 className="text-xl font-bold">오늘의 AI 브리핑</h2>
                <button onClick={onClose} className="p-2 rounded-full text-white/70 hover:text-white hover:bg-white/10" aria-label="브리핑 종료">
                    <CloseIcon className="w-6 h-6"/>
                </button>
            </header>

            <main className="flex-1 flex flex-col items-center justify-center text-center text-white min-h-0 w-full max-w-3xl mx-auto">
                {status === 'idle' && (
                    <div className="flex flex-col items-center animate-fade-in">
                        <h3 className="text-3xl font-bold">오늘의 주요 소식을 들어보세요</h3>
                        <p className="mt-2 text-white/70">아래 재생 버튼을 눌러 AI 브리핑을 시작하세요.</p>
                    </div>
                )}
                {status === 'generating' && (
                    <div className="w-full h-full flex flex-col items-center justify-center animate-fade-in">
                        <div className="flex-shrink-0 flex flex-col items-center">
                            <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
                            <p className="mt-4 text-lg font-semibold">{script ? '음성 생성 중...' : 'AI 브리핑 스크립트 생성 중...'}</p>
                            <p className="mt-1 text-white/70">잠시만 기다려 주세요.</p>
                        </div>
                        {script && (
                            <div className="w-full flex-1 overflow-y-auto custom-scrollbar mt-4 p-4 glass-inner-card rounded-2xl min-h-0">
                                <p className="text-xl text-left leading-relaxed whitespace-pre-wrap opacity-60">
                                    {script}
                                </p>
                            </div>
                        )}
                    </div>
                )}
                {status === 'error' && (
                    <div className="flex flex-col items-center gap-2 text-red-400 animate-fade-in">
                        <AlertTriangleIcon className="w-10 h-10" />
                        <p className="text-lg font-semibold">{errorMessage}</p>
                    </div>
                )}
                {showPlayer && (
                    <div className="w-full h-full flex flex-col items-center justify-center min-h-0 animate-fade-in">
                        <canvas ref={canvasRef} className="w-full h-24" />
                        <div className="w-full flex-1 overflow-y-auto custom-scrollbar mt-4 p-4 glass-inner-card rounded-2xl">
                            <p className="text-xl text-left leading-relaxed whitespace-pre-wrap">
                                {sentencesRef.current.map((s, i) => (
                                    <span key={i} className={`transition-opacity duration-300 ${highlightedIndex === i ? 'opacity-100 font-semibold' : 'opacity-60'}`}>
                                        {s.text}
                                    </span>
                                ))}
                            </p>
                        </div>
                         {chat && (
                            <div className="w-full mt-4 text-left">
                                <ChatBox chat={chat} keyword="AI 브리핑"/>
                            </div>
                        )}
                    </div>
                )}
            </main>

            <footer className="flex-shrink-0 w-full flex flex-col items-center justify-center pt-6 pb-[calc(var(--safe-bottom)+1rem)]">
                {showPlayer && (
                    <div className="w-full max-w-3xl mb-4 px-2">
                        <div className="w-full h-1.5 bg-white/20 rounded-full">
                            <div className="h-full bg-blue-400 rounded-full transition-all duration-200" style={{ width: `${progress}%` }}></div>
                        </div>
                    </div>
                )}
                <div className="flex items-center gap-6">
                    {(status === 'idle' || status === 'error') && (
                        <button onClick={handleStartBriefing} className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg transform hover:scale-105 transition" aria-label="브리핑 시작">
                            <PlayIcon className="w-10 h-10 ml-1" />
                        </button>
                    )}
                    {status === 'playing' && (
                        <button onClick={handlePlayPause} className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-slate-800 shadow-lg transform hover:scale-105 transition" aria-label="일시정지">
                            <PauseIcon className="w-9 h-9" />
                        </button>
                    )}
                    {status === 'paused' && (
                         <button onClick={handlePlayPause} className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-slate-800 shadow-lg transform hover:scale-105 transition" aria-label="다시 재생">
                            <PlayIcon className="w-10 h-10 ml-1" />
                        </button>
                    )}
                     {status === 'finished' && (
                        <button onClick={handleStartBriefing} className="w-20 h-20 bg-slate-200 rounded-full flex items-center justify-center text-slate-800 shadow-lg transform hover:scale-105 transition" aria-label="다시 듣기">
                            <ReplayIcon className="w-9 h-9" />
                        </button>
                    )}
                </div>
            </footer>
        </div>
    );
};

export default BriefingModal;
