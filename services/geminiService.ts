
// @google/genai API client
import { GoogleGenAI, Chat, GenerateContentResponse, type GenerateContentParameters, Modality } from "@google/genai";
import { BreakingNewsItem } from "../types";

// Initialize the Gemini client
if (!process.env.API_KEY) {
    // This is a client-side app, process.env.API_KEY would be replaced by build tools.
}
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

// Use Gemini 2.0 Flash Lite for EVERYTHING to maximize speed
const model = "gemini-2.0-flash-lite-preview-02-05";
const fastModel = "gemini-2.0-flash-lite-preview-02-05";

// --- Type Definitions ---

export interface StockItem {
    stockName: string;
    tickerSymbol: string;
    changeDirection: 'up' | 'down' | 'neutral';
    changeAmount: string;
    reason?: string; // Added for detailed analysis
}

export interface ExchangeRate {
    name: string; // e.g., "USD/KRW", "JPY/KRW"
    value: string;
    change: string;
    changeDirection: 'up' | 'down' | 'neutral';
}

export interface HotTheme {
    name: string;
    reason: string;
    change: string; // Average change e.g., "+2.5%"
}

export interface MarketIndex {
    name: string;
    value: string;
    change: string;
    changePercent: string;
    changeDirection: 'up' | 'down' | 'neutral';
}

export interface MarketData {
    koreanMarketSummary: string;
    koreanTopStocks: StockItem[];
    usMarketSummary: string;
    usTopStocks: StockItem[];
    koreanIndices: MarketIndex[];
    usIndices: MarketIndex[];
    exchangeRates: ExchangeRate[];
    hotThemes: HotTheme[];
    sources?: { uri: string; title: string }[];
}

export interface StockAnalysisItem {
    stockName: string;
    tickerSymbol: string;
    relationToKeyword: string;
    bullCase: string;
    bearCase: string;
}

export interface BatchTrendSummaries {
    [keyword: string]: string;
}

// New Types for Components

export interface TrendAnalysis {
    coreSummary: string;
    mainReasons: string[];
    publicReaction: string;
    historicalContext?: string;
    impact?: string;
    relatedFiguresOrEvents?: string[];
    relatedKeywords?: string[];
}

export interface TrendSummary {
    analysis: TrendAnalysis;
    sources: { uri: string; title: string }[];
}

export interface NewsItemData {
    title: string;
    summary: string;
    emoji?: string;
    link?: string;
}

export interface NewsSummary {
    news: NewsItemData[];
}

export interface ShowItem {
    title: string;
    platform: string;
    summary: string;
}

export interface SportsMatch {
    league: string;
    status: 'finished' | 'upcoming' | 'live';
    teams: string;
    scoreOrTime: string;
}

export interface EntertainmentData {
    shows: ShowItem[];
    newsSummary: NewsSummary;
    sports: {
        matches: SportsMatch[];
        news: NewsItemData[];
    };
}

export interface GameResult {
    sport: string;
    teams: string;
    score: string;
}

export interface UpcomingGame {
    sport: string;
    teams: string;
    time: string;
}

export interface SportsData {
    gameResults: GameResult[];
    upcomingGames: UpcomingGame[];
    newsSummary: NewsSummary;
}

// --- Caching Utilities ---

export const CACHE_DURATION_SUMMARY_MS = 30 * 60 * 1000; // 30 minutes for deep analysis
export const CACHE_DURATION_DASHBOARD_MS = 5 * 60 * 1000; // 5 minutes for dashboard freshness
export const CACHE_DURATION_NAMU_WIKI_MS = 2 * 60 * 1000; // 2 minutes for ranking
export const CACHE_DURATION_BREAKING_NEWS_MS = 5 * 60 * 1000; // 5 minutes for breaking news

export const saveToCache = <T>(key: string, data: T): void => {
    try {
        const item = {
            data,
            timestamp: new Date().getTime(),
        };
        localStorage.setItem(`nekble_cache_${key}`, JSON.stringify(item));
    } catch (error) {
        console.warn("Could not save to cache", error);
    }
};

export const getFromCache = <T>(key: string, durationMs: number): T | null => {
    try {
        const itemStr = localStorage.getItem(`nekble_cache_${key}`);
        if (!itemStr) {
            return null;
        }
        const item = JSON.parse(itemStr);
        const now = new Date().getTime();
        if (now - item.timestamp > durationMs) {
            localStorage.removeItem(`nekble_cache_${key}`);
            return null;
        }
        return item.data;
    } catch (error) {
        console.warn("Could not read from cache", error);
        return null;
    }
};

