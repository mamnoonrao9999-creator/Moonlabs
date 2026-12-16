"use client";

import { useCallback, useEffect, useEffectEvent, useState, useSyncExternalStore } from "react";

export const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

// Smooth follow that feels the same at any frame rate
export const ease = (speed, dt) => 1 - Math.exp(-dt * speed);

export function useMedia(query) {
  const subscribe = useCallback(
    (notify) => {
      const media = matchMedia(query);
      media.addEventListener("change", notify);
      return () => media.removeEventListener("change", notify);
    },
    [query],
  );
  return useSyncExternalStore(subscribe, () => matchMedia(query).matches, () => false);
}

export const useReducedMotion = () => useMedia("(prefers-reduced-motion: reduce)");

// Runs onFrame(seconds) on every frame, but only while the element is on screen
export function useFrame(ref, onFrame, onLeave) {
  const frame = useEffectEvent(onFrame);
  const leave = useEffectEvent(() => onLeave?.());

  useEffect(() => {
    let raf = 0;
    let previous = 0;
    const loop = (now) => {
      frame((now - previous) / 1000);
      previous = now;
      raf = requestAnimationFrame(loop);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !raf) {
        previous = performance.now();
        raf = requestAnimationFrame(loop);
      } else if (!entry.isIntersecting && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
        leave();
      }
    });
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [ref]);
}

// Becomes true the first time the element comes on screen
export function useSeen(ref, threshold = 0.12) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, threshold]);
  return seen;
}

// Calls back on scroll and resize, and once at the start
export function useScroll(callback) {
  const update = useEffectEvent(callback);
  useEffect(() => {
    const run = () => update();
    run();
    addEventListener("scroll", run, { passive: true });
    addEventListener("resize", run);
    return () => {
      removeEventListener("scroll", run);
      removeEventListener("resize", run);
    };
  }, []);
}
