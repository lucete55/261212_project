"use client";

// 스크롤 인트로 (A안)
// 1 첫 화면(큰 HAENA) → 2 문장이 한 줄씩 올라옴 → 3 배경이 검정으로 → 4 단어가 화면 가득 퍼짐
// → 5 다시 가운데로 모임 → 6 "Shin Haena"만 남음 → 7 아치 사진 첫 화면
// 화면을 고정(sticky)해 두고, 스크롤한 만큼(0~1)에 따라 글자 위치·크기·투명도를 바꿔요.

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = {
  bigName: string; // 맨 위 아주 큰 글자 (HAENA)
  logo: string;
  menu: { label: string; href: string }[];
  sideLines: string[]; // 첫 화면 왼쪽 짧은 두 줄
  tagline: string[]; // 첫 화면 오른쪽 소개 문장 (줄마다)
  sentence1: string[]; // 밝은 배경에서 한 줄씩 올라오는 단어
  sentence2: string[]; // 검정 배경 문장
  scatterWords: string[]; // 화면 가득 퍼지는 단어
  first: string; // 마지막에 남는 이름 앞부분 (Shin)
  last: string; // 뒷부분 (Haena)
  heroBg: string;
  heroImage: string;
  heroImageAlt: string;
};

// 스크롤 길이 : 화면 높이의 몇 배만큼 스크롤하는지
const SCROLL_SCREENS = 7;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const mix = (c1: number[], c2: number[], t: number) =>
  `rgb(${c1.map((v, i) => Math.round(lerp(v, c2[i], t))).join(",")})`;

const LIGHT = [240, 240, 240];
const DARK = [17, 17, 17];
const HERO = [38, 39, 43];

// 퍼질 때 단어가 가는 자리 : [가로 %, 세로 %, 기울기(도), 크기 배율, 투명도]
const SCATTER: [number, number, number, number, number][] = [
  [0.05, 0.78, -65, 1, 0.5], [0.18, 0.98, -65, 1, 0.3], [0.29, 0.7, -65, 1, 0.6],
  [0.38, 1.02, -65, 1, 0.3], [0.5, 0.64, -65, 1, 0.5], [0.6, 1.0, -65, 1, 0.3],
  [0.71, 0.74, -65, 1, 0.6], [0.82, 1.04, -65, 1, 0.3], [0.93, 0.68, -65, 1, 0.5],
  [0.06, 0.3, -18, 0.9, 0.4], [0.34, 0.2, -18, 0.9, 0.3], [0.6, 0.26, -18, 0.9, 0.4],
  [0.82, 0.34, -18, 0.9, 0.3], [0.2, 0.47, -18, 0.9, 0.3], [0.52, 0.44, -18, 0.9, 0.35],
  [0.02, 0.1, -18, 0.8, 0.2], [0.74, 0.1, -18, 0.8, 0.2], [0.45, 0.88, -65, 0.8, 0.2],
  [0.9, 0.92, -65, 0.8, 0.2], [0.14, 0.62, -65, 0.8, 0.25],
];
// 얇은 선 상자 : [가로 %, 세로 %, 너비 %, 높이 %]
const BOXES = [
  [0.04, 0.14, 0.22, 0.29], [0.29, 0.07, 0.22, 0.29], [0.57, 0.16, 0.22, 0.29],
  [0.78, 0.05, 0.22, 0.29], [0.12, 0.58, 0.22, 0.29], [0.43, 0.53, 0.22, 0.29], [0.69, 0.62, 0.22, 0.29],
];

