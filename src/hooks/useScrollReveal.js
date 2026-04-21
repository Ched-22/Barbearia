import { useRef, useState, useEffect } from "react";

/**
 * Hook que detecta quando o elemento entra na viewport.
 * Retorna [ref, visible] — aplique `ref` ao elemento e use `visible` para animar.
 */
export function useScrollReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}
