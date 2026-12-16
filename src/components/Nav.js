"use client";

import { useRef, useState } from "react";
import Button from "@/components/Button";
import { useScroll } from "@/lib/motion";
import { links, site } from "@/lib/site";

export default function Nav() {
  const last = useRef(0);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Hides on the way down, comes back on the way up
  useScroll(() => {
    setSolid(scrollY > innerHeight * 0.6);
    if (Math.abs(scrollY - last.current) > 6) {
      setHidden(scrollY > last.current && scrollY > 300);
      last.current = scrollY;
    }
  });

  return (
    <header
      className={`fixed inset-x-0 top-0 z-20 flex items-center justify-between px-gut py-4 transition-[translate,background-color] duration-500 ease-glide focus-within:translate-y-0 ${solid ? "bg-day/92 backdrop-blur-lg" : ""} ${hidden ? "-translate-y-[110%]" : ""}`}
    >
      <a href="#top" className="text-xl font-[660] tracking-[-.03em] font-stretch-[118%]">
        {site.name}
      </a>
      <nav className="mr-[34px] ml-auto hidden gap-[34px] text-[15px] desk:flex">
        {links.map((link) => (
          <a key={link.href} href={link.href} className="opacity-75 transition-opacity hover:opacity-100">
            {link.label}
          </a>
        ))}
      </nav>
      <Button size="small" tone="ink" />
    </header>
  );
}