export default function ScrollIntro(props: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const nameRefs = useRef<(HTMLSpanElement | null)[]>([]);
  // rw : Shin, Haena 글자 폭 ÷ 글자 크기 (두 단어를 합쳐 가운데 맞추려고 재요)
  const [s, setS] = useState({ p: 0, vw: 1440, vh: 900, reduce: false, rw: [2.1, 2.9] });

  useEffect(() => {
    let raf = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const vh = window.innerHeight;
      const rect = el.getBoundingClientRect();
      const p = reduce ? 1 : clamp(-rect.top / Math.max(1, rect.height - vh));
      const rw = nameRefs.current.map((n) =>
        n ? n.offsetWidth / parseFloat(getComputedStyle(n).fontSize) : 0,
      );
      setS({ p, vw: window.innerWidth, vh, reduce, rw });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const { p, vw, vh, reduce, rw } = s;
  const cx = vw / 2;
  const cy = vh / 2;

  // 글자 크기
  const B = vw * 0.235; // 맨 위 HAENA
  const S = clamp(vw * 0.083, 48, 120); // 문장 단어
  const W = S * 0.55; // 퍼지는 단어
  // "Shin Haena" 글자 폭은 글자 크기의 약 5.3배예요
  const F1 = Math.min(180, (vw * 0.8) / 5.4); // 가운데 Shin Haena
  const F2 = Math.min(260, (vw * 0.94) / 5.4); // 첫 화면 Shin Haena

  // 구간 (0~1)
  const t0 = ease(seg(p, 0, 0.1)); // 첫 화면이 위로 빠짐
  const t1 = seg(p, 0.02, 0.26); // 문장 1이 올라옴
  const tDark = ease(seg(p, 0.25, 0.31)); // 배경이 검정으로
  const t2 = ease(seg(p, 0.27, 0.34)); // 문장 2 등장
  const t3 = ease(seg(p, 0.36, 0.54)); // 퍼짐
  const t4 = ease(seg(p, 0.56, 0.7)); // 다시 모임
  const t6 = ease(seg(p, 0.78, 0.96)); // 첫 화면으로

  const bg = t6 > 0 ? mix(DARK, HERO, t6) : mix(LIGHT, DARK, tDark);
  const lineColor = tDark > 0.5 ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.07)";

  // 메뉴 줄 : 처음엔 큰 이름 바로 아래, 스크롤하면 맨 위에 붙어요
  const menuBase = B * 0.7;
  const menuTop = Math.max(16, menuBase - t0 * vh);

  // 문장 2 위치
  const s2 = [
    { x: cx - vw * 0.27, y: cy - S * 1.1, op: 1 },
    { x: cx - vw * 0.06, y: cy - S * 0.1, op: 0.6 },
    { x: cx - vw * 0.29, y: cy + S * 0.9, op: 0.6 },
  ];
  const s2Op = t2 * (1 - seg(t3, 0, 0.5));

  // 상자 선
  const boxOp = 0.09 * tDark * (1 - t6) * (1 - 0.5 * t4);
  const boxRot = -20 * t3 * (1 - t4);

  // Shin / Haena
  const nameFont = t6 > 0 ? lerp(F1, F2, t6) : lerp(W * 1.4, F1, t4);
  const nameY = lerp(cy, vh - 0.82 * F2, t6);
  const gap = nameFont * 0.13;
  const shift = ((rw[0] - rw[1]) / 2) * nameFont; // 두 단어 묶음을 가운데로
  const pair = [
    { word: props.first, tgt: [0.44, 0.5, -65], anchor: "-100%", fx: cx - gap + shift },
    { word: props.last, tgt: [0.62, 0.3, -18], anchor: "0%", fx: cx + gap + shift },
  ];
  const nameOp = clamp(t3 * 1.5) * 0.95 + 0.05 * t4;

  return (
    <section
      ref={ref}
      className="hp-intro relative"
      style={{ height: reduce ? "100svh" : `${SCROLL_SCREENS * 100}svh` }}
    >
      <h1 className="sr-only">
        {props.first} {props.last}
      </h1>
      <div className="sticky top-0 h-svh overflow-hidden" style={{ background: bg }}>
        {/* 첫 화면 배경 사진 + 아치 사진 (마지막에 나타나요) */}
        <div className="absolute inset-0 opacity-80 blur-[3px]" style={{ opacity: 0.8 * t6 }} aria-hidden="true">
          <Image src={props.heroBg} alt="" fill sizes="100vw" className="object-cover" />
        </div>
        <div
          className="absolute bottom-0 left-1/2 h-[calc(100%-110px)] w-[min(640px,80vw)] overflow-hidden rounded-t-[320px] bg-foreground"
          style={{ opacity: t6, transform: `translate(-50%, ${(1 - t6) * 30}%)` }}
        >
          <Image
            src={props.heroImage}
            alt={props.heroImageAlt}
            fill
            sizes="(min-width: 800px) 640px, 80vw"
            className="object-cover opacity-[0.81]"
          />
        </div>

        <div aria-hidden="true" className="absolute inset-0">
          {/* 그리드 선 */}
          <div className="absolute inset-y-0 left-[16.66%] w-px" style={{ background: lineColor, opacity: 1 - t6 }} />
          <div className="absolute inset-y-0 left-[66.66%] w-px" style={{ background: lineColor, opacity: 1 - t6 }} />

          {/* 얇은 선 상자 */}
          {BOXES.map(([x, y, w, h], i) => (
            <div
              key={i}
              className="absolute border border-white"
              style={{
                left: x * vw,
                top: y * vh,
                width: w * vw,
                height: h * vh,
                opacity: boxOp,
                transform: `rotate(${boxRot}deg)`,
              }}
            />
          ))}

          {/* 1 · 첫 화면 : 큰 HAENA, 짧은 두 줄, 소개 문장, 사선 */}
          <div className="absolute inset-0 text-[#111]" style={{ transform: `translateY(${-t0 * vh}px)` }}>
            <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
              <line x1="8" y1="0" x2="100" y2="100" stroke="rgba(0,0,0,0.12)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </svg>
            <p
              className="absolute inset-x-0 flex justify-between px-[0.5vw] font-black leading-[0.8]"
              style={{ fontSize: B, top: -B * 0.1 }}
            >
              {props.bigName.split("").map((c, i) => (
                <span key={i}>{c}</span>
              ))}
            </p>
            <p
              className="absolute left-5 text-[13px] leading-[1.3] md:left-[16.66%] md:text-[15px]"
              style={{ top: menuBase + Math.max(100, vh * 0.17) }}
            >
              {props.sideLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </p>
            <p
              className="absolute left-5 text-[24px] leading-[1.25] tracking-[-0.03em] md:left-[66.66%] md:text-[40px]"
              style={{ top: menuBase + (vw < 768 ? Math.max(100, vh * 0.17) + 90 : Math.max(150, vh * 0.15)) }}
            >
              {props.tagline.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </p>
          </div>

          {/* 2 · 문장 1 : 한 줄씩 올라와요 */}
          {props.sentence1.map((w, i) => {
            const y = lerp(vh, cy - S * 2.6, t1) + i * S;
            const op = clamp((y - vh * 0.22) / (vh * 0.15)) * (1 - tDark);
            return (
              <span
                key={w}
                className="absolute whitespace-nowrap leading-none tracking-[-0.04em] text-[#111]"
                style={{ fontSize: S, right: vw - Math.max(vw * 0.53, vw * 0.5 + S * 2), top: y, opacity: op }}
              >
                {w}
              </span>
            );
          })}

          {/* 3 · 문장 2 (검정 배경) */}
          {props.sentence2.map((w, i) => (
            <span
              key={w}
              className="absolute whitespace-nowrap leading-none tracking-[-0.04em] text-white"
              style={{
                fontSize: S,
                left: s2[i].x,
                top: s2[i].y + (1 - t2) * S * 0.6,
                opacity: s2Op * s2[i].op,
              }}
            >
              {w}
            </span>
          ))}

          {/* 4·5 · 퍼졌다가 다시 모이는 단어들 */}
          {SCATTER.map(([fx, fy, rot, sc, op], i) => {
            const from = s2[i % 3];
            const gx = cx + (((i * 37) % 21) - 10) * vw * 0.012 - W * 1.5;
            const gy = cy + (((i * 53) % 21) - 10) * vh * 0.012;
            const x = lerp(lerp(from.x, fx * vw, t3), gx, t4);
            const y = lerp(lerp(from.y, fy * vh, t3), gy, t4);
            const r = lerp(rot * t3, ((i * 7) % 13) - 6, t4);
            const scale = lerp(lerp(1.3, sc, t3), 0.7, t4);
            const o = lerp(op * clamp(t3 * 2), 0.05, t4) * (1 - t6);
            return (
              <span
                key={i}
                className="absolute origin-left whitespace-nowrap leading-none tracking-[-0.03em] text-white"
                style={{
                  fontSize: W,
                  left: x,
                  top: y,
                  opacity: o,
                  transform: `translateY(-50%) rotate(${r}deg) scale(${scale})`,
                }}
              >
                {props.scatterWords[i % props.scatterWords.length]}
              </span>
            );
          })}

          {/* 6·7 · Shin / Haena : 퍼질 땐 따로, 모이면 나란히 붙어 이름이 돼요 */}
          {pair.map(({ word, tgt, anchor, fx }, i) => {
            const sx = cx;
            const x = t4 > 0 ? lerp(tgt[0] * vw, fx, t4) : lerp(sx, tgt[0] * vw, t3);
            const y = t4 > 0 ? lerp(tgt[1] * vh, nameY, t4) : lerp(cy, tgt[1] * vh, t3);
            const r = t4 > 0 ? lerp(tgt[2], 0, t4) : tgt[2] * t3;
            return (
              <span
                key={word}
                ref={(n) => {
                  nameRefs.current[i] = n;
                }}
                className="absolute whitespace-nowrap font-semibold leading-none tracking-[-0.04em] text-white"
                style={{
                  fontSize: nameFont,
                  left: t6 > 0 ? fx : x,
                  top: t6 > 0 ? nameY : y,
                  opacity: nameOp,
                  transformOrigin: anchor === "0%" ? "left center" : "right center",
                  transform: `translate(${anchor}, -50%) rotate(${r}deg)`,
                }}
              >
                {word}
              </span>
            );
          })}
        </div>

        {/* 메뉴 줄 : 밝은/어두운 배경 모두에서 보이도록 색을 반전해요 */}
        <nav
          className="absolute inset-x-0 z-10 text-white mix-blend-difference"
          style={{ top: menuTop }}
          aria-label="메뉴"
        >
          <div className="relative h-10 border-b border-white/15">
            <a href="#hanpf" aria-label="HAENA 처음으로" className="absolute left-5 top-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={props.logo} alt="HAENA" width={360} height={91} className="block h-5 w-auto md:h-6" />
            </a>
            {props.menu.map((m, i) => (
              <a
                key={m.href}
                href={m.href}
                className={`absolute top-1.5 text-[13px] font-medium tracking-[-0.02em] md:text-[15px] ${i < 2 ? "hidden md:block" : ""}`}
                style={{ left: `${[16.66, 41.66, 66.66, 83.33][i]}%` }}
              >
                {m.label}
                <span className="absolute left-0 top-[26px] h-2 w-px bg-white" />
              </a>
            ))}
          </div>
        </nav>
      </div>
    </section>
  );
}
