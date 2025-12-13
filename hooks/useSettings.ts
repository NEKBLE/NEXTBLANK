
import { useState, useCallback, useEffect } from 'react';
import type { AppSettings, WidgetKey } from '../types';

const SETTINGS_CACHE_KEY = 'nekble_user_settings_v6'; // Version bump

const defaultSettings: AppSettings = {
  showTrendRanker: true,
  showInvestment: true,
  showNews: true,
  widgetOrder: ['showTrendRanker', 'showInvestment'],
};

const getInitialSettings = (): AppSettings => {
  try {
    const item = window.localStorage.getItem(SETTINGS_CACHE_KEY);
    if (item) {
      const savedSettings = JSON.parse(item);
      const finalSettings = { ...defaultSettings, ...savedSettings };
      
      // Ensure widgetOrder is complete and has no duplicates, and filters out old/invalid keys
      const savedOrder = Array.isArray(savedSettings.widgetOrder) ? savedSettings.widgetOrder : [];
      const defaultOrder = defaultSettings.widgetOrder;
      const combinedOrder = [...new Set([...savedOrder, ...defaultOrder])];
      
      const validKeys = new Set(defaultOrder);
      finalSettings.widgetOrder = combinedOrder.filter(key => validKeys.has(key as WidgetKey));
      
      return finalSettings;
    }
  } catch (error) {
    console.warn('Error reading settings from localStorage', error);
  }
  return defaultSettings;
};

export const useSettings = () => {
  const [settings, setSettings] = useState<AppSettings>(getInitialSettings);

  useEffect(() => {
    try {
      window.localStorage.setItem(SETTINGS_CACHE_KEY, JSON.stringify(settings));
    } catch (error) {
      console.warn('Error saving settings to localStorage', error);
    }
  }, [settings]);

  const updateSetting = useCallback(<K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
    setSettings((prevSettings) => ({
      ...prevSettings,
      [key]: value,
    }));
  }, []);

  return { settings, updateSetting };
};
