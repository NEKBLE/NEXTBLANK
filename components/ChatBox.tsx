import React, { useState, useRef, useEffect } from 'react';
import type { Chat } from '@google/genai';
import { SendIcon, MessageSquareIcon, ExternalLinkIcon } from './Icons';

interface ChatMessage {
    role: 'user' | 'model';
    text: string;
    id?: number;
    sources?: { uri: string; title: string }[];
}

interface ChatBoxProps {
    chat: Chat;
    keyword: string;
}

// Helper component to render markdown (bold) text
const FormattedMessage: React.FC<{ text: string }> = ({ text }) => {
    const parts = text.split(/(\*\*.*?\*\*)/g).filter(Boolean);
    return (
        <>
            {parts.map((part, index) => {
                if (part.startsWith('**') && part.endsWith('**')) {
                    return <strong key={index}>{part.slice(2, -2)}</strong>;
                }
                return <span key={index}>{part}</span>;
            })}
        </>
    );
};


const ChatBox: React.FC<ChatBoxProps> = ({ chat, keyword }) => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isSending, setIsSending] = useState(false);
    const [showSuggestions, setShowSuggestions] = useState(true);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const isInitialMount = useRef(true);

    useEffect(() => {
        if (isInitialMount.current) {
            isInitialMount.current = false;
        } else {
            messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages.length]);

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            const scrollHeight = textareaRef.current.scrollHeight;
            textareaRef.current.style.height = `${scrollHeight}px`;
        }
    }, [input]);

    const sendMessage = async (messageText: string) => {
        const trimmedMessage = messageText.trim();
        if (!trimmedMessage || isSending) return;

        setShowSuggestions(false);
        const userMessage: ChatMessage = { role: 'user', text: trimmedMessage, id: Date.now() };
        setIsSending(true);
        setInput('');

        const modelMessageId = Date.now() + 1;
        setMessages(prev => [...prev, userMessage, { role: 'model', text: '', id: modelMessageId }]);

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

        } catch (error: any) {
            console.error("Chat error:", error);
            const errorMessageText = "죄송합니다, 답변을 생성하는 중에 오류가 발생했습니다. 잠시 후 다시 시도해주세요.";
            setMessages(prev => prev.map(msg => 
                msg.id === modelMessageId ? { ...msg, text: errorMessageText } : msg
            ));
        }

        if (streamedText.trim() === '') {
            const emptyMessageText = "AI가 답변을 생성하지 않았습니다. 다른 방식으로 질문해보세요.";
            setMessages(prev => prev.map(msg => 
                msg.id === modelMessageId ? { ...msg, text: emptyMessageText } : msg
            ));
        }

        setIsSending(false);
        setTimeout(() => {
            textareaRef.current?.focus();
            if (textareaRef.current) {
                textareaRef.current.style.height = 'auto'; // Reset height
            }
        }, 0);
    };
    
    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        sendMessage(input);
    };
    
    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage(input);
        }
    };
    
    const handleSuggestionClick = (suggestion: string) => {
        sendMessage(suggestion);
    };

    const suggestions = [
        "지금 가장 최신 소식은 뭐야?",
        "이 사건의 배경은 뭐야?",
        "관련해서 다른 기사도 찾아줘.",
    ];
    
    return (
        <div className="mt-4 pt-4 border-t border-black/10 dark:border-white/10">
            <div className="flex items-center gap-2 mb-2 px-1 flex-shrink-0">
                <MessageSquareIcon className="w-4 h-4 text-blue-500 dark:text-blue-400" />
                <h3 className="font-bold text-base text-slate-800 dark:text-neutral-100">더 물어보기</h3>
            </div>
            <div className="flex-grow space-y-3 pr-2">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex flex-col w-full ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                        <div className={`flex items-end gap-2 w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[85%] rounded-2xl px-3.5 py-2 shadow-md ${msg.role === 'user' ? 'bg-blue-500 text-white rounded-br-none' : 'chat-bubble-model rounded-bl-none'}`}>
                                <p className="text-base leading-relaxed whitespace-pre-wrap break-words">
                                    <FormattedMessage text={msg.text} />
                                </p>
                            </div>
                        </div>
                        {msg.role === 'model' && msg.sources && msg.sources.length > 0 && (
                            <div className="max-w-[85%] mt-1.5 pl-2">
                                <div className="flex flex-wrap gap-1.5">
                                    {msg.sources.map((source, index) => (
                                        <a
                                            href={source.uri}
                                            key={`${source.uri}-${index}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-slate-200/70 dark:bg-neutral-700/70 text-slate-600 dark:text-neutral-300 hover:bg-slate-300 dark:hover:bg-neutral-600 transition-colors"
                                            title={source.title}
                                        >
                                            <ExternalLinkIcon className="w-2.5 h-2.5 flex-shrink-0" />
                                            <span className="truncate max-w-[150px] sm:max-w-[200px]">{source.title}</span>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                ))}
                {isSending && messages[messages.length - 1]?.text === '' && (
                     <div className="flex justify-start">
                        <div className="max-w-[80%] rounded-2xl px-3.5 py-2 chat-bubble-model rounded-bl-none shadow-md">
                            <div className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-pulse" style={{ animationDelay: '0s' }}></span>
                              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></span>
                              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></span>
                            </div>
                        </div>
                    </div>
                )}
                {showSuggestions && (
                    <div className="flex flex-wrap gap-1.5 pt-1.5">
                        {suggestions.map(suggestion => (
                            <button
                                key={suggestion}
                                onClick={() => handleSuggestionClick(suggestion)}
                                className="px-2.5 py-1 bg-white/60 dark:bg-neutral-700/60 text-sm text-slate-700 dark:text-neutral-200 rounded-full hover:bg-white dark:hover:bg-neutral-700 transition"
                            >
                                {suggestion}
                            </button>
                        ))}
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>
            <form onSubmit={handleFormSubmit} className="mt-2 pt-2 border-t border-black/5 dark:border-white/10 flex items-end gap-2 flex-shrink-0">
                <textarea
                    ref={textareaRef}
                    rows={1}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="궁금한 점을 물어보세요..."
                    disabled={isSending}
                    className="flex-grow w-full h-10 max-h-28 resize-none py-2 px-3 bg-white/50 dark:bg-neutral-950/50 backdrop-blur-sm text-slate-800 dark:text-neutral-200 placeholder-slate-400 dark:placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg transition-all text-base"
                    aria-label="채팅 입력"
                    style={{ fontSize: '16px' }}
                />
                <button
                    type="submit"
                    disabled={isSending || !input.trim()}
                    className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-lg bg-blue-500 text-white hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-all duration-200 transform-gpu disabled:bg-slate-300 dark:disabled:bg-neutral-600 disabled:cursor-not-allowed"
                    aria-label="전송"
                >
                    {isSending ? <div className="w-4 h-4 border-2 border-white/50 border-t-white rounded-full animate-spin"></div> : <SendIcon className="w-4 h-4" />}
                </button>
            </form>
        </div>
    );
};
export default ChatBox;