// --- API Request Queue for Rate Limiting ---
class RequestQueue {
    private queue: Promise<void> = Promise.resolve();
    private minDelay: number;

    constructor(minDelay: number) {
        this.minDelay = minDelay;
    }

    add<T>(operation: () => Promise<T>): Promise<T> {
        return new Promise((resolve, reject) => {
            this.queue = this.queue.then(async () => {
                const start = Date.now();
                try {
                    const result = await operation();
                    resolve(result);
                } catch (err) {
                    reject(err);
                }
                const elapsed = Date.now() - start;
                const remaining = this.minDelay - elapsed;
                if (remaining > 0) {
                    await new Promise(r => setTimeout(r, remaining));
                }
            });
        });
    }
}

// 4000ms delay guarantees max 15 requests/minute to avoid 429
const globalApiQueue = new RequestQueue(4000);


// --- Gemini API Call Utilities ---

const extractJson = <T>(text: string): T => {
    const match = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
    if (match) {
        try {
            return JSON.parse(match[1]) as T;
        } catch (e) {
            console.warn("Failed to parse markdown code block, attempting heuristic extraction", e);
        }
    }

    const firstOpenBrace = text.indexOf('{');
    const firstOpenBracket = text.indexOf('[');
    let startIndex = -1;

    if (firstOpenBrace !== -1 && firstOpenBracket !== -1) {
        startIndex = Math.min(firstOpenBrace, firstOpenBracket);
    } else if (firstOpenBrace !== -1) {
        startIndex = firstOpenBrace;
    } else {
        startIndex = firstOpenBracket;
    }

    if (startIndex === -1) {
         throw new Error("API 응답에서 JSON 시작 괄호를 찾을 수 없습니다.");
    }

    const lastCloseBrace = text.lastIndexOf('}');
    const lastCloseBracket = text.lastIndexOf(']');
    const endIndex = Math.max(lastCloseBrace, lastCloseBracket);

    if (endIndex === -1 || endIndex <= startIndex) {
         throw new Error("API 응답에서 유효한 JSON 범위를 찾을 수 없습니다.");
    }
    
    const jsonString = text.substring(startIndex, endIndex + 1);
    
    try {
        return JSON.parse(jsonString) as T;
    } catch (e) {
        console.error("Final JSON Parse Failed", e);
        throw new Error("API 응답이 완전한 JSON 형식이 아닙니다.");
    }
};

export const isErrorRetriable = (error: any): boolean => {
    if (error?.status === 429 || error?.code === 429 || error?.error?.code === 429) return true;
    
    const message = error?.message?.toLowerCase() || '';
    const retriableMessages = ["429", "500", "503", "timed out", "network error", "rate limit", "server error", "unavailable", "resource exhausted", "quota exceeded"];
    return retriableMessages.some(substring => message.includes(substring));
};

