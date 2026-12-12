"use client";

import { useRef, useState } from "react";

export type Work = {
  title: string;
  meta: string;
  href: string;
  /** 마우스를 올리면 따라오는 이미지. 비워 두면 회색 칸이 보여요. */
  img?: string;
};

// 블록 6 · hp-work : 작업물 목록. 줄에 마우스를 올리면 미리보기(.hp-preview)가 커서를 따라와요.
export default function WorkList({ items }: { items: Work[] }) {
  const listRef = useRef<HTMLUListElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  function handleMove(e: React.MouseEvent<HTMLUListElement>) {
    const list = listRef.current;
    const preview = previewRef.current;
    if (!list || !preview) return;
    const rect = list.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    preview.style.transform = `translate(${x - 170}px, ${y - 128}px)`;
  }

  const current = active === null ? null : items[active];

  return (
    <ul
      ref={listRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setActive(null)}
      className="hp-work__list relative"
    >
      {items.map((item, i) => (
        <li key={item.title} onMouseEnter={() => setActive(i)}>
          <a
            href={item.href}
            className="hp-work__row flex flex-col gap-2 border-t border-line px-2 py-8 transition-opacity md:flex-row md:items-center md:justify-between md:px-12 md:py-14"
          >
            <span className="text-[40px] font-medium tracking-[-0.04em] md:text-[76px]">
              {item.title}
            </span>
            <span className="text-[15px] text-soft">{item.meta}</span>
          </a>
        </li>
      ))}

      <div
        ref={previewRef}
        aria-hidden="true"
        className={`hp-preview pointer-events-none absolute left-0 top-0 hidden h-[255px] w-[340px] overflow-hidden rounded-[8px] bg-placeholder transition-[opacity,scale] duration-300 md:block ${
          current ? "scale-100 opacity-100" : "scale-75 opacity-0"
        }`}
        style={
          current?.img
            ? { backgroundImage: `url(${current.img})`, backgroundSize: "cover", backgroundPosition: "center" }
            : undefined
        }
      />
    </ul>
  );
}
