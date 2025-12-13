
export type NamuRankingResponse = string[];

// Moved from hooks/useSettings.ts to avoid circular dependencies and centralize types
export type WidgetKey = 'showTrendRanker' | 'showInvestment';

export interface AppSettings {
  showTrendRanker: boolean;
  showInvestment: boolean;
  showNews: boolean;
  widgetOrder: WidgetKey[];
}

export interface BreakingNewsItem {
  title: string;
  link: string;
}