const callApiWithSearch = async <T>(prompt: string, cacheKey: string, cacheDuration: number, modelOverride?: string, extraConfig?: GenerateContentParameters['config'], skipQueue: boolean = false): Promise<T> => {
    const cached = getFromCache<T>(cacheKey, cacheDuration);
    if (cached) {
        return cached;
    }

    const apiCall = async () => {
        const doubleCheckedCache = getFromCache<T>(cacheKey, cacheDuration);
        if (doubleCheckedCache) return doubleCheckedCache;

        const retries = 3;
        let lastError: any;
        const currentDate = new Date().toLocaleString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long', hour: '2-digit', minute: '2-digit' });

        for (let attempt = 1; attempt <= retries; attempt++) {
            try {
                const modelToUse = modelOverride || model;
                const response: GenerateContentResponse = await ai.models.generateContent({
                    model: modelToUse,
                    contents: prompt,
                    config: {
                        systemInstruction: `당신은 'NEKBLE', 한국의 실시간 트렌드 분석가입니다.
    현재 시간: ${currentDate}.
    중요 지침:
    1. **무조건 'googleSearch' 도구를 먼저 사용하여 최신 정보를 검색하세요.**
    2. 검색 결과를 바탕으로 **반드시 한국어**로 답변을 작성하세요.
    3. JSON 키(key)는 반드시 영문으로 유지하고, 값(value)만 한국어로 번역하세요.
    4. 사실에 입각한 최신 정보만 제공하세요.`,
                        tools: [{ googleSearch: {} }],
                        maxOutputTokens: 2000, 
                        ...extraConfig,
                    },
                });

                const text = response.text;
                if (!text) {
                    throw new Error("AI가 텍스트 응답을 반환하지 않았습니다.");
                }

                const json = extractJson<T>(text.trim());
                
                if (response.candidates?.[0]?.groundingMetadata?.groundingChunks) {
                    (json as any).sources = response.candidates[0].groundingMetadata.groundingChunks
                        .map((chunk: any) => chunk.web)
                        .filter((source: any) => source && source.uri && source.title);
                }

                saveToCache(cacheKey, json);
                return json;

            } catch (error: any) {
                lastError = error;
                console.warn(`Gemini API call attempt ${attempt} for ${cacheKey} failed:`, error);
                if (isErrorRetriable(error) && attempt < retries) {
                    const isRateLimit = error?.message?.toLowerCase().includes('429') || 
                                        error?.message?.toLowerCase().includes('exhausted') || 
                                        error?.status === 429;
                    
                    const baseDelay = isRateLimit ? 10000 : 2000;
                    const delay = baseDelay * Math.pow(2, attempt) + Math.random() * 1000;
                    
                    console.log(`Retrying in ${Math.round(delay)}ms...`);
                    await new Promise(resolve => setTimeout(resolve, delay));
                } else {
                    break;
                }
            }
        }
        throw new Error(`데이터를 가져오는 중 오류가 발생했습니다: ${lastError?.message || '알 수 없는 오류'}`);
    };

    // If skipQueue is true, bypass the global rate limiter queue for immediate execution
    if (skipQueue) {
        return apiCall();
    } else {
        return globalApiQueue.add(apiCall);
    }
};

// --- API Functions ---

export const startRealtimeChatSession = (): Chat => {
    const currentDate = new Date().toLocaleString('ko-KR');
    return ai.chats.create({
        model: fastModel, 
        config: {
            systemInstruction: `당신은 NEKBLE AI입니다. 현재 시간: ${currentDate}.
목표: 구글 검색을 통해 실시간 정보를 제공하는 것.
지침:
1. 항상 **googleSearch** 도구를 먼저 사용하세요.
2. 답변은 **무조건 한국어**로 작성하세요.
3. 중요한 팩트는 **굵게** 표시하세요.
4. 빠르고 정확하게 답변하세요.`,
            tools: [{ googleSearch: {} }],
        },
    });
};

export const generateBatchTrendReasons = (keywords: string[]): Promise<BatchTrendSummaries> => {
    const limitedKeywords = keywords.slice(0, 10);
    const prompt = `현재 한국에서 다음 키워드들이 트렌드인 이유를 검색하세요: ${limitedKeywords.join(', ')}
    각 키워드 별로 검색된 최신 뉴스를 바탕으로 **한 줄 요약(정확한 사실 기반)**을 작성하세요.
    출력 포맷 (JSON): {"키워드": "구체적인 이유 요약(한국어)"}`;

    const cacheKey = `batch_reasons_flash_v3_${[...limitedKeywords].sort().join(',')}`;
    // Use the main model (Flash 2.0) for accuracy in summaries
    return callApiWithSearch<BatchTrendSummaries>(prompt, cacheKey, CACHE_DURATION_NAMU_WIKI_MS, "gemini-2.0-flash");
};

export const fetchMarketData = (): Promise<MarketData> => {
    const prompt = `
    다음 금융 정보를 실시간으로 검색하세요:
    1. KOSPI, KOSDAQ, S&P 500, NASDAQ 지수 및 변동률
    2. 현재 한국 및 미국 증시 시황 (상승/하락 원인, 주요 이슈)
    3. 한국과 미국 증시에서 현재 가장 많이 오르거나 내린 주요 종목 (Top Movers) 및 등락 이유
    4. USD/KRW, JPY/KRW 환율 정보
    5. 현재 시장을 주도하는 핫한 테마/섹터 3가지 (예: 반도체, 2차전지 등)와 그 이유

    출력 포맷 (JSON, 값은 한국어): 
    {
      "koreanMarketSummary": "한국 증시 요약 (원인 포함)",
      "koreanTopStocks": [{"stockName": "이름", "tickerSymbol": "코드", "changeDirection": "up/down", "changeAmount": "+0.0%", "reason": "간단한 이유"}],
      "usMarketSummary": "미국 증시 요약",
      "usTopStocks": [],
      "koreanIndices": [{"name": "KOSPI", "value": "2600.00", "change": "+10.00", "changePercent": "+0.5%", "changeDirection": "up/down"}],
      "usIndices": [],
      "exchangeRates": [{"name": "USD/KRW", "value": "1300.00", "change": "-5.00", "changeDirection": "down"}],
      "hotThemes": [{"name": "테마명", "reason": "상승 이유", "change": "+2.3%"}]
    }`;

    const cacheKey = `dashboard_market_lite_v4`;
    return callApiWithSearch<MarketData>(prompt, cacheKey, CACHE_DURATION_DASHBOARD_MS);
};

