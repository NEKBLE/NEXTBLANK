
import { NAMU_WIKI_API_URL } from '../constants';
import { NamuRankingResponse } from '../types';

export const fetchTrendingKeywords = async (): Promise<string[]> => {
  try {
    const response = await fetch(NAMU_WIKI_API_URL);
    if (!response.ok) {
      throw new Error(`API call failed with status: ${response.status}`);
    }
    const data: NamuRankingResponse = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching trending keywords:", error);
    throw error;
  }
};
