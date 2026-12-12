"use client";

import { useEffect, useState } from "react";

// 블록 1 · hp-intro : 처음 들어오면 인사말이 바뀌다가 위로 사라지는 화면이에요.
export default function Intro({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.style.overflow = "hidden";

    // 첫 인사말은 조금 오래, 나머지는 빠르게 넘어가요.
    let i = 0;
    let timer = 0;
    const next = () => {
      i += 1;
      if (i < words.length) {
        setIndex(i);
        timer = window.setTimeout(next, reduce ? 400 : 180);
        return;
      }
      setLeaving(true);
      document.documentElement.style.overflow = "";
      timer = window.setTimeout(() => setDone(true), 800);
    };
    timer = window.setTimeout(next, reduce ? 400 : 900);

    return () => {
      window.clearTimeout(timer);
      document.documentElement.style.overflow = "";
    };
  }, [words.length]);

  if (done) return null;

  return (
    <div
      className={`hp-intro fixed inset-0 z-50 flex items-center justify-center bg-foreground transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        leaving ? "-translate-y-full" : ""
      }`}
      aria-hidden="true"
    >
      <p className="flex items-center gap-4 text-[40px] font-semibold text-background md:text-[56px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hanpf/intro-dot.svg" alt="" width={10} height={10} />
        <span>{words[index]}</span>
      </p>
    </div>
  );
}
