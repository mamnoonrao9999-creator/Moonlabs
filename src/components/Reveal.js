"use client";

import { useRef } from "react";
import { useSeen } from "@/lib/motion";

// Fades a block up the first time it is seen
export function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
  const ref = useRef(null);
  const seen = useSeen(ref);
  return (
    <Tag
      ref={ref}
      data-reveal
      className={`transition-[opacity,translate] duration-900 ease-glide ${seen ? "" : "translate-y-[30px] opacity-0"} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// A heading whose lines rise one after the other
export function Heading({ lines, className = "text-[clamp(36px,5.4vw,100px)]" }) {
  const ref = useRef(null);
  const seen = useSeen(ref);
  return (
    <h2 ref={ref} className={`leading-none font-[640] tracking-[-.045em] ${className}`}>
      {lines.map((line, i) => (
        <span key={line} className="-mb-[.16em] block overflow-hidden pb-[.16em]">
          <span
            data-reveal
            className={`block transition-[translate] duration-1100 ease-glide ${seen ? "" : "translate-y-[118%]"}`}
            style={{ transitionDelay: `${i * 90}ms` }}
          >
            {line}{" "}
          </span>
        </span>
      ))}
    </h2>
  );
}
