"use client";

import { useEffect, useImperativeHandle, useRef } from "react";
import { useReducedMotion } from "@/lib/motion";
import { image, video } from "@/lib/site";

// Loads and plays only while it is near the screen
export default function LazyVideo({ file, ref, className = "", ...rest }) {
  const own = useRef(null);
  const reduced = useReducedMotion();
  useImperativeHandle(ref, () => own.current, []);

  useEffect(() => {
    const element = own.current;
    element.muted = true; // browsers only autoplay muted video
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || reduced) element.pause();
        else element.play().catch(() => {});
      },
      { rootMargin: "300px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <video
      ref={own}
      src={video(file)}
      poster={image(file)}
      muted
      loop
      playsInline
      preload="none"
      className={`size-full object-cover ${className}`}
      {...rest}
    />
  );
}
