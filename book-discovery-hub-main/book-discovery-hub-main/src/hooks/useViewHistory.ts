import { useState, useEffect, useCallback } from 'react';
import type { ViewHistoryItem } from '@/data/mockData';

const STORAGE_KEY = 'product-explorer-view-history';
const MAX_HISTORY_ITEMS = 20;

export function useViewHistory() {
  const [history, setHistory] = useState<ViewHistoryItem[]>([]);

  // Load history from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setHistory(parsed);
      } catch {
        console.error('Failed to parse view history');
      }
    }
  }, []);

  // Save history to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  }, [history]);

  const addToHistory = useCallback((item: Omit<ViewHistoryItem, 'id' | 'timestamp'>) => {
    setHistory(prev => {
      // Remove duplicate if exists
      const filtered = prev.filter(h => h.path !== item.path);
      
      const newItem: ViewHistoryItem = {
        ...item,
        id: `vh-${Date.now()}`,
        timestamp: new Date().toISOString(),
      };
      
      // Add new item at the beginning, limit to max items
      return [newItem, ...filtered].slice(0, MAX_HISTORY_ITEMS);
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const removeFromHistory = useCallback((id: string) => {
    setHistory(prev => prev.filter(h => h.id !== id));
  }, []);

  return {
    history,
    addToHistory,
    clearHistory,
    removeFromHistory,
  };
}
