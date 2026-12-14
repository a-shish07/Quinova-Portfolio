import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { CSSProperties, FormEvent, ReactNode } from "react";
import LogoIcon from "./LogoIcon";
// import LogoIcon from "LogoIcon";

const MotionContext = createContext(true);

function Tilt({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const [point, setPoint] = useState({ x: 0, y: 0 });
  const enabled = useContext(MotionContext);
  return (
    <div
      onPointerMove={(e) => {
        if (
          e.pointerType === "touch" ||
          !enabled ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        const r = e.currentTarget.getBoundingClientRect();
        setPoint({
          x: ((e.clientX - r.left) / r.width - 0.5) * 12,
          y: ((e.clientY - r.top) / r.height - 0.5) * -12,
        });
      }}
      onPointerLeave={() => setPoint({ x: 0, y: 0 })}
      style={
        {
          "--rx": `${enabled ? point.y : 0}deg`,
          "--ry": `${enabled ? point.x : 0}deg`,
        } as CSSProperties
      }
      className={`motion-safe:[transform:perspective(1000px)_rotateX(var(--rx))_rotateY(var(--ry))] transition-transform duration-300 ease-out ${className}`}
    >
      {children}
    </div>
  );
}

const principles = [
  {
    word: "Curiosity",
    title: "Start with a better question.",
    text: "We look closer, challenge assumptions, and find the possibility hiding inside your problem.",
  },
  {
    word: "Craft",
    title: "Care lives in the details.",
    text: "Every interaction, line of code, and tiny finishing touch is a chance to make something feel exceptional.",
  },
  {
    word: "Connection",
    title: "Make it mean something.",
    text: "Technology is only as powerful as the human connection it creates. That’s where we begin.",
  },
];

function StudioDial() {
  const [active, setActive] = useState(0);
  return (
    <div className="relative mt-10 grid items-center gap-8 overflow-hidden rounded-[28px] border border-[#d8cbe8] bg-[#f0ebf5] p-7 md:grid-cols-[1fr_1.2fr] md:p-10">
      <div className="relative mx-auto flex h-60 w-60 items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-[#cebadf]" />
        <div className="absolute inset-5 rounded-full border border-dashed border-[#b69acc] motion-safe:animate-[spin_45s_linear_infinite]" />
        <div
          className="absolute inset-10 rounded-full bg-gradient-to-br from-[#e1d3f3] to-[#c5a8e8] shadow-[inset_0_0_30px_#ffffff99] transition-transform duration-700"
          style={{ rotate: `${active * 120}deg` }}
        >
          <span className="absolute -top-2 left-1/2 h-5 w-5 rounded-full bg-[#7952d8] shadow-lg" />
        </div>
        <span className="relative font-serif text-7xl italic text-[#6941b0]">
          0{active + 1}
        </span>
        <span className="absolute bottom-1 rounded-full border border-[#dac9e8] bg-[#f8f7f3] px-4 py-2 text-xs uppercase tracking-widest">
          Our inner compass
        </span>
      </div>
      <div>
        <div className="mb-7 flex flex-wrap gap-2">
          {principles.map((p, i) => (
            <button
              key={p.word}
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              className={`min-h-11 rounded-full border px-4 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-violet-600 ${active === i ? "border-[#7952d8] bg-[#7952d8] text-white" : "border-[#cbb6dd] text-[#664b7c]"}`}
            >
              {p.word}
            </button>
          ))}
        </div>
        <div
          key={active}
          className="motion-safe:animate-[quote-in_500ms_ease-out_both]"
        >
          <h3 className="text-3xl font-medium tracking-tight md:text-4xl">
            {principles[active].title}
          </h3>
          <p className="mt-4 max-w-lg text-base leading-7 text-[#665a70]">
            {principles[active].text}
          </p>
        </div>
        <p className="mt-7 text-xs uppercase tracking-widest text-[#725889]">
          Not just what we do. What makes us, us.
        </p>
      </div>
    </div>
  );
}

function Journey() {
  const [step, setStep] = useState(0);
  const steps = [
    [
      "Discover",
      "Find the spark.",
      "We listen, question, and get to the heart of what makes your idea worth building.",
    ],
    [
      "Imagine",
      "Explore the unexpected.",
      "We connect strategy and imagination to give your vision a distinctive direction.",
    ],
    [
      "Create",
      "Make every detail count.",
      "Design and development move together, with your feedback shaping every iteration.",
    ],
    [
      "Launch",
      "Begin what’s next.",
      "We refine, test, and prepare your experience for the people it was made for.",
    ],
  ];
  return (
    <Reveal className="mt-20 border-t border-[#665472] pt-10">
      <div className="flex flex-wrap justify-between gap-4">
        <p className="text-xs uppercase tracking-[.18em] text-[#d2bbed]">
          The journey / From what if to what’s next
        </p>
        <span className="text-xs text-slate-300">Explore our process ↓</span>
      </div>
      <div className="relative mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {steps.map(([name], i) => (
          <button
            onClick={() => setStep(i)}
            key={name}
            aria-pressed={step === i}
            className={`group relative min-h-28 overflow-hidden rounded-2xl border p-5 text-left transition-all duration-500 focus-visible:ring-2 focus-visible:ring-[#c7a5fb] ${step === i ? "-translate-y-2 border-[#c7a5fb] bg-[#d8c0fc] text-[#332044] shadow-xl" : "border-[#6d557e] hover:bg-[#49345e]"}`}
          >
            <span className="text-xs">0{i + 1}</span>
            <span className="mt-4 flex items-center justify-between text-xl">
              {name}
              <Arrow diagonal />
            </span>
            {step === i && (
              <span className="absolute bottom-0 left-0 h-1 w-full origin-left bg-[#7952d8] motion-safe:animate-[line-grow_600ms_ease-out_both]" />
            )}
          </button>
        ))}
      </div>
      <div
        key={step}
        className="mt-7 grid gap-3 motion-safe:animate-[quote-in_500ms_ease-out_both] md:grid-cols-2"
      >
        <h3 className="font-serif text-3xl italic text-[#d8baff]">
          {steps[step][1]}
        </h3>
        <p className="max-w-lg text-sm leading-7 text-slate-300">
          {steps[step][2]}
        </p>
      </div>
    </Reveal>
  );
}

