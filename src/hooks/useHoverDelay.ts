import { useRef, useCallback, useEffect } from 'react';

export function useHoverDelay(
  delay: number,
  onTimeout: () => void
) {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const clearTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const startTimeout = useCallback(() => {
    clearTimeout();
    timeoutRef.current = setTimeout(() => {
      onTimeout();
    }, delay);
  }, [delay, onTimeout]);

  useEffect(() => {
    return clearTimeout;
  }, []);

  return { startTimeout, clearTimeout };
}
