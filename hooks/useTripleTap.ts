"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface UseTripleTapOptions {
  requiredTaps?: number;
  timeoutMs?: number;
  onTripleTap: () => void;
}

export function useTripleTap({
  requiredTaps = 3,
  timeoutMs = 600,
  onTripleTap,
}: UseTripleTapOptions) {
  const [tapCount, setTapCount] = useState(0);
  const tapCountRef = useRef(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetTapCount = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    tapCountRef.current = 0;
    setTapCount(0);
  }, []);

  const handleTap = useCallback(() => {
    const nextCount = tapCountRef.current + 1;

    if (nextCount >= requiredTaps) {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      tapCountRef.current = 0;
      setTapCount(0);
      onTripleTap();
      return;
    }

    tapCountRef.current = nextCount;
    setTapCount(nextCount);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      tapCountRef.current = 0;
      setTapCount(0);
    }, timeoutMs);
  }, [onTripleTap, requiredTaps, timeoutMs]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return { tapCount, handleTap, resetTapCount };
}
