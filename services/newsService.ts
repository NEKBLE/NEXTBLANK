import { BreakingNewsItem } from '../types';
import { saveToCache, getFromCache, CACHE_DURATION_BREAKING_NEWS_MS } from './geminiService';

export const fetchYonhapBreakingNews = async (): Promise<BreakingNewsItem[]> => {
  const cacheKey = 'yonhap_breaking_news_rss';
  const cached = getFromCache<BreakingNewsItem[]>(cacheKey, CACHE_DURATION_BREAKING_NEWS_MS);
  if (cached) {
    return cached;
  }

  // Switched to a more reliable proxy to prevent parsing errors from proxy-side issues.
  const PROXY_URL = 'https://corsproxy.io/?';
  const RSS_URL = 'https://www.yonhapnewstv.co.kr/browse/feed/';
  const requestUrl = `${PROXY_URL}${encodeURIComponent(RSS_URL)}`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout

  try {
    const response = await fetch(requestUrl, {
      signal: controller.signal,
      headers: {
        'Accept': 'application/rss+xml, application/xml',
      },
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`연합뉴스TV 속보 RSS 피드를 가져오는 데 실패했습니다 (상태: ${response.status})`);
    }

    const xmlText = await response.text();
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
    
    const parseError = xmlDoc.querySelector('parsererror');
    if (parseError) {
        console.error('XML 파싱 오류:', parseError.textContent);
        throw new Error('속보 데이터 형식이 올바르지 않습니다.');
    }

    const items = xmlDoc.querySelectorAll('item');
    const newsItems: BreakingNewsItem[] = [];

    items.forEach(item => {
      const titleElement = item.querySelector('title');
      const linkElement = item.querySelector('link');

      // Use CDATA section friendly text extraction
      const title = titleElement ? titleElement.textContent?.trim() : null;
      const link = linkElement ? linkElement.textContent?.trim() : null;

      if (title && link) {
        newsItems.push({ title, link });
      }
    });
    
    const finalItems = newsItems.slice(0, 10);
    saveToCache(cacheKey, finalItems);
    return finalItems;

  } catch (error: any) {
    clearTimeout(timeoutId);
    console.error("Error fetching Yonhap breaking news:", error);
    if (error.name === 'AbortError') {
      throw new Error("연합뉴스TV 속보 요청 시간이 초과되었습니다.");
    }
    throw new Error("연합뉴스TV 속보를 가져오는 데 실패했습니다.");
  }
};