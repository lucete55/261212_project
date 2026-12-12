// 피그마 「스타트키트 템플릿」 → 03-imweb-branding (핸님) → #hanpf 화면이에요.
// 클래스 이름(hp-hero, hp-about …)은 피그마 레이어 이름과 같아요.
// 내용은 「신해나 프로필.docx」와 「HAENA_PF.pdf」에서 가져왔어요.
// 아래 목록(배열)만 고쳐도 화면이 바뀌어요. [ 대괄호 ]가 남은 곳은 아직 채워야 하는 칸이에요.
import Image from "next/image";
import Intro from "./_components/hanpf/Intro";
import LocalClock from "./_components/hanpf/LocalClock";
import Magnet from "./_components/hanpf/Magnet";
import StatCount from "./_components/hanpf/StatCount";
import WorkList, { type Work } from "./_components/hanpf/WorkList";

/* ───────── 내용 (여기를 고쳐요) ───────── */

// 블록 1 : 처음에 바뀌며 나오는 인사말 (가정: 피그마에는 '안녕하세요'만 있어서 나머지는 예시예요)
const introWords = ["안녕하세요", "Hello", "Bonjour", "Hola", "こんにちは", "안녕하세요"];

const name = "Shin Hae Na";
const photo = "/hanpf/profile.jpg"; // 아래 "Let's work together" 옆 동그라미 사진
// 첫 화면 가운데 아치 이미지 : 피그마 「pf 12」 사진을 아치 비율로 자른 것
const heroImage = "/hanpf/hero-photo.jpg";
const heroImageAlt = "휴대폰 화면을 보며 디자인을 고민하는 모습";
// 첫 화면 아치 뒤 배경 이미지 : 피그마 「pf_01」
const heroBg = "/hanpf/hero-bg.jpg";
const location = ["Based in", "Seoul · Gyeonggi"];
const role = ["UI/UX Designer", "& Web Platform"];

const aboutBig =
  "문제의 맥락을 빠르게 읽는 눈을 바탕으로 기획과 사용성의 균형을 화면으로 풀어내는 UI·UX 디자이너 신해나 입니다:)";
const aboutSide =
  "보기 좋은 디자인만큼 쓰기 좋은 디자인을 중요하게 생각하며, 서비스를 이용하는 순간부터 운영하는 과정까지 함께 고민하여 디자인합니다.";

// 숫자 (가정: 경력 연수는 회사별 근무 기간을 더해 약 9년 10개월이라 9+로 적었어요)
const stats = [
  { count: 9, suffix: "+", label: "Years of experience" },
  { count: 20, suffix: "+", label: "Projects" },
  { count: 4, suffix: "", label: "Certifications" },
];

const whyTitle = "제가 기여할 수 있는 것";
const whyItems = [
  {
    title: "대형 플랫폼 운영",
    desc: "삼성닷컴 플랫폼 운영으로 운영 페이지, 콘텐츠 화면, 개선 요청에 빠르게 대응해 왔습니다.",
  },
  {
    title: "구축·리뉴얼 실무",
    desc: "삼성닷컴 리뉴얼, SK브로드밴드, 교육청·공공 플랫폼 등 다양한 웹 구축과 리뉴얼을 수행했습니다.",
  },
  {
    title: "컴포넌트 기반 UI",
    desc: "Figma와 Adobe XD로 웹·모바일 화면을 설계하고, 기존 컴포넌트와 가이드에 맞춰 운영합니다.",
  },
  {
    title: "협업과 운영 대응력",
    desc: "기획자, 퍼블리셔, 클라이언트와 소통하며 구현 가능성과 사용자 경험을 함께 고려합니다.",
  },
];

// 작업물 : 「HAENA_PF.pdf」에 있는 프로젝트예요. img는 PDF에서 잘라 낸 이미지예요.
const works: Work[] = [
  {
    title: "Samsung Product Finder",
    meta: "UI/UX 개선 · Personal Work · 2026",
    href: "#",
    img: "/hanpf/work-samsung-finder.jpg",
  },
  {
    title: "삼성닷컴 리뉴얼 · 운영",
    meta: "Renewal & Operation · 2022 — 2026",
    href: "#",
    img: "/hanpf/work-samsung-dotcom.jpg",
  },
  {
    title: "마스턴투자운용",
    meta: "Main & Sub Design · 2021",
    href: "#",
    img: "/hanpf/work-mastern.jpg",
  },
  {
    title: "신세계건설",
    meta: "Sub Design in Figma · 2021",
    href: "#",
    img: "/hanpf/work-shinsegae.jpg",
  },
  {
    title: "춘천교육대학교",
    meta: "Department Website · 2021",
    href: "#",
    img: "/hanpf/work-chuncheon.jpg",
  },
  {
    title: "경산시 GIS MAP",
    meta: "Civic Platform · Web & Mobile · 2020",
    href: "#",
    img: "/hanpf/work-gyeongsan.jpg",
  },
];

const careerTitle = "걸어온 길";
const careers = [
  { period: "2024 — 2026", company: "아이캔매니지먼트", role: "과장 · 삼성닷컴 플랫폼 운영" },
  { period: "2022 — 2023", company: "예우", role: "과장 · 삼성닷컴 리뉴얼 / 플랫폼 운영" },
  { period: "2022", company: "저스트윈", role: "책임 · SK브로드밴드 리뉴얼 디자인" },
  { period: "2022", company: "엘케이아이씨티", role: "과장 · 서울특별시교육청 시스템 UI/UX" },
  { period: "2021 — 2022", company: "저스트윈", role: "책임 · 웹/모바일 UI/UX 디자인" },
  { period: "2019 — 2021", company: "이프커뮤니티", role: "과장 · 공공/데이터 플랫폼 UI/UX" },
  { period: "2019", company: "레이랩", role: "대리 · 포스코 내부 포탈 UI/UX" },
  { period: "2014 — 2019", company: "ADintro · way21 · 에스엔비플러스", role: "웹/앱/모바일 디자인" },
];
const brands = [
  "삼성닷컴",
  "SK브로드밴드",
  "서울특별시교육청",
  "포스코",
  "킨텍스",
  "코웨이",
  "신세계건설",
  "마스턴투자운용",
  "금융투자교육원",
  "한국임업진흥원",
  "경산시",
  "KTH",
];
const tools = ["Figma", "Adobe XD", "Photoshop", "Illustrator", "HTML / CSS"];

