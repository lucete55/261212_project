// 피그마 「스타트키트 템플릿」 → 03-imweb-branding (핸님) → #hanpf 화면이에요.
// 클래스 이름(hp-hero, hp-about …)은 피그마 레이어 이름과 같아요.
// [ 대괄호 ] 안의 글자를 내 이야기로 바꾸면 돼요. 아래 목록(배열)만 고쳐도 화면이 바뀌어요.
import Intro from "./_components/hanpf/Intro";
import LocalClock from "./_components/hanpf/LocalClock";
import Magnet from "./_components/hanpf/Magnet";
import StatCount from "./_components/hanpf/StatCount";
import WorkList, { type Work } from "./_components/hanpf/WorkList";

/* ───────── 내용 (여기를 고쳐요) ───────── */

// 블록 1 : 처음에 바뀌며 나오는 인사말 (가정: 피그마에는 '안녕하세요'만 있어서 나머지는 예시예요)
const introWords = ["안녕하세요", "Hello", "Bonjour", "Hola", "こんにちは", "안녕하세요"];

const name = "[ Your Name ]";
const location = ["Located", "in Seoul"];
const role = ["[ Brand Designer ]", "[ & Marketer ]"];

const aboutBig =
  "[ 브랜드가 사람들 기억에 남도록, 전략부터 화면 한 장까지 끝까지 책임지는 디자이너 핸입니다. ]";
const aboutSide =
  "[ 디자인, 마케팅, 글쓰기를 함께 다루며 브랜드의 첫인상을 만듭니다. 결과를 숫자로 확인하는 걸 좋아합니다. ]";

const stats = [
  { count: 6, suffix: "+", label: "[ Years of experience ]" },
  { count: 30, suffix: "+", label: "[ Brands ]" },
  { count: 3, suffix: "", label: "[ Languages ]" },
];

const whyTitle = "[ 제가 기여할 수 있는 것 ]";
const whyItems = [
  { title: "[ 브랜드 포지셔닝 ]", desc: "[ 이 강점을 보여 주는 경험 한두 줄 ]" },
  { title: "[ 브랜드 포지셔닝 ]", desc: "[ 이 강점을 보여 주는 경험 한두 줄 ]" },
  { title: "[ 브랜드 포지셔닝 ]", desc: "[ 이 강점을 보여 주는 경험 한두 줄 ]" },
  { title: "[ 브랜드 포지셔닝 ]", desc: "[ 이 강점을 보여 주는 경험 한두 줄 ]" },
];

const works: Work[] = [
  { title: "[ Project One ]", meta: "[ Branding · 2026 ]", href: "#" },
  { title: "[ Project Two ]", meta: "[ Branding · 2026 ]", href: "#" },
  { title: "[ Project Three ]", meta: "[ Branding · 2026 ]", href: "#" },
  { title: "[ Project Four ]", meta: "[ Branding · 2026 ]", href: "#" },
];

const careerTitle = "[ 걸어온 길 ]";
const careers = [
  { period: "[ 2023 — 현재 ]", company: "[ 회사명 ]", role: "[ 직책 · 주요 업무 ]" },
  { period: "[ 2023 — 현재 ]", company: "[ 회사명 ]", role: "[ 직책 · 주요 업무 ]" },
  { period: "[ 2023 — 현재 ]", company: "[ 회사명 ]", role: "[ 직책 · 주요 업무 ]" },
];
const brands = ["[ Brand A ]", "[ Brand B ]", "[ Brand C ]", "[ Brand D ]", "[ Brand E ]", "[ Brand F ]"];

const faqTitle = "[ 자주 묻는 질문 ]";
const faqs = [
  { q: "[ 어떤 일을 함께할 수 있나요? ]", a: "[ 답변 ]" },
  { q: "[ 어떤 일을 함께할 수 있나요? ]", a: "[ 답변 ]" },
  { q: "[ 어떤 일을 함께할 수 있나요? ]", a: "[ 답변 ]" },
];

const email = "hello@example.com";
const phone = "+82 10 0000 0000";
const socials = [
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
];

/* ───────── 화면 ───────── */

