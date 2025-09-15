import { GoogleGenAI } from "@google/genai";

// Ensure the API key is available in the environment variables
if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getTrendingReason = async (keyword: string): Promise<string> => {
  const prompt = `'${keyword}'라는 검색어가 현재 한국에서 트렌드가 되고 있습니다. 이 키워드가 최근에 인기를 얻게 된 주된 이유를 나무위키, 아카라이브 커뮤니티의 게시물 등 최신 정보를 종합하여 한국어로, 2-3문장으로 간결하게 요약해주세요. 가장 중요한 사건, 뉴스 또는 커뮤니티 내에서의 토론 맥락에 초점을 맞춰주세요.`;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error(`Error generating content for keyword "${keyword}":`, error);
    throw new Error("Gemini API call failed.");
  }
};