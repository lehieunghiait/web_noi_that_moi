'use client';
// Store localStorage dùng chung cho Yêu thích + Đã xem: useSyncExternalStore, đồng bộ giữa các tab (sự kiện storage).
import { useCallback, useSyncExternalStore } from 'react';
import { parseIdList, type IdList } from '@/lib/saved/list';

type Store = { get: () => IdList; set: (next: IdList) => void; subscribe: (l: () => void) => () => void };

const EMPTY: IdList = [];

function createIdStore(key: string, max: number): Store {
  let state: IdList = EMPTY;
  let loaded = false;
  const listeners = new Set<() => void>();
  const emit = () => listeners.forEach((l) => l());
  const load = () => {
    if (loaded || typeof window === 'undefined') return;
    loaded = true;
    try {
      state = parseIdList(window.localStorage.getItem(key), max);
    } catch {
      state = EMPTY;
    }
  };
  const onStorage = (e: StorageEvent) => {
    if (e.key !== key && e.key !== null) return;
    state = parseIdList(e.key === null ? null : e.newValue, max);
    emit();
  };
  return {
    get: () => {
      load();
      return state;
    },
    set: (next) => {
      load();
      if (next === state) return;
      state = next;
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        /* ẩn danh / hết dung lượng: vẫn chạy trong phiên */
      }
      emit();
    },
    subscribe: (l) => {
      listeners.add(l);
      if (listeners.size === 1) window.addEventListener('storage', onStorage);
      return () => {
        listeners.delete(l);
        if (!listeners.size) window.removeEventListener('storage', onStorage);
      };
    },
  };
}

export const WISHLIST_MAX = 60;
export const RECENT_MAX = 12;
export const wishlistStore = createIdStore('lf-wishlist-v1', WISHLIST_MAX);
export const recentStore = createIdStore('lf-recent-v1', RECENT_MAX);

const serverSnapshot = () => EMPTY;

export function useIdList(store: Store): [IdList, (update: (prev: IdList) => IdList) => void] {
  const list = useSyncExternalStore(store.subscribe, store.get, serverSnapshot);
  const update = useCallback((fn: (prev: IdList) => IdList) => store.set(fn(store.get())), [store]);
  return [list, update];
}