const label = "text-[13px] font-semibold text-soft";
const title = "text-[44px] font-semibold tracking-[-0.04em] md:text-[80px]";
const wrap = "mx-auto w-full max-w-[1440px] px-5 md:px-20";

export default function Home() {
  return (
    <main id="hanpf" className="flex-1 overflow-x-clip">
      <Intro words={introWords} />

      {/* 블록 2 · hp-hero */}
      <section className="hp-hero relative h-[680px] overflow-hidden bg-hero md:h-[900px]">
        <div className="hp-hero__photo absolute bottom-0 left-1/2 h-[calc(100%-110px)] w-[min(640px,80vw)] -translate-x-1/2 rounded-t-[320px] bg-foreground opacity-75" />

        <div className="hp-hero__loc absolute left-0 top-[200px] flex items-center gap-6 rounded-r-full bg-foreground py-[22px] pl-5 pr-[22px] text-[17px] leading-[1.3] text-background md:top-[330px] md:pl-20">
          <p>
            {location[0]}
            <br />
            {location[1]}
          </p>
          <span className="hp-hero__globe flex size-[52px] items-center justify-center rounded-full bg-hero text-[22px]">
            <span className="inline-block animate-spin-slow">✳</span>
          </span>
        </div>

        <p className="hp-hero__role absolute right-5 top-[120px] text-right text-[20px] leading-[1.3] text-background md:left-[76.4%] md:right-auto md:top-[330px] md:text-left md:text-[30px]">
          {role[0]}
          <br />
          {role[1]}
        </p>

        <h1 className="absolute bottom-[30px] left-0 overflow-hidden md:bottom-auto md:top-[546px]">
          <span className="sr-only">{name}</span>
          <span
            aria-hidden="true"
            className="hp-marquee__track flex w-max animate-marquee whitespace-nowrap text-[120px] font-semibold leading-none tracking-[-0.04em] text-background md:text-[260px]"
          >
            <span className="pr-[0.25em]">{name} —</span>
            <span className="pr-[0.25em]">{name} —</span>
          </span>
        </h1>
      </section>

      {/* 블록 3 · hp-about */}
      <section className={`hp-about ${wrap} py-24 md:py-40`}>
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-24">
          <p className="hp-about__big text-[30px] font-medium leading-[1.35] tracking-[-0.02em] md:text-[44px] lg:w-[760px] lg:shrink-0">
            {aboutBig}
          </p>
          <div className="hp-about__side flex flex-col gap-10 lg:w-[420px]">
            <p className="text-[16px] leading-[1.75] text-soft">{aboutSide}</p>
            <Magnet href="#hp-career" label="About me" tone="dark" />
          </div>
        </div>
      </section>

      {/* 블록 4 · hp-stats */}
      <section className={`${wrap}`}>
        <ul className="hp-stats grid grid-cols-1 sm:grid-cols-3">
          {stats.map((s) => (
            <li
              key={s.label}
              className="hp-stats__item flex h-[200px] flex-col gap-3 border-t border-line pt-10 font-semibold"
            >
              <span className="text-[80px] leading-none tracking-[-0.05em] md:text-[110px]">
                <StatCount count={s.count} suffix={s.suffix} />
              </span>
              <span className="text-[13px] text-soft">{s.label}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 블록 5 · hp-why */}
      <section className={`hp-why-section ${wrap} py-24 md:py-40`}>
        <p className={`hp-label ${label}`}>Why me?</p>
        <h2 className={`hp-title mt-3 ${title}`}>{whyTitle}</h2>
        <ul className="hp-why mt-[68px] grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyItems.map((item, i) => (
            <li
              key={i}
              className="hp-why__item group flex h-[260px] flex-col gap-2.5 rounded-2xl bg-surface p-7 transition-colors duration-300 hover:bg-foreground hover:text-background"
            >
              <span className="text-[13px] font-semibold text-soft group-hover:text-background/60">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-auto text-[22px] font-semibold tracking-[-0.02em]">{item.title}</h3>
              <p className="text-[15px] leading-[1.6]">{item.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 블록 6 · hp-work */}
      <section className={`hp-work ${wrap} flex flex-col gap-8 pb-24 md:pb-40`}>
        <p className={`hp-label ${label}`}>Recent work</p>
        <WorkList items={works} />
      </section>

      {/* 블록 7 · hp-career */}
      <section id="hp-career" className={`${wrap} pb-24 md:pb-40`}>
        <div className="hp-career flex flex-col gap-12 lg:flex-row lg:gap-24">
          <div className="flex flex-col gap-3 lg:w-[368px] lg:shrink-0">
            <p className={`hp-label ${label}`}>Career</p>
            <h2 className={`hp-title ${title}`}>{careerTitle}</h2>
          </div>
          <div className="flex-1 lg:max-w-[720px]">
            <ul className="hp-career__table">
              {careers.map((c, i) => (
                <li key={i} className="hp-career__item flex gap-4 border-t border-line py-5">
                  <span className="w-[120px] shrink-0 text-[16px] text-soft md:w-[150px]">{c.period}</span>
                  <div className="flex flex-col gap-1">
                    <span className="text-[16px]">{c.company}</span>
                    <span className="text-[14px] text-soft">{c.role}</span>
                  </div>
                </li>
              ))}
            </ul>
            <p className={`hp-label mt-14 ${label}`}>Brands I&apos;ve worked with</p>
            <ul className="hp-tags flex flex-wrap gap-2 pt-6">
              {brands.map((b) => (
                <li key={b} className="hp-tags__item rounded-full border border-line px-[18px] py-2.5 text-[14px]">
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 블록 8 · hp-faq */}
      <section className={`${wrap} pb-24 md:pb-40`}>
        <p className={`hp-label ${label}`}>FAQ</p>
        <h2 className={`hp-title mt-3 ${title}`}>{faqTitle}</h2>
        <div className="hp-faq mt-[68px] max-w-[1240px]">
          {faqs.map((f, i) => (
            <details key={i} open={i === 0} className="hp-faq__item group border-t border-line">
              <summary className="flex cursor-pointer items-start justify-between gap-6 py-7">
                <span className="text-[20px] font-medium tracking-[-0.02em] md:text-[24px]">{f.q}</span>
                <span
                  aria-hidden="true"
                  className="text-[30px] transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-[760px] pb-7 text-[16px] leading-[1.75] text-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 블록 9 · hp-cta */}
      <footer className="hp-cta bg-foreground text-background">
        <div className={`${wrap} pb-8 pt-28 md:pt-[180px]`}>
          <div className="hp-cta__head flex items-center gap-6">
            <div className="hp-cta__avatar size-16 shrink-0 rounded-full bg-hero md:size-[100px]" />
            <h2 className="text-[56px] font-medium leading-none tracking-[-0.04em] md:text-[120px]">
              Let&apos;s work
              <br />
              together
            </h2>
          </div>

          <div className="hp-cta__line relative h-[200px]">
            <div className="absolute inset-x-0 top-[100px] h-px bg-background" />
            <Magnet
              href={`mailto:${email}`}
              label="Get in touch"
              tone="accent"
              className="absolute right-[8%] top-[30px] md:top-[10px]"
            />
          </div>

          <div className="hp-cta__pills flex flex-wrap gap-3">
            <a
              href={`mailto:${email}`}
              className="hp-pill rounded-full border border-background px-7 py-4 text-[15px] font-medium transition-colors hover:bg-background hover:text-foreground"
            >
              {email}
            </a>
            <a
              href={`tel:${phone.replace(/\s/g, "")}`}
              className="hp-pill rounded-full border border-background px-7 py-4 text-[15px] font-medium transition-colors hover:bg-background hover:text-foreground"
            >
              {phone}
            </a>
          </div>

          <div className="hp-cta__foot flex items-start justify-between pt-[120px]">
            <div className="flex flex-col gap-2">
              <small className="text-[11px]">LOCAL TIME</small>
              <span className="text-[14px]">
                <LocalClock />
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <small className="text-[11px]">SOCIALS</small>
              <div className="flex gap-5 text-[14px]">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} className="hover:underline">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