const faqTitle = "자주 묻는 질문";
const faqs = [
  {
    q: "어떤 일을 함께할 수 있나요?",
    a: "UI/UX 디자인, 웹·모바일 UI 디자인, 플랫폼 구축·운영 디자인을 맡을 수 있어요. 신규 구축부터 리뉴얼, 운영 화면 수정과 개선까지 함께합니다.",
  },
  {
    q: "언제부터 함께할 수 있나요?",
    a: "즉시 투입이 가능하고, 일정은 협의할 수 있어요. 서울·경기 지역 출근이 가능합니다.",
  },
  {
    q: "어떤 도구로 작업하나요?",
    a: "Figma와 Adobe XD로 컴포넌트 기반 UI와 반응형 화면을 설계하고, Photoshop·Illustrator로 배너·썸네일·아이콘을 만들어요. HTML/CSS 구조를 이해하고 있어 퍼블리셔와 원활하게 협업합니다.",
  },
  {
    q: "보유한 자격증이 있나요?",
    a: "컴퓨터그래픽스운용기능사(2019), GTQ 포토샵 1급(2018), 컬러리스트산업기사(2017), 실기교사 디자인 교원자격증(2012)을 보유하고 있어요.",
  },
];

// 연락처 : 프로필에 이메일·전화가 없어서 비워 둔 칸이에요. 꼭 내 정보로 바꿔 주세요.
const email = "[ your@email.com ]";
const phone = "[ 010 0000 0000 ]";
const socials = [
  { label: "[ Instagram ]", href: "#" },
  { label: "[ LinkedIn ]", href: "#" },
];

/* ───────── 화면 ───────── */

// [ 대괄호 ]가 남은 칸(아직 안 채운 연락처)은 링크가 걸리지 않게 해요.
const isFilled = (v: string) => !v.startsWith("[");
const mailHref = isFilled(email) ? `mailto:${email}` : "#hp-cta";
const telHref = isFilled(phone) ? `tel:${phone.replace(/\s/g, "")}` : "#hp-cta";

const label = "text-[13px] font-semibold text-soft";
const title = "text-[44px] font-semibold tracking-[-0.04em] md:text-[80px]";
const wrap = "mx-auto w-full max-w-[1440px] px-5 md:px-20";

export default function Home() {
  return (
    <main id="hanpf" className="flex-1 overflow-x-clip">
      <Intro words={introWords} />

      {/* 블록 2 · hp-hero */}
      <section className="hp-hero relative h-[680px] overflow-hidden bg-[#26272b] md:h-[900px]">
        {/* 배경 : 피그마 「pf_01」 디자이너 책상 사진 (흐림 3px · 투명도 80%) */}
        <div className="hp-hero__bg absolute inset-0 opacity-80 blur-[3px]" aria-hidden="true">
          <Image src={heroBg} alt="" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="hp-hero__photo absolute bottom-0 left-1/2 h-[calc(100%-110px)] w-[min(640px,80vw)] -translate-x-1/2 overflow-hidden rounded-t-[320px] bg-foreground">
          <Image
            src={heroImage}
            alt={heroImageAlt}
            fill
            priority
            sizes="(min-width: 800px) 640px, 80vw"
            className="object-cover opacity-[0.81]"
          />
        </div>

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
              className="hp-why__item group flex min-h-[260px] flex-col gap-2.5 rounded-2xl bg-surface p-7 transition-colors duration-300 hover:bg-foreground hover:text-background"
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
            <p className={`hp-label mt-14 ${label}`}>Tools</p>
            <ul className="hp-tags flex flex-wrap gap-2 pt-6">
              {tools.map((t) => (
                <li key={t} className="hp-tags__item rounded-full border border-line px-[18px] py-2.5 text-[14px]">
                  {t}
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
      <footer id="hp-cta" className="hp-cta bg-foreground text-background">
        <div className={`${wrap} pb-8 pt-28 md:pt-[180px]`}>
          <div className="hp-cta__head flex items-center gap-6">
            <div className="hp-cta__avatar relative size-16 shrink-0 overflow-hidden rounded-full bg-hero md:size-[100px]">
              <Image src={photo} alt="" fill sizes="100px" className="object-cover object-top" />
            </div>
            <h2 className="text-[56px] font-medium leading-none tracking-[-0.04em] md:text-[120px]">
              Let&apos;s work
              <br />
              together
            </h2>
          </div>

          <div className="hp-cta__line relative h-[200px]">
            <div className="absolute inset-x-0 top-[100px] h-px bg-background" />
            <Magnet
              href={mailHref}
              label="Get in touch"
              tone="accent"
              className="absolute right-[8%] top-[30px] md:top-[10px]"
            />
          </div>

          <div className="hp-cta__pills flex flex-wrap gap-3">
            <a
              href={mailHref}
              className="hp-pill rounded-full border border-background px-7 py-4 text-[15px] font-medium transition-colors hover:bg-background hover:text-foreground"
            >
              {email}
            </a>
            <a
              href={telHref}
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
