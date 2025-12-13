
import React, { useState, useEffect, useRef } from 'react';
import { startRealtimeChatSession } from '../services/geminiService';
import type { Chat } from '@google/genai';
import { SendIcon, ExternalLinkIcon, RefreshCwIcon } from './Icons';

interface ChatMessage {
    role: 'user' | 'model';
    text: string;
    id: number;
    sources?: { uri: string; title: string }[];
}

interface AIChatTabProps {
    initialMessage?: string | null;
    onMessageSent?: () => void;
}

// Improved FormattedMessage component to handle bold text and structured lists
const FormattedMessage: React.FC<{ text: string }> = ({ text }) => {
    // Split by newlines to handle paragraphs and lists
    const lines = text.split('\n');

    return (
        <div className="space-y-1">
            {lines.map((line, lineIndex) => {
                const trimmedLine = line.trim();
                if (!trimmedLine) return <br key={lineIndex} />;

                // Check for bullet points (-, *, •)
                const isBullet = /^[-\*•]\s/.test(trimmedLine) || /^\d+\.\s/.test(trimmedLine);
                
                // Parse bold text within the line
                const parts = line.split(/(\*\*.*?\*\*)/g).filter(Boolean);
                const content = parts.map((part, index) => {
                    if (part.startsWith('**') && part.endsWith('**')) {
                        return <strong key={index} className="font-bold text-slate-900 dark:text-white">{part.slice(2, -2)}</strong>;
                    }
                    return <span key={index}>{part}</span>;
                });

                if (isBullet) {
                    return (
                        <div key={lineIndex} className="flex items-start gap-2 pl-1 mb-1">
                            <span className="mt-2 w-1.5 h-1.5 bg-slate-400 dark:bg-slate-500 rounded-full flex-shrink-0 opacity-70"></span>
                            <p className="flex-1 leading-7">{content}</p>
                        </div>
                    );
                }

                return (
                    <p key={lineIndex} className="leading-7 mb-2 last:mb-0">
                        {content}
                    </p>
                );
            })}
        </div>
    );
};

