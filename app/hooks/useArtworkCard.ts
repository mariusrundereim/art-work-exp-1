"use client";

import { useState, useRef, useCallback } from "react";

interface UseArtworkCardReturn {
  detailsVisible: boolean;
  setDetailsVisible: (v: boolean) => void;
  handleTouchStart: (e: React.TouchEvent) => void;
  handleTouchEnd: (e: React.TouchEvent) => void;
}

/**
 * Manages card-level UI state: whether the detail overlay is visible,
 * and mobile swipe-up detection. Intentionally separated from useArtworks
 * (data/CRUD) — this hook is purely presentational.
 */
export function useArtworkCard(): UseArtworkCardReturn {
  const [detailsVisible, setDetailsVisible] = useState(false);
  const touchStartY = useRef<number | null>(null);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  }, []);

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    if (touchStartY.current === null) return;
    const delta = touchStartY.current - e.changedTouches[0].clientY;
    // Upward swipe (finger moves up → delta positive) → reveal details
    // Downward swipe (finger moves down → delta negative) → hide details
    if (delta > 30) {
      setDetailsVisible(true);
    } else if (delta < -30) {
      setDetailsVisible(false);
    }
    touchStartY.current = null;
  }, []);

  return {
    detailsVisible,
    setDetailsVisible,
    handleTouchStart,
    handleTouchEnd,
  };
}