function Arrow({
  diagonal = false,
  className = "",
}: {
  diagonal?: boolean;
  className?: string;
}) {
  return (
    <svg
      className={`h-5 w-5 shrink-0 ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d={diagonal ? "M5 19 19 5M5 5h14v14" : "M4 12h16m-6-6 6 6-6 6"} />
    </svg>
  );
}


const projects = [
  {
    name: "SR Artémore",
    image: "/sr-artemore.png",
    type: "Fashion & Beauty · E-commerce",
    category: "Development",
    color: "bg-[#e5e1f4]",
    description: "Developed a modern fashion and beauty e-commerce platform..."
  },
  {
    name: "Singh Medicals",
    image: "/singh-medicals.png",
    type: "Medical · E-commerce",
    category: "Development",
    color: "bg-[#e5e8db]",
    description: "Developed a medical e-commerce platform..."
  },
  {
    name: "Snifora",
    image: "/snifora.png",
    type: "Pets Accessories · E-commerce",
    category: "Development",
    color: "bg-[#e2e6ef]",
    description: "Built a modern pet accessories e-commerce platform..."
  },
  {
    name: "Vendrax",
    image: "/vendrax.png",
    type: "Fashion & Lifestyle · E-commerce",
    category: "Branding",
    color: "bg-[#f0ded6]",
    description: "Built a modern fashion and lifestyle e-commerce platform..."
  },
];

const services = [
  {
    title: "Web development",
    tags: "Websites / Web apps / E-commerce",
    text: "Fast, scalable, and beautifully engineered. We turn ambitious ideas into seamless digital experiences.",
    number: "01",
  },
  {
    title: "UI/UX & digital design",
    tags: "Research / Interfaces / Prototyping",
    text: "Human-centered experiences that feel effortless. We connect your business goals with what your users really need.",
    number: "02",
  },
  {
    title: "App development",
    tags: "iOS / Android / Cross-platform",
    text: "Your ideas, in the palm of their hands. Intuitive mobile experiences built for everyday impact.",
    number: "03",
  },
  {
    title: "AI & intelligent solutions",
    tags: "Automation / AI integration / Analytics",
    text: "Make the complex feel simple. Purpose-built intelligent tools that help your business work smarter.",
    number: "04",
  },
  {
    title: "Branding & digital growth",
    tags: "Identity / Strategy / Digital marketing",
    text: "A brand people remember. We shape distinctive identities and thoughtful strategies that move you forward.",
    number: "05",
  },
];
const quotes = [
  {
    quote:
      "Great digital work doesn’t just look different. It makes a real difference to the people using it.",
    name: "The Quinova approach",
    role: "Thoughtful design. Meaningful impact.",
  },
  {
    quote:
      "The best partnerships start with a conversation, grow through collaboration, and end with something extraordinary.",
    name: "Built together",
    role: "Your vision. Our shared ambition.",
  },
  {
    quote:
      "We believe every ambitious idea deserves the right mix of creativity, care, and beautifully written code.",
    name: "Our commitment",
    role: "From the first sketch to the final launch.",
  },
];

function OrbitalArt() {
  return (
    <Tilt className="relative flex h-[390px] w-full items-center justify-center md:h-[530px]">
      <div className="pointer-events-none absolute inset-5 rounded-[50%] border border-[#dcd0ec]/70 [transform:rotate(-25deg)_scaleY(.8)]" />
      <div className="pointer-events-none absolute inset-10 motion-safe:animate-[spin_35s_linear_infinite]">
        <span className="absolute left-8 top-12 h-5 w-5 rounded-full bg-gradient-to-br from-[#d5c4ff] to-[#7650ca] shadow-[0_5px_20px_#7952d855]" />
      </div>
      <span className="absolute bottom-0 left-6 font-mono text-xs tracking-widest text-[#71617d]">
        THE POSSIBILITY ENGINE
      </span>
      <div className="absolute h-72 w-72 rounded-full bg-violet-300/30 blur-3xl" />
      <svg
        viewBox="0 0 550 500"
        className="relative w-full max-w-[560px] motion-safe:animate-[float_7s_ease-in-out_infinite]"
        role="img"
        aria-label="Sculptural violet orbit made of interwoven elliptical rings"
      >
        <defs>
          <linearGradient id="orbit" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#b5a2ff" />
            <stop offset=".35" stopColor="#7b51f2" />
            <stop offset=".7" stopColor="#4d21b5" />
            <stop offset="1" stopColor="#a388f4" />
          </linearGradient>
        </defs>
        <g transform="translate(275 245) rotate(-31)">
          <g className="origin-center motion-safe:animate-[sculpture_14s_ease-in-out_infinite]">
            {Array.from({ length: 43 }, (_, i) => (
              <ellipse
                key={i}
                rx={168 - i * 0.45}
                ry={46 + i * 2.4}
                fill="none"
                stroke="url(#orbit)"
                strokeWidth="2.9"
                transform={`rotate(${i * 2.7})`}
              />
            ))}
          </g>
        </g>
      </svg>
      <div className="absolute left-0 top-12 flex items-center gap-2 rounded-full border border-white bg-white/80 px-4 py-2 text-xs backdrop-blur-md md:left-5">
        <span className="h-1.5 w-1.5 rounded-full bg-[#7651df]" /> IDEAS INTO
        IMPACT
      </div>
      <div className="absolute bottom-6 right-0 flex items-center gap-3 rounded-xl border border-white bg-white/85 px-4 py-3 shadow-lg shadow-violet-950/5 backdrop-blur-md md:right-3">
        <span className="text-2xl text-[#7250d8]">✳</span>
        <div className="text-xs leading-5">
          A little unconventional.
          <br />
          <span className="font-semibold">A lot of possibility.</span>
        </div>
      </div>
      <span className="absolute right-6 top-14 text-4xl text-[#8c73c5]">+</span>
    </Tilt>
  );
}

function ProjectArt({ index }: { index: number }) {
  if (index === 0)
    return (
      <div className="w-[84%] translate-y-7 rotate-[-5deg] rounded-xl bg-[#faf9fe] p-4 shadow-2xl shadow-[#3b2953]/15 transition-transform duration-700 group-hover:rotate-0 md:p-6">
        <div className="mb-5 flex items-center justify-between border-b border-black/5 pb-3">
          <b className="text-sm">◉ orbit</b>
          <span className="text-xs text-slate-600">Your money, in motion.</span>
          <span className="h-6 w-6 rounded-full bg-violet-200" />
        </div>
        <div className="flex gap-4">
          <div className="hidden w-1/5 space-y-4 text-xs text-slate-600 md:block">
            <p className="rounded bg-violet-100 p-2 text-violet-800">
              Overview
            </p>
            <p>Transactions</p>
            <p>My accounts</p>
            <p>Analytics</p>
          </div>
          <div className="flex-1">
            <p className="text-xs text-slate-600">Total balance</p>
            <p className="mt-1 text-3xl tracking-tight">
              $24,680<span className="text-lg text-slate-600">.00</span>
            </p>
            <div className="mt-5 flex h-24 items-end gap-2">
              {[30, 47, 40, 63, 49, 76, 65, 91, 80, 100, 85, 116].map(
                (v, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t bg-[#8b6cdc]"
                    style={{ height: `${v * 0.7}%`, opacity: 0.45 + i / 22 }}
                  />
                ),
              )}
            </div>
            <div className="mt-4 flex justify-between text-xs text-slate-600">
              <span>Jan</span>
              <span>Jun</span>
              <span>Dec</span>
            </div>
          </div>
        </div>
      </div>
    );
  if (index === 1)
    return (
      <div className="w-[82%] translate-y-6 rotate-[5deg] bg-[#f6f5ef] p-5 shadow-2xl shadow-black/15 transition-transform duration-700 group-hover:rotate-0">
        <div className="flex justify-between border-b border-black/15 pb-3">
          <b className="font-serif text-2xl">forma.</b>
          <span className="text-xs">Objects for living ↗</span>
        </div>
        <div className="grid grid-cols-2 items-center gap-3 py-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-600">
              Less, but better.
            </p>
            <h4 className="mt-3 font-serif text-4xl leading-none">
              Make room
              <br />
              for calm.
            </h4>
            <span className="mt-5 inline-block border-b border-black text-xs">
              Explore the collection ↗
            </span>
          </div>
          <div className="relative flex h-44 items-end justify-center bg-[#dbd9c9]">
            <div className="absolute top-3 h-28 w-24 rounded-t-[50%] rounded-b-[35%] bg-gradient-to-r from-[#aaa07a] via-[#d7c7a4] to-[#a29573] shadow-lg" />
            <div className="absolute bottom-0 h-9 w-full bg-[#c6c3ae]" />
            <div className="absolute bottom-8 h-2 w-20 rounded-full bg-[#8c8061]/30 blur-sm" />
          </div>
        </div>
      </div>
    );
  if (index === 2)
    return (
      <div className="w-[84%] translate-y-6 rotate-[-4deg] rounded-xl bg-[#192127] p-6 text-white shadow-2xl transition-transform duration-700 group-hover:rotate-0">
        <div className="flex justify-between text-xs">
          <b className="text-base">
            nexus<span className="text-[#b1e1ca]">✳</span>
          </b>
          <span className="text-slate-300">Your thinking, amplified.</span>
        </div>
        <div className="py-9 text-center">
          <div className="mb-3 text-4xl text-[#b1e1ca]">✳</div>
          <h4 className="text-2xl tracking-tight">Where ideas find clarity.</h4>
          <p className="mt-2 text-xs text-slate-300">
            An intelligent workspace for your next big thing.
          </p>
          <div className="mt-6 rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-left text-xs text-slate-300">
            What would you like to explore?{" "}
            <span className="float-right">↗</span>
          </div>
        </div>
      </div>
    );
  return (
    <div className="flex w-[82%] translate-y-6 rotate-[5deg] flex-col items-center bg-[#c45736] p-8 text-[#fff0d5] shadow-2xl transition-transform duration-700 group-hover:rotate-0">
      <div className="text-xs uppercase tracking-[.3em]">
        A brighter kind of everyday
      </div>
      <div className="py-5 font-serif text-7xl tracking-[-.08em] md:text-8xl">
        morrow<span className="text-4xl">®</span>
      </div>
      <div className="flex w-full justify-between border-t border-[#fff0d5]/40 pt-5 text-xs">
        <span>Good things ahead.</span>
        <span>Brand new perspectives ↗</span>
      </div>
    </div>
  );
}

function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`${className} ${entered ? "motion-safe:animate-[arrive_900ms_cubic-bezier(.2,.7,.2,1)_both]" : ""}`}
    >
      {children}
    </div>
  );
}

function CapabilityArt({ index }: { index: number }) {
  return (
    <div
      key={index}
      className="relative flex h-[300px] items-center justify-center motion-safe:animate-[arrive_700ms_ease-out_both]"
      aria-hidden="true"
    >
      <div className="absolute h-56 w-56 rounded-full border border-[#c6aff5]/25" />
      <div className="absolute h-72 w-72 rounded-full border border-dashed border-[#c6aff5]/25 motion-safe:animate-[spin_50s_linear_infinite]" />
      {index === 0 ? (
        <div className="relative w-60 -rotate-6 rounded-xl border border-white/20 bg-[#46355f] p-5 shadow-2xl motion-safe:animate-[float_6s_ease-in-out_infinite]">
          <div className="mb-5 flex gap-1.5">
            {[1, 2, 3].map((i) => (
              <span key={i} className="h-2 w-2 rounded-full bg-[#c6aff5]" />
            ))}
          </div>
          <p className="font-mono text-sm text-[#dfceff]">
            &lt;possibility&gt;
          </p>
          <div className="space-y-3 py-5 pl-4">
            {[80, 55, 70].map((w) => (
              <div
                key={w}
                className="h-2 rounded-full bg-gradient-to-r from-[#ba91ff] to-[#7652af]"
                style={{ width: `${w}%` }}
              />
            ))}
          </div>
          <p className="font-mono text-sm text-[#dfceff]">&lt;/ordinary&gt;</p>
          <div className="absolute -bottom-5 -right-6 rounded-xl bg-[#d6c3fa] px-5 py-3 text-sm font-medium text-[#332044]">
            Built to go beyond. ↗
          </div>
        </div>
      ) : index === 1 ? (
        <div className="relative h-48 w-52">
          <div className="absolute inset-0 rotate-[-14deg] rounded-2xl border border-[#bc99fb] bg-[#7550af]" />
          <div className="absolute inset-0 rotate-6 rounded-2xl bg-[#e8dcfa] p-5 shadow-xl motion-safe:animate-[float_6s_ease-in-out_infinite]">
            <div className="h-12 w-12 rounded-full bg-[#8f69cc]" />
            <div className="mt-6 h-3 w-28 rounded bg-[#b59acc]" />
            <div className="mt-3 h-2 w-36 rounded bg-[#cbb7dd]" />
            <div className="mt-5 flex gap-2">
              <span className="h-8 w-20 rounded-full bg-[#7952d8]" />
              <span className="h-8 w-8 rounded-full border border-[#aa8fc1]" />
            </div>
          </div>
          <span className="absolute -right-10 bottom-2 text-6xl text-[#d4bbff]">
            ↖
          </span>
        </div>
      ) : index === 2 ? (
        <div className="relative h-60 w-32 rotate-12 rounded-[28px] border-[5px] border-[#a88ac9] bg-[#ece2fa] p-3 shadow-2xl motion-safe:animate-[float_6s_ease-in-out_infinite]">
          <div className="mx-auto h-2 w-12 rounded-full bg-[#392b4c]" />
          <div className="mt-7 text-sm font-semibold text-[#493265]">
            Hello, possibility.
          </div>
          <div className="mt-4 h-20 rounded-xl bg-gradient-to-br from-[#b397e5] to-[#7952d8]" />
          <div className="mt-4 flex gap-2">
            <div className="h-10 flex-1 rounded-lg bg-[#d5c1ec]" />
            <div className="h-10 flex-1 rounded-lg bg-[#d5c1ec]" />
          </div>
        </div>
      ) : (
        <svg
          viewBox="0 0 300 300"
          className="h-64 w-64 motion-safe:animate-[spin_40s_linear_infinite]"
        >
          <g transform="translate(150 150)">
            {Array.from({ length: index === 3 ? 12 : 8 }, (_, i) => (
              <ellipse
                key={i}
                rx="100"
                ry={index === 3 ? "37" : "57"}
                transform={`rotate(${i * (index === 3 ? 15 : 22.5)})`}
                stroke="#c8a7ff"
                strokeWidth="1.5"
                fill="none"
              />
            ))}
          </g>
          <circle cx="150" cy="150" r="20" fill="#d5baff" />
        </svg>
      )}
    </div>
  );
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [service, setService] = useState(0);
  const [filter, setFilter] = useState("All work");
  const [selected, setSelected] = useState<number | null>(null);
  const [quote, setQuote] = useState(0);
  const [formOpen, setFormOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [motion, setMotion] = useState(true);
  const linkClass =
    "min-h-11 inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600";
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      localStorage.setItem(
        "quinova-project-inquiry",
        JSON.stringify({ ...data, createdAt: new Date().toISOString() }),
      );
      setMessage(
        "Your project brief is saved in this browser. Email solutions@quinova.tech to share it with the team.",
      );
    } catch {
      setMessage(
        "Your browser could not save this brief. Please email solutions@quinova.tech to get in touch.",
      );
    }
  }
  return (
    <MotionContext.Provider value={motion}>
      <div
        className={`overflow-x-hidden bg-[#f8f7f3] font-sans text-[#25242a] selection:bg-[#d9cdfa] ${motion ? "" : "[&_*]:!animate-none [&_*]:!transition-none"}`}
      >
        <button
          onClick={() => setMotion(!motion)}
          aria-pressed={!motion}
          className="fixed bottom-4 right-4 z-50 min-h-11 rounded-full border border-[#c7b7df] bg-[#f8f7f3]/95 px-4 text-xs text-[#513a75] shadow-lg backdrop-blur focus-visible:ring-2 focus-visible:ring-violet-600"
        >
          {motion ? "Ⅱ Pause motion" : "▷ Enable motion"}
        </button>
        <header className="relative z-20 mx-auto flex max-w-[1440px] items-center justify-between px-2 py-5 md:px-12 lg:px-20">
          
<a
  href="#"
  aria-label="Quinova home"
  className={`${linkClass} gap-0`}
>
 <div className="w-12 h-14 flex items-center justify-start">
                {/* <img src="QuinovaIcon.svg" alt="Logo" className="w-full h-full object-contain" /> */}
                <LogoIcon width={40} height={40} className="text-black" />
              </div>

  <div className="flex min-h-[46px] flex-col justify-center leading-none">
    <span className="text-[27px] font-bold tracking-[0.5px] text-black">
      QUINOVA
    </span>
    <span className="mt-[3px] text-[10px] font-medium tracking-[3.5px] text-[#7852dc]">
      IT SOLUTIONS
    </span>
  </div>
</a>



          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 text-sm md:flex"
          >
            {[
              ["About", "about"],
              ["Services", "services"],
              ["Our work", "work"],
              ["Testimonials", "testimonials"],
            ].map(([label, id]) => (
              <a
                className={`${linkClass} transition-colors hover:text-violet-700`}
                href={`#${id}`}
                key={id}
              >
                {label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className={`${linkClass} hidden gap-2 md:gap-7 rounded-full border border-[#bebbc5] px-2 md:px-5 text-sm md:flex`}
          >
            Let’s talk <Arrow diagonal />
          </a>
          <button
            aria-label="Toggle navigation" 
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
            className={`${linkClass} px-3 text-sm md:hidden`}
          >
            {menu ? "Close −" : "Menu +"}
          </button>
          {menu && (
            <nav
              className="absolute left-0 right-0 top-full flex flex-col border-b border-black/10 bg-[#f8f7f3] p-6 md:hidden"
              aria-label="Mobile navigation"
            >
              {["About", "Services", "Work", "Testimonials", "Contact"].map(
                (item) => (
                  <a
                    key={item}
                    className={linkClass}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setMenu(false)}
                  >
                    {item}
                  </a>
                ),
              )}
            </nav>
          )}
        </header>

        <main>
          <section className="relative mx-auto max-w-[1440px] px-6 pb-9 pt-12 md:px-12 md:pt-16 lg:px-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-10 h-[460px] w-3/5 bg-[radial-gradient(#b69bda_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse,black,transparent_68%)]"
            />
            <div className="grid items-center lg:grid-cols-[1.1fr_1fr]">
              <div className="relative z-10">
                <p className="mb-7 flex items-center gap-2.5 text-xs uppercase tracking-[.17em]">
                  <span className="h-2 w-2 rounded-full bg-[#7752de] motion-safe:animate-pulse" />{" "}
                  Independent minds. Extraordinary outcomes.
                </p>
                <h1 className="text-[60px] font-medium leading-[1.03] tracking-[-.065em] sm:text-[78px] md:text-[88px] lg:text-[96px] xl:text-[108px]">
                  <span className="block motion-safe:animate-[arrive_800ms_ease-out_both]">
                    We turn
                    <span
                      aria-hidden="true"
                      className="ml-4 inline-block align-top text-4xl text-[#7952d8] motion-safe:animate-[spin_18s_linear_infinite]"
                    >
                      ✳
                    </span>
                  </span>
                  <span className="block motion-safe:animate-[arrive_1100ms_ease-out_both]">
                    bold ideas into
                  </span>
                  <span className="relative inline-block font-serif italic text-[#7954d7] motion-safe:animate-[arrive_1400ms_ease-out_both]">
                    digital impact.
                    <svg
                      viewBox="0 0 600 30"
                      className="absolute -bottom-4 left-0 h-6 w-full overflow-visible"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 19Q240-8 590 12"
                        stroke="#b69bde"
                        strokeWidth="2"
                        strokeDasharray="650"
                        className="motion-safe:animate-[draw_2s_ease-out_both]"
                      />
                    </svg>
                  </span>
                </h1>
                <p className="mt-7 max-w-[370px] text-base leading-7 text-[#67646c]">
                  A creative technology studio building brands, websites, and
                  digital experiences that move you forward.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <a
                    className={`${linkClass} group gap-8 rounded-full bg-[#7952d8] py-3.5 pl-6 pr-5 text-sm text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#6039b9] hover:shadow-[0_12px_25px_#7952d833]`}
                    href="#work"
                  >
                    Explore our work{" "}
                    <Arrow
                      diagonal
                      className="transition-transform group-hover:rotate-45"
                    />
                  </a>
                  <a
                    href="#about"
                    className={`${linkClass} gap-2 text-sm text-[#685577]`}
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#cbbadd]">
                      ↓
                    </span>{" "}
                    Meet the minds
                  </a>
                </div>
              </div>
              <OrbitalArt />
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-[#dcd9e0] pt-6 text-xs text-[#66616d] md:mt-16">
              <span>STRATEGY MEETS CREATIVITY. CODE MEETS POSSIBILITY.</span>
              <a href="#about" className={`${linkClass} gap-3`}>
                Scroll to discover <span className="text-lg">↓</span>
              </a>
              <span className="hidden items-center gap-2 md:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-[#698b59]" /> Open
                for good collaborations
              </span>
            </div>
          </section>

          <div
            className="overflow-hidden border-y border-[#e0d9ec] bg-[#eee9f6] py-5"
            aria-label="Design. Develop. Disrupt. Repeat."
          >
            <div className="flex w-max items-center gap-9 text-2xl font-medium tracking-tight text-[#6a4aa5] motion-safe:animate-[marquee_35s_linear_infinite]">
              {Array.from({ length: 4 }, (_, i) => (
                <span className="flex items-center gap-9" key={i}>
                  DESIGN <span className="text-3xl">✳</span> DEVELOP{" "}
                  <span className="text-3xl">✳</span> DISRUPT{" "}
                  <span className="text-3xl">✳</span> REPEAT{" "}
                  <span className="text-3xl">✳</span>
                </span>
              ))}
            </div>
          </div>

          <section
            id="about"
            className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 lg:px-20 lg:py-32"
          >
            <Reveal>
              <div className="mb-12 flex flex-wrap items-start justify-between gap-6">
                <p className="text-xs uppercase tracking-[.18em]">
                  01 / Inside the studio
                </p>
                <p className="max-w-64 text-sm leading-6 text-[#67646c]">
                  A healthy disregard for ordinary.
                  <br />
                  An obsession with what’s possible.
                </p>
              </div>
              <h2 className="max-w-4xl text-5xl font-medium leading-[1.08] tracking-[-.05em] md:text-7xl">
                A little left brain.
                <br />
                <span className="font-serif italic text-[#7952d8]">
                  A little out of our minds.
                </span>
              </h2>
            </Reveal>
            <div className="mt-14 grid gap-5 md:grid-cols-12">
              <Reveal className="group relative min-h-[390px] overflow-hidden rounded-[24px] bg-[#e8e0f2] p-8 md:col-span-5">
                <span className="text-xs uppercase tracking-[.15em]">
                  The Quinova DNA
                </span>
                <div
                  aria-hidden="true"
                  className="relative mx-auto mt-8 h-48 w-48 motion-safe:animate-[float_8s_ease-in-out_infinite]"
                >
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="absolute inset-3 rounded-[36%] border-[1.5px] border-[#8d66be] motion-safe:animate-[spin_24s_linear_infinite]"
                      style={{
                        transform: `rotate(${i * 60}deg)`,
                        animationDelay: `${i * -8}s`,
                      }}
                    />
                  ))}
                  <span className="absolute inset-0 flex items-center justify-center font-serif text-8xl italic text-[#7952d8]">
                    q.
                  </span>
                </div>
                <span className="absolute left-6 top-24 -rotate-12 rounded-full bg-[#fcfaf5] px-4 py-2 text-sm shadow-md transition-transform group-hover:rotate-0">
                  Curiosity, always.
                </span>
                <span className="absolute bottom-20 right-5 rotate-6 rounded-full bg-[#7952d8] px-4 py-2 text-sm text-white shadow-md transition-transform group-hover:rotate-0">
                  Ordinary? Never.
                </span>
                <p className="absolute bottom-7 left-8 text-sm text-[#64516f]">
                  Different minds. One shared ambition.
                </p>
              </Reveal>
              <div className="grid gap-5 md:col-span-7">
                <Reveal className="rounded-[24px] border border-[#ddd5e6] p-7 md:p-9">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ebe2f6] text-xl text-[#7952d8]">
                      ↗
                    </span>
                    <span className="text-xs uppercase tracking-wider">
                      Small team. Expansive thinking.
                    </span>
                  </div>
                  <p className="text-xl leading-relaxed tracking-tight md:text-2xl">
                    We’re thinkers, makers, and beautifully restless
                    problem-solvers. Bringing{" "}
                    <span className="font-serif text-3xl italic text-[#7952d8]">
                      human instinct
                    </span>{" "}
                    and intelligent technology to the same table.
                  </p>
                </Reveal>
                <Reveal className="grid grid-cols-2 gap-5">
                  {[
                    [
                      "01",
                      "Built around people.",
                      "Empathy before interfaces. Purpose before pixels.",
                    ],
                    [
                      "02",
                      "Made to mean more.",
                      "Not just beautiful. Useful, memorable, unmistakably you.",
                    ],
                  ].map(([n, title, text]) => (
                    <div
                      key={n}
                      className="group rounded-[24px] bg-[#efede8] p-6 transition-all duration-500 hover:-translate-y-2 hover:bg-[#e9e0f4]"
                    >
                      <span className="font-serif text-4xl italic text-[#7952d8]">
                        {n}
                      </span>
                      <h3 className="mt-4 text-lg font-medium">{title}</h3>
                      <p className="mt-2 text-sm leading-6 text-[#67646c]">
                        {text}
                      </p>
                    </div>
                  ))}
                </Reveal>
              </div>
            </div>
            <StudioDial />
          </section>

          <section
            id="services"
            className="relative overflow-hidden bg-[#2c233b] px-6 py-24 text-[#f6f1fc] md:px-12 lg:px-20"
          >
            <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-[#7952d8]/15 blur-3xl motion-safe:animate-[breathe_8s_ease-in-out_infinite]" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(#c7a5fb06_1px,transparent_1px),linear-gradient(90deg,#c7a5fb06_1px,transparent_1px)] bg-[size:60px_60px]"
            />
            <div className="relative mx-auto max-w-[1280px]">
              <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-5">
                <div>
                  <p className="mb-6 text-xs uppercase tracking-[.18em] text-[#d2bbed]">
                    02 / The possibility lab
                  </p>
                  <h2 className="text-5xl font-medium leading-[1.1] tracking-[-.04em] md:text-6xl">
                    Your ambition.
                    <br />
                    <span className="font-serif italic text-[#c7a5fb]">
                      Our unfair advantage.
                    </span>
                  </h2>
                </div>
                <p className="max-w-64 text-sm leading-6 text-slate-300">
                  Five disciplines. Endless possibilities.
                  <br />
                  Pick a capability. Explore the potential.
                </p>
              </Reveal>
              <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_1fr]">
                <div>
                  {services.map((s, i) => (
                    <div key={s.title} className="border-t border-[#665472]">
                      <button
                        className="group flex min-h-24 w-full items-center gap-4 py-5 text-left focus-visible:ring-2 focus-visible:ring-[#c7a5fb]"
                        onClick={() => setService(i)}
                        aria-expanded={service === i}
                      >
                        <span className="text-xs text-[#d2bbed]">
                          {s.number}
                        </span>
                        <span
                          className={`flex-1 text-xl tracking-tight transition-transform duration-300 group-hover:translate-x-2 md:text-2xl ${service === i ? "text-[#d8baff]" : ""}`}
                        >
                          {s.title}
                        </span>
                        <span
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#79628f] transition-all duration-500 ${service === i ? "rotate-[-45deg] bg-[#c7a5fb] text-[#2c233b]" : ""}`}
                        >
                          <Arrow />
                        </span>
                      </button>
                      <div
                        className={`grid transition-[grid-template-rows] duration-500 ${service === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                      >
                        <div className="overflow-hidden">
                          <p className="pb-6 pl-8 pr-6 text-sm leading-7 text-slate-300">
                            {s.text}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="relative overflow-hidden rounded-[28px] border border-[#675074] bg-gradient-to-br from-[#49345e] to-[#332740] p-7 lg:sticky lg:top-8">
                  <div className="flex justify-between text-xs uppercase tracking-widest text-[#dfceef]">
                    <span>Capability / {services[service].number}</span>
                    <span>↗</span>
                  </div>
                  <CapabilityArt index={service} />
                  <div
                    key={service}
                    className="motion-safe:animate-[arrive_600ms_ease-out_both]"
                  >
                    <h3 className="text-2xl tracking-tight">
                      {services[service].title}
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {services[service].tags.split(" / ").map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-[#8b70a0] px-3 py-2 text-xs text-[#eee1ff]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <a
                      href="#contact"
                      className="mt-7 flex min-h-11 items-center justify-between border-t border-[#79628f] pt-4 text-sm"
                    >
                      Let’s build something remarkable <Arrow diagonal />
                    </a>
                  </div>
                </div>
              </div>
              <Journey />
            </div>
          </section>

          <section
            id="work"
            className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 lg:px-20"
          >
            <div className="mb-10 flex flex-wrap items-end justify-between gap-7">
              <div>
                <p className="mb-5 text-xs uppercase tracking-[.18em]">
                  03 / Selected explorations
                </p>
                <h2 className="text-4xl font-medium tracking-[-.04em] md:text-5xl">
                  Less ordinary.
                  <br />
                  <span className="font-serif italic text-[#7952d8]">
                    More extraordinary.
                  </span>
                </h2>
              </div>
              <div
                className="flex flex-wrap gap-2"
                aria-label="Filter projects"
              >
                {/* {["All work", "Development", "Design", "Branding"].map((t) => (
                  <button
                    key={t}
                    onClick={() => {
                      setFilter(t);
                      setSelected(null);
                    }}
                    aria-pressed={filter === t}
                    className={`min-h-11 rounded-full border px-4 text-xs transition-colors focus-visible:ring-2 focus-visible:ring-violet-600 ${filter === t ? "border-[#29262f] bg-[#29262f] text-white" : "border-[#d8d4dd] hover:bg-[#eee8f5]"}`}
                  >
                    {t}
                  </button>
                ))} */}
              </div>
            </div>
            <div className="grid items-start gap-x-10 gap-y-14 md:grid-cols-2">
              {projects.map(
                (p, i) =>
                  (filter === "All work" || filter === p.category) && (
                    <Reveal
                      key={p.name}
                      className={`min-w-0 ${filter === "All work" && i % 2 ? "md:mt-24" : ""}`}
                    >
                      <article className="group">
                        <button
                          onClick={() => setSelected(selected === i ? null : i)}
                          aria-expanded={selected === i}
                          aria-label={`Explore ${p.name} concept`}
                          className={`relative flex h-[360px] w-full items-center justify-center overflow-hidden rounded-[24px] focus-visible:ring-2 focus-visible:ring-violet-600 md:h-[430px] ${p.color}`}
                        >
                          <span className="absolute left-6 top-5 z-10 text-xs uppercase tracking-[.15em]">
                            Website / 0{i + 1}
                          </span>
                          <span className="absolute right-6 top-5 text-xs">
                            © QUINOVA
                          </span>
                          <span className="absolute h-72 w-72 rounded-full border border-black/10 transition-transform duration-1000 group-hover:scale-150" />
                          <span className="absolute h-96 w-96 rounded-full border border-dashed border-black/10 motion-safe:animate-[spin_70s_linear_infinite]" />
                          <Tilt className="relative flex w-full items-center justify-center">
                            <div
                              className="flex w-full items-center justify-center motion-safe:animate-[levitate_8s_ease-in-out_infinite]"
                              style={{ animationDelay: `${i * -2}s` }}
                            >
                             <img
  src={p.image}
  alt={`${p.name} website screenshot`}
  className="relative z-[2] h-[85%] w-[90%] rounded-xl object-contain shadow-2xl transition-transform duration-700 group-hover:scale-[1.03]"
/>
                            </div>
                          </Tilt>
                          <span className="absolute bottom-5 right-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#f8f7f3] text-xs transition-all duration-500 group-hover:rotate-[-15deg] group-hover:bg-[#7952d8] group-hover:text-white">
                            Explore ↗
                          </span>
                        </button>
                        <div className="mt-5 flex items-start gap-4">
                          <span className="pt-1 font-serif text-3xl italic text-[#7952d8]">
                            0{i + 1}
                          </span>
                          <div className="flex-1">
                            <h3 className="text-2xl font-medium tracking-tight">
                              {p.name}
                            </h3>
                            <p className="mt-1 text-sm text-[#716a76]">
                              {p.type}
                            </p>
                          </div>
                          <span className="rounded-full border border-[#d5cddd] px-3 py-2 text-xs">
                            {p.category}
                          </span>
                        </div>
                        {selected === i && (
                          <div className="mt-5 rounded-2xl bg-[#eee9f5] p-6 text-sm leading-7 motion-safe:animate-[arrive_500ms_ease-out_both]">
                            <span className="mb-2 block text-xs uppercase tracking-wider text-[#6b49a3]">
                              Behind the concept
                            </span>
                            {p.description}
                            <a
                              href="#contact"
                              className="mt-3 flex min-h-11 items-center gap-3 font-medium text-[#6740b2]"
                            >
                              Build something like this <Arrow />
                            </a>
                          </div>
                        )}
                      </article>
                    </Reveal>
                  ),
              )}
            </div>
            <p className="mt-8 text-xs text-[#716a76]">
              A glimpse of what’s possible. Featured projects are live and are working.
            </p>
          </section>

          <section
            id="testimonials"
            className="relative overflow-hidden bg-[#eae3f2] px-6 py-24 md:px-12 lg:px-20"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 bottom-8 flex items-end gap-3 [transform:rotate(-15deg)]"
            >
              {Array.from({ length: 15 }, (_, i) => (
                <span
                  key={i}
                  className="w-3 rounded-full bg-[#c9b2e1]/35 motion-safe:animate-[sound_3s_ease-in-out_infinite]"
                  style={{
                    height: `${30 + Math.sin(i * 0.8) ** 2 * 110}px`,
                    animationDelay: `${i * -0.18}s`,
                  }}
                />
              ))}
            </div>
            <div
              aria-hidden="true"
              className="absolute -left-24 top-24 h-96 w-96 rounded-full border border-[#cabcda]"
            />
            <div
              aria-hidden="true"
              className="absolute -left-16 top-32 h-80 w-80 rounded-full border border-[#cabcda]"
            />
            <Reveal className="relative mx-auto grid max-w-[1280px] items-center gap-14 lg:grid-cols-[.7fr_1fr]">
              <div>
                <p className="text-xs uppercase tracking-[.18em]">
                  04 / The human connection
                </p>
                <h2 className="mt-7 text-5xl font-medium leading-[1.05] tracking-[-.04em] md:text-6xl">
                  Good chemistry.
                  <br />
                  <span className="font-serif italic text-[#7952d8]">
                    Great possibilities.
                  </span>
                </h2>
                <p className="mt-6 max-w-72 text-sm leading-7 text-[#665d70]">
                  Behind every great project is a shared belief. These are ours.
                  Real client stories, coming soon.
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <div className="flex -space-x-2">
                    {["Q", "+", "You"].map((s, i) => (
                      <span
                        key={s}
                        className={`flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-[#eae3f2] text-xs ${i === 1 ? "bg-[#7952d8] text-white" : "bg-[#d4c3e8] text-[#543d6d]"}`}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs leading-5 text-[#665d70]">
                    Different perspectives.
                    <br />
                    Something better, together.
                  </span>
                </div>
              </div>
              <div className="relative mx-3 py-7">
                <div className="absolute inset-x-2 inset-y-7 rotate-[-5deg] rounded-[24px] border border-[#c3aedb] bg-[#d7c8e8]" />
                <div className="absolute inset-x-1 inset-y-7 rotate-3 rounded-[24px] border border-[#d2c2e3] bg-[#f0e8f8]" />
                <div className="relative rounded-[24px] bg-[#fcfaf6] p-7 shadow-xl shadow-[#5e3e83]/10 md:p-10">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-7xl leading-none text-[#7952d8]">
                      “
                    </span>
                    <span className="text-xs uppercase tracking-wider text-[#6a577b]">
                      Notes from the studio
                    </span>
                  </div>
                  <div
                    key={quote}
                    className="motion-safe:animate-[quote-in_500ms_ease-out_both]"
                  >
                    <blockquote className="mt-4 min-h-[180px] text-2xl leading-relaxed tracking-tight md:text-3xl">
                      {quotes[quote].quote}
                    </blockquote>
                    <div className="mt-7 border-t border-[#e0d7e8] pt-6">
                      <p className="text-sm font-medium">
                        {quotes[quote].name}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-[#665d70]">
                        {quotes[quote].role}
                      </p>
                    </div>
                  </div>
                  <div className="mt-7 flex items-center justify-between">
                    <div className="flex gap-1">
                      {quotes.map((_, i) => (
                        <button
                          key={i}
                          aria-label={`Show perspective ${i + 1}`}
                          aria-pressed={quote === i}
                          onClick={() => setQuote(i)}
                          className="flex h-11 w-11 items-center justify-center focus-visible:ring-2 focus-visible:ring-violet-600"
                        >
                          <span
                            className={`h-1.5 rounded-full transition-all duration-500 ${quote === i ? "w-8 bg-[#7952d8]" : "w-2 bg-[#ae9bc3]"}`}
                          />
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          setQuote((quote + quotes.length - 1) % quotes.length)
                        }
                        aria-label="Previous perspective"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#bfb1d0] transition-colors hover:bg-[#e6d8f4] focus-visible:ring-2 focus-visible:ring-violet-600"
                      >
                        <Arrow className="rotate-180" />
                      </button>
                      <button
                        onClick={() => setQuote((quote + 1) % quotes.length)}
                        aria-label="Next perspective"
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#7952d8] text-white transition-colors hover:bg-[#6039b9] focus-visible:ring-2 focus-visible:ring-violet-600"
                      >
                        <Arrow />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          <section
            id="contact"
            className="relative mx-auto max-w-[1440px] px-6 py-24 md:px-12 lg:px-20"
          >
            <div className="mb-12 flex flex-wrap gap-2">
              {[
                "A new beginning",
                "A better experience",
                "Something nobody’s seen",
              ].map((t, i) => (
                <span
                  key={t}
                  className="rounded-full border border-[#d9cce6] bg-[#eee7f5] px-4 py-2 text-xs text-[#6b5081] motion-safe:animate-[levitate_7s_ease-in-out_infinite]"
                  style={{ animationDelay: `${i * -2}s` }}
                >
                  {t} <span className="ml-2">↗</span>
                </span>
              ))}
            </div>
            <Reveal className="pointer-events-none absolute right-[-100px] top-16 hidden h-[450px] w-[450px] items-center justify-center lg:flex">
              <div className="absolute inset-0 rounded-full border border-[#ded3ed]" />
              <div className="absolute inset-10 rounded-full border border-[#ded3ed]" />
              <div className="absolute inset-20 rounded-full border border-dashed border-[#c8b5df] motion-safe:animate-[spin_60s_linear_infinite]" />
              <div className="absolute inset-0 motion-safe:animate-[spin_25s_linear_infinite]">
                <span className="absolute left-16 top-14 h-6 w-6 rounded-full bg-gradient-to-br from-[#b29add] to-[#7952d8] shadow-lg" />
              </div>
            </Reveal>
            <p className="mb-8 flex items-center gap-2 text-xs uppercase tracking-[.18em]">
              <span className="h-2 w-2 rounded-full bg-[#7952d8]" /> 05 / The
              next big thing starts here
            </p>
            <Reveal className="relative flex flex-wrap items-center justify-between gap-8">
              <h2 className="text-5xl font-medium leading-[1.1] tracking-[-.055em] md:text-7xl lg:text-8xl">
                Have a bold idea?
                <br />
                Let’s make it{" "}
                <span className="font-serif italic text-[#7952d8]">real.</span>
              </h2>
              <button
                onClick={() => setFormOpen(!formOpen)}
                aria-expanded={formOpen}
                aria-label="Start a project"
                className="group relative flex h-36 w-36 items-center justify-center rounded-full bg-[#7952d8] text-white transition-transform duration-500 hover:scale-110 focus-visible:ring-2 focus-visible:ring-violet-600 md:mr-6 md:h-44 md:w-44"
              >
                <span className="absolute -inset-3 rounded-full border border-dashed border-[#b19acb] motion-safe:animate-[spin_35s_linear_infinite]" />
                <span className="flex flex-col items-center gap-3 text-sm">
                  <Arrow
                    diagonal
                    className="h-9 w-9 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                  Let’s create
                </span>
              </button>
            </Reveal>
            <div className="mt-10 flex flex-wrap items-center gap-x-12 gap-y-3">
              <button
                onClick={() => setFormOpen(!formOpen)}
                className={`${linkClass} gap-5 border-b border-[#9e8ab8] text-sm`}
              >
                Tell us about your project <Arrow diagonal />
              </button>
              <a
                className={`${linkClass} text-sm text-[#6b6273]`}
                href="mailto:solutions@quinova.tech"
              >
                solutions@quinova.tech ↗
              </a>
            </div>
            {formOpen && (
              <form
                onSubmit={submit}
                className="mt-10 max-w-3xl rounded-xl border border-[#d9d0e5] bg-[#efeaf5] p-6"
              >
                <h3 className="mb-5 text-xl font-medium">
                  A little about your big idea.
                </h3>
                <div className="grid gap-5 sm:grid-cols-2">
                  {[
                    ["name", "Your name", "text"],
                    ["email", "Email address", "email"],
                  ].map(([name, label, type]) => (
                    <label key={name} className="text-sm">
                      {label}
                      <input
                        required
                        name={name}
                        type={type}
                        className="mt-2 min-h-11 w-full rounded border border-[#bfb3cf] bg-[#faf8fc] px-3 focus-visible:outline-violet-600"
                      />
                    </label>
                  ))}
                </div>
                <label className="mt-5 block text-sm">
                  What are you imagining?
                  <textarea
                    required
                    name="brief"
                    rows={3}
                    className="mt-2 w-full rounded border border-[#bfb3cf] bg-[#faf8fc] p-3 focus-visible:outline-violet-600"
                  />
                </label>
                <button
                  className="mt-4 min-h-11 rounded-full bg-[#7952d8] px-6 text-sm text-white focus-visible:ring-2 focus-visible:ring-violet-600"
                  type="submit"
                >
                  Save project brief ↗
                </button>
                <p className="mt-3 text-xs leading-5 text-[#655c70]">
                  Preview form: your brief is saved only in this browser, not
                  sent to a server.
                </p>
                {message && (
                  <p role="status" className="mt-4 text-sm leading-6">
                    {message}
                  </p>
                )}
              </form>
            )}
          </section>
        </main>
        <footer className="relative overflow-hidden bg-[#25202e] px-6 pb-20 pt-16 text-[#efecf4] md:px-12 lg:px-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-60 left-1/2 h-[550px] w-[850px] -translate-x-1/2 rounded-[50%] bg-[#7952d8]/25 blur-[100px] motion-safe:animate-[breathe_10s_ease-in-out_infinite]"
          />
          <div className="relative mx-auto max-w-[1280px]">
            <div className="grid gap-10 border-b border-[#51445f] pb-10 md:grid-cols-[1fr_1fr]">
              <div>
                <p className="text-xs uppercase tracking-[.2em] text-[#d1b8ec]">
                  End of the page. Start of something.
                </p>
                <h2 className="mt-5 text-3xl leading-tight tracking-tight md:text-4xl">
                  The next extraordinary thing
                  <br />
                  could start with{" "}
                  <a
                    href="mailto:solutions@quinova.tech"
                    className="group relative inline-block min-h-11 font-serif text-4xl italic text-[#d1b1ff] focus-visible:ring-2 focus-visible:ring-violet-300"
                  >
                    a hello.
                    <span className="absolute bottom-0 left-0 h-px w-full origin-left bg-[#b699dc] transition-transform duration-300 group-hover:scale-x-75" />
                  </a>
                </h2>
              </div>
              <div className="flex flex-wrap justify-between gap-8 md:pl-10">
                <nav
                  aria-label="Footer navigation"
                  className="grid grid-cols-2 gap-x-10 gap-y-1 text-sm"
                >
                  {[
                    ["The studio", "about"],
                    ["Our capabilities", "services"],
                    ["Selected work", "work"],
                    ["Say hello", "contact"],
                  ].map(([label, id]) => (
                    <a
                      href={`#${id}`}
                      key={id}
                      className={`${linkClass} group justify-between gap-3 text-slate-300 transition-colors hover:text-[#d1b8ec]`}
                    >
                      {label}
                      <span className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                        ↗
                      </span>
                    </a>
                  ))}
                </nav>
                <a
                  href="#contact"
                  aria-label="Start something extraordinary"
                  className="group flex h-24 w-24 items-center justify-center rounded-full border border-[#8d70aa] bg-[#3c2d4d] text-[#dac3f8] transition-all duration-500 hover:rotate-45 hover:bg-[#7952d8] focus-visible:ring-2 focus-visible:ring-violet-300"
                >
                  <Arrow diagonal className="h-9 w-9" />
                </a>
              </div>
            </div>
            <Reveal className="relative py-10">
              <span className="mb-3 block text-xs uppercase tracking-[.25em] text-[#cbb8dd]">
                Independent minds. Infinite possibility.
              </span>
              <a
                href="#"
                aria-label="Quinova back to top"
                className="group flex items-center justify-between text-[clamp(64px,17vw,245px)] font-medium leading-[.95] tracking-[-.075em] focus-visible:ring-2 focus-visible:ring-violet-300"
              >
                <span className="inline-flex">
                  {"quinova".split("").map((letter, i) => (
                    <span
                      key={i}
                      className="inline-block origin-bottom transition-all duration-500 hover:-translate-y-5 hover:rotate-[-8deg] hover:text-[#c8a5ff] motion-safe:animate-[letter-drift_7s_ease-in-out_infinite]"
                      style={{ animationDelay: `${i * -0.3}s` }}
                    >
                      {letter}
                    </span>
                  ))}
                </span>
                <span className="ml-2 inline-block text-[.7em] text-[#bca0ff] motion-safe:animate-[spin_35s_linear_infinite]">
                  ✳
                </span>
              </a>
              <div className="mt-8 h-px w-full bg-gradient-to-r from-[#80619d] via-[#c5a6ee] to-[#80619d]" />
            </Reveal>
            <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-slate-300">
              <span>
                © {new Date().getFullYear()} Quinova. All rights reserved.
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#c7a5fb] motion-safe:animate-pulse" />{" "}
                Made of curiosity, code & a little magic.
              </span>
              <a
                href="#"
                className="inline-flex min-h-11 items-center gap-3 focus-visible:ring-2 focus-visible:ring-violet-300"
              >
                Back to the possibilities ↑
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionContext.Provider>
  );
}
