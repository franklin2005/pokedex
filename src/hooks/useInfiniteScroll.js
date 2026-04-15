import { useEffect, useRef, useCallback } from 'react';

export function useInfiniteScroll(callback, enabled = true) {
  const observer = useRef(null);

  const lastElementRef = useCallback((node) => {
    if (!enabled) return;
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        callback();
      }
    }, { threshold: 0.1 });

    if (node) observer.current.observe(node);
  }, [callback, enabled]);

  useEffect(() => {
    return () => {
      if (observer.current) observer.current.disconnect();
    };
  }, []);

  return lastElementRef;
}
