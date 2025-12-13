import { NAMU_WIKI_API_URL } from '../constants';
import { NamuRankingResponse } from '../types';
import { saveToCache, getFromCache, CACHE_DURATION_NAMU_WIKI_MS } from './geminiService';

export const fetchTrendingKeywords = async (): Promise<string[]> => {
  const cacheKey = 'namu_wiki_trending';
  const cached = getFromCache<string[]>(cacheKey, CACHE_DURATION_NAMU_WIKI_MS);
  if (cached) {
    return cached;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000); // Increased timeout to 15 seconds

  // The Namu.wiki API does not provide the necessary CORS headers, which blocks direct requests from browsers.
  // To work around this, we route the request through a public CORS proxy.
  const PROXY_URL = 'https://corsproxy.io/?';
  const requestUrl = `${PROXY_URL}${encodeURIComponent(NAMU_WIKI_API_URL)}`;

  try {
    const response = await fetch(requestUrl, {
      signal: controller.signal,
      headers: {
        'Origin': window.location.origin // Some proxies require an Origin header
      }
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`CORS 프록시를 통한 API 호출에 실패했습니다 (상태: ${response.status})`);
    }
    const data: NamuRankingResponse = await response.json();
    saveToCache(cacheKey, data);
    return data;
  } catch (error: any) {
    clearTimeout(timeoutId);
    console.error("Error fetching trending keywords:", error);
    if (error.name === 'AbortError') {
      throw new Error("나무위키 트렌드 API 요청 시간이 초과되었습니다.");
    }
    // Provide a more generic but user-friendly error message.
    throw new Error("나무위키 트렌드 데이터를 가져오는 데 실패했습니다.");
  }
};