export const fetchStockAnalysis = (keyword: string): Promise<StockAnalysisItem[]> => {
    const prompt = `"${keyword}"와 관련된 한국 주식 종목 2~3개를 추천하고 분석하세요.
    출력 포맷 (JSON, 값은 한국어): [{ "stockName": "종목명", "tickerSymbol": "코드", "relationToKeyword": "관련성", "bullCase": "긍정적 전망", "bearCase": "부정적 리스크" }]`;
    const cacheKey = `stock_analysis_lite_v2_${keyword}`;
    return callApiWithSearch<StockAnalysisItem[]>(prompt, cacheKey, CACHE_DURATION_SUMMARY_MS);
};

// --- New Functions to resolve missing exports ---

export const fetchBreakingNewsWithAI = async (): Promise<BreakingNewsItem[]> => {
    const prompt = `
    현재 대한민국에서 가장 중요한 속보(Breaking News) 5가지를 검색하세요.
    정치, 사회, 경제 분야의 긴급한 소식을 우선시하세요.
    
    출력 포맷 (JSON):
    [
      { "title": "속보 제목", "link": "관련 뉴스 링크 (없으면 검색 결과 링크)" }
    ]
    `;
    const cacheKey = 'breaking_news_ai';
    return callApiWithSearch<BreakingNewsItem[]>(prompt, cacheKey, CACHE_DURATION_BREAKING_NEWS_MS, "gemini-2.0-flash-lite-preview-02-05");
};

export const generateAiBriefingScript = async (
    keywords: string[],
    weatherData: any,
    newsData: NewsSummary | null,
    entertainmentData: EntertainmentData | null,
    trendSummaries: any,
    marketData: any,
    breakingNews: BreakingNewsItem[] | null
): Promise<string> => {
    let context = `현재 시간: ${new Date().toLocaleString('ko-KR')}.\n`;
    if (weatherData) context += `날씨: ${weatherData.city} ${weatherData.tempC}도, ${weatherData.weatherDesc}.\n`;
    if (breakingNews && breakingNews.length > 0) context += `속보: ${breakingNews.map((n:any) => n.title).join(', ')}.\n`;
    if (keywords && keywords.length > 0) context += `트렌드 키워드: ${keywords.slice(0, 5).join(', ')}.\n`;
    if (marketData) context += `증시: ${marketData.koreanMarketSummary}\n`;
    
    const prompt = `
    위 정보를 바탕으로 사용자에게 들려줄 '오늘의 AI 브리핑' 스크립트를 작성하세요.
    아나운서가 말하듯이 자연스럽고 매끄러운 한국어 문장으로 작성하세요.
    인사말로 시작해서 날씨, 속보, 트렌드, 경제 순으로 요약하고 마무리 인사를 하세요.
    길이는 읽었을 때 약 1분 내외가 되도록 요약하세요.
    마크다운이나 특수문자 없이 순수한 텍스트로만 작성하세요.
    `;
    
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.0-flash-lite-preview-02-05",
            contents: prompt,
            config: {
                 systemInstruction: "You are a professional news anchor writer.",
            }
        });
        return response.text || "브리핑을 생성할 수 없습니다.";
    } catch (e) {
        console.error(e);
        throw new Error("브리핑 생성 실패");
    }
};

export const generateAudioForBriefing = async (text: string): Promise<GenerateContentResponse> => {
    return await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: {
            parts: [{ text }]
        },
        config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
                voiceConfig: {
                    prebuiltVoiceConfig: { voiceName: 'Kore' },
                },
            },
        },
    });
};

export const startBriefingChatSession = (context: string): Chat => {
    return ai.chats.create({
        model: "gemini-2.0-flash-lite-preview-02-05",
        config: {
            systemInstruction: `당신은 사용자의 개인 AI 비서입니다. 방금 다음 브리핑을 사용자에게 들려주었습니다:
            "${context}"
            사용자가 이 브리핑 내용에 대해 질문하면 친절하고 자세하게 답변하세요.`,
        },
    });
};