const AIChatTab: React.FC<AIChatTabProps> = ({ initialMessage, onMessageSent }) => {
    const [chat, setChat] = useState<Chat | null>(null);
    const [messages, setMessages] = useState<ChatMessage[]>([
        { 
            role: 'model', 
            text: "안녕하세요! 실시간 트렌드와 뉴스에 대해 무엇이든 물어보세요.", 
            id: 0 
        }
    ]);
    const [input, setInput] = useState('');
    const [isSending, setIsSending] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const hasSentInitialRef = useRef(false);

    const initializeChat = () => {
        const newChat = startRealtimeChatSession();
        setChat(newChat);
    };

    useEffect(() => {
        initializeChat();
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }, [messages]);

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
        }
    }, [input]);

    // Handle initial message (e.g. "Tell me more about...")
    useEffect(() => {
        if (chat && initialMessage && !isSending && !hasSentInitialRef.current) {
            hasSentInitialRef.current = true;
            sendMessage(initialMessage);
            if (onMessageSent) onMessageSent();
        }
    }, [chat, initialMessage, isSending, onMessageSent]);

    const sendMessage = async (messageText: string = input) => {
        const trimmedMessage = messageText.trim();
        if (!trimmedMessage || isSending || !chat) return;

        const userMessage: ChatMessage = { role: 'user', text: trimmedMessage, id: Date.now() };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsSending(true);
        
        // Reset textarea height
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
        }

        const modelMessageId = Date.now() + 1;
        setMessages(prev => [...prev, { role: 'model', text: '', id: modelMessageId }]);

        let streamedText = '';
        const sourcesMap = new Map<string, { uri: string; title: string }>();

        try {
            const responseStream = await chat.sendMessageStream({ message: trimmedMessage });
            
            for await (const chunk of responseStream) {
                if (chunk.text) {
                    streamedText += chunk.text;
                }

                if (chunk.candidates?.[0]?.groundingMetadata?.groundingChunks) {
                    const newSources = chunk.candidates[0].groundingMetadata.groundingChunks
                        .map((c: any) => c.web)
                        .filter((s: any) => s && s.uri && s.title);
                    
                    for (const source of newSources) {
                        sourcesMap.set(source.uri, source);
                    }
                }
                
                const currentSources = Array.from(sourcesMap.values());
                
                setMessages(prev => prev.map(msg => 
                    msg.id === modelMessageId ? { ...msg, text: streamedText, sources: currentSources.length > 0 ? currentSources : undefined } : msg
                ));
            }

        } catch (error) {
            console.error("Chat error:", error);
            setMessages(prev => prev.map(msg => 
                msg.id === modelMessageId ? { ...msg, text: "죄송합니다. 오류가 발생했습니다. 잠시 후 다시 시도해주세요." } : msg
            ));
        } finally {
            setIsSending(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    const handleRefresh = () => {
        setMessages([
            { 
                role: 'model', 
                text: "대화가 초기화되었습니다. 실시간 트렌드와 뉴스에 대해 무엇이든 물어보세요.", 
                id: Date.now() 
            }
        ]);
        hasSentInitialRef.current = false;
        initializeChat();
    };

    return (
        // Use h-[100dvh] to fix the height to the viewport and prevent body scroll.
        // overflow-hidden prevents double scrollbars.
        <div className="flex flex-col h-[100dvh] w-full max-w-5xl mx-auto relative bg-[#f2f2f7] dark:bg-black overflow-hidden">
            
            {/* Header */}
            <div className="flex-shrink-0 pt-[calc(env(safe-area-inset-top)+3.5rem)] px-6 pb-2 flex flex-col bg-[#f2f2f7] dark:bg-black relative z-20">
                 <span className="text-[11px] font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-1">NEKBLE</span>
                 <div className="flex items-end justify-between">
                     <div>
                        <h2 className="text-[34px] font-bold text-gray-900 dark:text-white tracking-tight leading-none">채팅</h2>
                     </div>
                     <div className="flex items-center gap-2 mb-1.5">
                        <button
                            onClick={handleRefresh}
                            className="p-1.5 rounded-full bg-gray-100/50 dark:bg-white/5 border border-black/5 dark:border-white/5 text-slate-500 dark:text-slate-400 hover:bg-gray-200 dark:hover:bg-white/10 transition-all active:scale-90"
                            aria-label="새 채팅"
                        >
                            <RefreshCwIcon className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Messages Area - flex-1 to take available space. pb-[160px] ensures content isn't hidden by the input bar. */}
            <div className="flex-1 overflow-y-auto custom-scrollbar px-4 pt-2 pb-[160px] space-y-6">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex flex-col w-full ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                        <div className={`
                            relative px-5 py-4 text-[16px] shadow-sm break-words max-w-[88%] md:max-w-[75%]
                            ${msg.role === 'user' 
                                ? 'bg-blue-600 text-white rounded-[22px] rounded-tr-sm shadow-blue-500/20' 
                                : 'bg-white dark:bg-[#1c1c1e] border border-gray-100 dark:border-white/5 text-slate-700 dark:text-gray-200 rounded-[22px] rounded-tl-sm shadow-sm'
                            }
                        `}>
                            <FormattedMessage text={msg.text} />
                        </div>

                        {/* Sources (Model only) */}
                        {msg.role === 'model' && msg.sources && msg.sources.length > 0 && (
                            <div className="mt-2.5 ml-2 flex flex-wrap gap-2 max-w-[90%]">
                                {msg.sources.map((source, index) => (
                                    <a
                                        key={index}
                                        href={source.uri}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-white/5 hover:bg-gray-50 dark:hover:bg-white/10 text-xs font-medium text-gray-500 dark:text-gray-400 transition-all border border-gray-200 dark:border-white/5 hover:scale-105 active:scale-95"
                                    >
                                        <ExternalLinkIcon className="w-3 h-3 opacity-70" />
                                        <span className="truncate max-w-[180px]">{source.title}</span>
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
                
                {isSending && messages[messages.length - 1]?.role === 'user' && (
                    <div className="flex justify-start w-full animate-fade-in">
                        <div className="bg-white dark:bg-[#1c1c1e] border border-gray-100 dark:border-white/5 px-5 py-4 rounded-[22px] rounded-tl-sm shadow-sm">
                             <div className="flex gap-1.5">
                                <span className="w-1.5 h-1.5 bg-gray-400/60 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></span>
                                <span className="w-1.5 h-1.5 bg-gray-400/60 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                                <span className="w-1.5 h-1.5 bg-gray-400/60 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} className="h-2" />
            </div>

            {/* Input Area */}
            <div className="absolute bottom-0 left-0 right-0 px-4 pb-[100px] lg:pb-6 pt-6 bg-gradient-to-t from-[#f2f2f7] via-[#f2f2f7] via-60% to-transparent dark:from-black dark:via-black dark:to-transparent z-30">
                <div className="relative flex items-end gap-2 bg-white dark:bg-[#1c1c1e] p-2 rounded-[32px] border border-gray-200 dark:border-white/10 shadow-lg dark:shadow-black/50">
                    <textarea
                        ref={textareaRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="무엇이든 물어보세요..." 
                        disabled={isSending}
                        className="flex-1 max-h-32 min-h-[44px] bg-transparent border-none focus:ring-0 resize-none py-2.5 px-4 text-[16px] text-slate-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 leading-normal"
                        rows={1}
                    />
                    <button
                        onClick={() => sendMessage()}
                        disabled={!input.trim() || isSending}
                        className={`
                            flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center mb-0.5 transition-all duration-200
                            ${input.trim() && !isSending
                                ? 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95 shadow-md' 
                                : 'bg-gray-100 dark:bg-white/10 text-gray-400 dark:text-gray-500 cursor-not-allowed'
                            }
                        `}
                    >
                        <SendIcon className="w-4 h-4 ml-0.5" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AIChatTab;
