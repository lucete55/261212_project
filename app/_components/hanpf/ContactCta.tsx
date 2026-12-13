"use client";

import { useEffect, useState } from "react";
import Magnet from "./Magnet";

// hp-cta 연락처 : Get in touch 버튼이나 흐린 연락처 칸을 누르면
// 「연락처는 요청 시 제공」 안내가 잠깐 떠요.
export default function ContactCta({
  dummies,
  notice,
  message,
}: {
  dummies: string[];
  notice: string;
  message: string;
}) {
  const [shown, setShown] = useState(false);
  const [tick, setTick] = useState(0);

  // 안내는 3초 뒤에 저절로 사라져요. 다시 누르면 3초가 새로 시작돼요.
  useEffect(() => {
    if (!shown) return;
    const t = setTimeout(() => setShown(false), 3000);
    return () => clearTimeout(t);
  }, [shown, tick]);

  function show() {
    setShown(true);
    setTick((n) => n + 1);
  }

  return (
    <>
      <div className="hp-cta__line relative h-[200px]">
        <div className="absolute inset-x-0 top-[100px] h-px bg-background" />
        <Magnet
          href="#hp-cta"
          label="Get in touch"
          tone="accent"
          onClick={show}
          className="absolute right-[8%] top-[30px] md:top-[10px]"
        />
      </div>

      {/* 버튼 → 글자 → 블러 → 「개인정보 가리기」 순서로 겹쳐 있어요. */}
      <div className="hp-cta__pills flex flex-wrap items-center gap-3">
        {dummies.map((v) => (
          <button
            key={v}
            type="button"
            onClick={show}
            className="hp-pill relative cursor-pointer overflow-hidden rounded-full border border-background px-7 py-4 text-[15px] font-medium transition-colors hover:bg-background/10"
          >
            <span aria-hidden="true" className="hp-pill__text inline-block select-none blur-[6px]">
              {v}
            </span>
            <span className="hp-pill__notice absolute inset-0 flex items-center justify-center text-[14px] font-semibold">
              {notice}
            </span>
          </button>
        ))}

        <p
          role="status"
          aria-live="polite"
          className={`hp-cta__message rounded-full bg-background px-5 py-3 text-[14px] font-semibold text-foreground transition-[opacity,translate] duration-300 ${
            shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-1 opacity-0"
          }`}
        >
          {shown ? message : ""}
        </p>
      </div>
    </>
  );
}
