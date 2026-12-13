"use client";

import { useRef } from "react";

// hp-magnet : 마우스를 대면 살짝 따라오는 동그란 버튼이에요.
export default function Magnet({
  href,
  label,
  tone,
  className = "",
  onClick,
}: {
  href: string;
  label: string;
  tone: "dark" | "accent";
  className?: string;
  // 넘겨주면 링크로 이동하지 않고 이 일을 해요.
  onClick?: () => void;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  function handleMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
  }

  function handleLeave() {
    if (ref.current) ref.current.style.transform = "";
  }

  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={
        onClick
          ? (e) => {
              e.preventDefault();
              onClick();
            }
          : undefined
      }
      className={`hp-magnet flex size-[140px] shrink-0 items-center justify-center rounded-full text-[15px] font-semibold text-background transition-transform duration-300 ease-out md:size-[180px] ${
        tone === "dark" ? "bg-foreground" : "bg-accent"
      } ${className}`}
    >
      {label}
    </a>
  );
}
