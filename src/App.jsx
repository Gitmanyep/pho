import React, { useEffect, useRef, useState } from "react";

/* ===================================================================
   分类数据 —— 改这里就行
=================================================================== */
const CATEGORIES = [
  { id: "portraits", en: "Portraits", cn: "人物肖像", count: 5,  desc: "The Quiet Faces" },
  { id: "events",    en: "Events",    cn: "活动",     count: 3,  desc: "Moments in Motion" },
  { id: "travel",    en: "Travel",    cn: "旅游",     count: 11, desc: "Notes from Elsewhere" },
  { id: "nature",    en: "Nature",    cn: "自然风光", count: 10, desc: "The Wide Silence" },
  { id: "city",      en: "Cityscape", cn: "城市风光", count: 4,  desc: "Concrete & Light" },
  { id: "culture",   en: "Culture",   cn: "人文",     count: 7,  desc: "People & Place" },
];

function getPhotos(cat) {
  return Array.from({ length: cat.count }, (_, i) => ({
    src: `/photos/${cat.id}/${i + 1}.jpg`,
    no: String(i + 1).padStart(2, "0"),
  }));
}
const coverOf = (cat) => `/photos/${cat.id}/cover.jpg`;

/* ---------- HOOKS ---------- */
function useReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setShown(true),
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, shown];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, shown] = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : "translateY(36px)",
        transition: `opacity 1.1s cubic-bezier(.2,.7,.2,1) ${delay}ms, transform 1.1s cubic-bezier(.2,.7,.2,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

const serif = { fontFamily: '"Cormorant Garamond", "Times New Roman", serif' };
const sans = { fontFamily: "Inter, -apple-system, system-ui, sans-serif" };

/* ===================================================================
   主组件
=================================================================== */
export default function App() {
  const [view, setView] = useState("home");

  useEffect(() => {
    if (document.getElementById("__fonts")) return;
    const l = document.createElement("link");
    l.id = "__fonts";
    l.rel = "stylesheet";
    l.href =
      "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@200;300;400;500;600&display=swap";
    document.head.appendChild(l);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [view]);

  const go = (v) => setView(v);
  const activeCat = CATEGORIES.find((c) => c.id === view);

  return (
    <div
      style={sans}
      className="bg-[#fafaf7] text-neutral-900 antialiased selection:bg-neutral-900 selection:text-white overflow-x-hidden"
    >
      {/* ============== NAV ============== */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-[#fafaf7]/70 border-b border-neutral-200/60">
        <div className="max-w-[1700px] mx-auto px-6 md:px-10 py-5 flex items-center justify-between">
          <button onClick={() => go("home")} className="tracking-[0.35em] text-[11px] uppercase font-medium">
            Yuheng · Zhao
          </button>
          <nav className="hidden md:flex gap-8 text-[11px] tracking-[0.24em] uppercase font-medium text-neutral-600">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => go(c.id)}
                className={`relative hover:text-black transition-colors duration-500 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:bg-black after:transition-all after:duration-500 hover:after:w-full ${
                  view === c.id ? "text-black after:w-full" : "after:w-0"
                }`}
              >
                {c.en}
              </button>
            ))}
          </nav>
          <div className="hidden md:block text-[11px] tracking-[0.28em] uppercase font-medium text-neutral-600">
            Vol. MMXXVI
          </div>
        </div>
      </header>

      {view === "home" ? <Home go={go} /> : <CategoryPage cat={activeCat} go={go} />}
    </div>
  );
}

/* ===================================================================
   主页
=================================================================== */
function Home({ go }) {
  return (
    <>
      {/* ============== HERO（原样未动）============== */}
      <section className="relative h-screen w-full overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=2600&q=90"
          alt=""
          className="absolute inset-0 w-full h-full object-cover scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/40" />
        <div className="hidden md:block absolute left-6 top-1/2 -translate-y-1/2 -rotate-90 origin-left tracking-[0.45em] text-[10px] uppercase text-white/80">
          A photographer's notebook — Est. 2014
        </div>
        <div className="hidden md:block absolute right-6 top-1/2 -translate-y-1/2 rotate-90 origin-right tracking-[0.45em] text-[10px] uppercase text-white/80">
          № 001 / Chapter I
        </div>
        <div className="relative h-full flex flex-col items-center justify-center text-white px-6">
          <div className="text-[10px] md:text-[11px] tracking-[0.5em] uppercase mb-8 opacity-90">— Portfolio —</div>
          <h1 style={serif} className="text-[clamp(4.2rem,17vw,17rem)] leading-[0.85] font-light tracking-tight text-center">
            Yuheng <span className="italic font-extralight">Zhao</span>
          </h1>
          <div className="mt-20 text-[10px] md:text-[11px] tracking-[0.5em] uppercase opacity-90">
            Portrait <span className="opacity-50 mx-2">·</span> Landscape <span className="opacity-50 mx-2">·</span> Travel
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-white">
          <div className="text-[10px] tracking-[0.4em] uppercase opacity-80">Scroll</div>
          <div className="w-px h-16 bg-white/30 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-white animate-[heroLine_2.4s_cubic-bezier(.6,.05,.4,.95)_infinite]" />
          </div>
        </div>
        <style>{`@keyframes heroLine { 0% { transform: translateY(-100%) } 100% { transform: translateY(200%) } }`}</style>
      </section>

      {/* ============== 引言（原样未动）============== */}
      <section className="max-w-[1500px] mx-auto px-6 md:px-10 py-28 md:py-44 grid grid-cols-12 gap-8">
        <div className="col-span-12 md:col-span-3">
          <div className="text-[10px] tracking-[0.4em] uppercase text-neutral-500">Chapter One</div>
          <div className="text-[10px] tracking-[0.4em] uppercase text-neutral-500 mt-2">2014 — 2026</div>
          <div className="mt-10 w-12 h-px bg-neutral-400" />
        </div>
        <div className="col-span-12 md:col-span-8 md:col-start-4">
          <Reveal>
            <p style={serif} className="text-[clamp(1.6rem,3.4vw,3rem)] leading-[1.22] font-light tracking-tight">
              "Photography, to me, is not the pursuit of a moment — it is the patience of <span className="italic">staying</span> long enough for the moment to recognize you."
            </p>
            <div className="mt-10 text-[10px] tracking-[0.4em] uppercase text-neutral-500">— J. D.</div>
          </Reveal>
        </div>
      </section>

      {/* ============== 分类封面网格（这里是新的展示部分）============== */}
      <section className="px-6 md:px-10 pb-20 md:pb-32">
        <div className="max-w-[1700px] mx-auto">
          <Reveal>
            <div className="grid grid-cols-12 items-end border-b border-neutral-300 pb-6 md:pb-10 gap-4 mb-20">
              <div className="col-span-2 text-[10px] tracking-[0.4em] uppercase text-neutral-500">Index</div>
              <div className="col-span-10 md:col-span-7">
                <h2 style={serif} className="text-[clamp(2.5rem,7vw,7rem)] leading-[0.9] font-light tracking-tight">
                  The Series
                </h2>
              </div>
              <div className="col-span-12 md:col-span-3 text-left md:text-right text-[10px] tracking-[0.4em] uppercase text-neutral-500">
                Six Chapters
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-12 gap-x-8 md:gap-x-12 gap-y-20">
            {CATEGORIES.map((cat, i) => {
              const layouts = [
                "col-span-12 md:col-span-7 md:col-start-1",
                "col-span-12 md:col-span-4 md:col-start-9 md:mt-32",
                "col-span-12 md:col-span-5 md:col-start-1",
                "col-span-12 md:col-span-6 md:col-start-7",
                "col-span-12 md:col-span-6 md:col-start-1",
                "col-span-12 md:col-span-5 md:col-start-8 md:mt-12",
              ];
              return (
                <Reveal key={cat.id} delay={(i % 2) * 120} className={layouts[i % layouts.length]}>
                  <button onClick={() => go(cat.id)} className="group block w-full text-left">
                    <div className="relative overflow-hidden aspect-[4/5] bg-neutral-100">
                      <img
                        src={coverOf(cat)}
                        alt={cat.en}
                        loading="lazy"
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1500ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.05]"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-700" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-white text-[10px] tracking-[0.5em] uppercase opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-700 border border-white/60 px-6 py-3">
                          View Series →
                        </div>
                      </div>
                      <div className="absolute left-5 top-5 text-white text-[10px] tracking-[0.4em] uppercase opacity-90">
                        № {String(i + 1).padStart(2, "0")}
                      </div>
                    </div>
                    <div className="mt-5 flex items-baseline justify-between gap-6">
                      <div>
                        <div style={serif} className="text-3xl md:text-5xl font-light tracking-tight">
                          {cat.en}
                        </div>
                        <div className="text-[10px] tracking-[0.35em] uppercase text-neutral-500 mt-2">
                          {cat.cn} · {cat.desc}
                        </div>
                      </div>
                      <div className="text-[10px] tracking-[0.35em] uppercase text-neutral-400 shrink-0">
                        {cat.count} Works
                      </div>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============== ABOUT（原样未动）============== */}
      <section id="about" className="px-6 md:px-10 py-24 md:py-44 bg-neutral-950 text-neutral-50">
        <div className="max-w-[1500px] mx-auto grid grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-5">
            <Reveal>
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src="/image/my-portrait.jpg"
                  alt="Yuheng Zhao"
                  className="w-full h-full object-cover grayscale contrast-110"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <div className="text-[10px] tracking-[0.4em] uppercase text-neutral-500">
                  Self-portrait — Marrakesh, 2024
                </div>
                <div className="text-[10px] tracking-[0.4em] uppercase text-neutral-500">
                  35mm · Tri-X
                </div>
              </div>
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-6 md:col-start-7 flex flex-col justify-center">
            <Reveal>
              <div className="text-[10px] tracking-[0.4em] uppercase text-neutral-500 mb-10">— About —</div>
              <h2 style={serif} className="text-[clamp(2.2rem,5vw,4.6rem)] leading-[1.05] font-light tracking-tight">
                I make pictures of things <span className="italic">that almost go unnoticed</span>.
              </h2>
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 text-[13px] leading-[1.85] text-neutral-300 font-light">
                <p>
                  Yuheng Zhao (b. 2005) is a China-based photographer working across portraiture, landscape, and long-form travel essays. His work has appeared in <em>Sustech</em>, <em>HongKong</em>, and <em>The Qu Jiang Times Magazine</em>.
                </p>
                <p>
                  He approaches each project as an act of listening — to a face, a coastline, a city at six in the morning. The camera is only there to make the listening permanent.
                </p>
              </div>
              <div className="mt-16 grid grid-cols-3 gap-6 md:gap-10 border-t border-neutral-800 pt-10">
                <Stat n="120+" label="Editorial features" />
                <Stat n="34"   label="Countries documented" />
                <Stat n="12"   label="Years in practice" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

/* ===================================================================
   分类详情页（瀑布流图集，不裁切）
=================================================================== */
function CategoryPage({ cat, go }) {
  if (!cat) return null;
  const photos = getPhotos(cat);
  const idx = CATEGORIES.findIndex((c) => c.id === cat.id);

  return (
    <>
      <section className="px-6 md:px-10 pt-32 md:pt-40 pb-12">
        <div className="max-w-[1700px] mx-auto">
          <button
            onClick={() => go("home")}
            className="text-[10px] tracking-[0.4em] uppercase text-neutral-500 hover:text-black transition-colors duration-500 mb-12"
          >
            ← Back to Index
          </button>
          <Reveal>
            <div className="grid grid-cols-12 items-end border-b border-neutral-300 pb-6 md:pb-10 gap-4">
              <div className="col-span-2 text-[10px] tracking-[0.4em] uppercase text-neutral-500">
                № {String(idx + 1).padStart(2, "0")}
              </div>
              <div className="col-span-10 md:col-span-7">
                <h2 style={serif} className="text-[clamp(3rem,9vw,9rem)] leading-[0.9] font-light tracking-tight">
                  {cat.en}
                </h2>
              </div>
              <div className="col-span-12 md:col-span-3 text-left md:text-right text-[10px] tracking-[0.4em] uppercase text-neutral-500">
                {cat.cn} · {cat.count} Works
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-6 md:px-10 pb-24 md:pb-32">
        <div className="max-w-[1700px] mx-auto">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 md:gap-8">
            {photos.map((p, i) => (
              <Reveal key={p.src} delay={(i % 3) * 80} className="break-inside-avoid mb-6 md:mb-8">
                <figure className="group relative overflow-hidden bg-neutral-100">
                  <img
                    src={p.src}
                    alt={`${cat.en} ${p.no}`}
                    loading="lazy"
                    className="w-full h-auto object-cover transition-transform duration-[1500ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-700" />
                  <figcaption className="absolute left-4 bottom-4 text-white text-[10px] tracking-[0.4em] uppercase opacity-0 group-hover:opacity-90 transition-opacity duration-700">
                    {cat.cn} № {p.no}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-28 md:mt-40 border-t border-neutral-300 pt-12">
            <button
              onClick={() => go(CATEGORIES[(idx + 1) % CATEGORIES.length].id)}
              className="group flex items-baseline justify-between w-full text-left"
            >
              <div>
                <div className="text-[10px] tracking-[0.4em] uppercase text-neutral-500 mb-3">Next Series</div>
                <div style={serif} className="text-[clamp(2.5rem,7vw,6rem)] leading-[0.9] font-light tracking-tight group-hover:italic transition-all duration-500">
                  {CATEGORIES[(idx + 1) % CATEGORIES.length].en}
                </div>
              </div>
              <div className="text-[10px] tracking-[0.4em] uppercase text-neutral-500 group-hover:text-black transition-colors duration-500 shrink-0">→</div>
            </button>
          </Reveal>
        </div>
      </section>

      <Footer />
    </>
  );
}

/* ===================================================================
   ABOUT 用的小组件
=================================================================== */
function Stat({ n, label }) {
  return (
    <div>
      <div style={serif} className="text-4xl md:text-6xl font-light leading-none">{n}</div>
      <div className="text-[10px] tracking-[0.35em] uppercase text-neutral-500 mt-3 leading-tight">{label}</div>
    </div>
  );
}

/* ===================================================================
   FOOTER（原样未动）
=================================================================== */
function Footer() {
  return (
    <footer id="contact" className="px-6 md:px-10 py-24 md:py-32 bg-[#fafaf7]">
      <div className="max-w-[1500px] mx-auto">
        <Reveal>
          <div className="text-[10px] tracking-[0.4em] uppercase text-neutral-500">— Get in touch —</div>
          <h3 style={serif} className="mt-8 text-[clamp(2.6rem,9vw,9rem)] leading-[0.95] font-light tracking-tight">
            Let's make
            <br />
            <span className="italic font-extralight">something quiet.</span>
          </h3>
          <div className="mt-20 grid grid-cols-12 gap-8 border-t border-neutral-300 pt-12">
            <FooterCol label="Email">
              <a href="mailto:2176495310@qq.com" className="block text-lg font-light hover:italic transition-all duration-500">
                2176495310@qq.com
              </a>
            </FooterCol>
            <FooterCol label="Studio">
              <div className="text-lg font-light leading-relaxed">Auguststraße 26<br />10117 Berlin, DE</div>
            </FooterCol>
            <FooterCol label="Representation">
              <div className="text-lg font-light leading-relaxed">Webber Gallery<br />London / NYC</div>
            </FooterCol>
            <FooterCol label="Elsewhere">
              <div className="space-y-1 text-lg font-light">
                {["Instagram", "Behance", "Are.na"].map((s) => (
                  <a key={s} href="#" className="block hover:italic transition-all duration-500">{s} ↗</a>
                ))}
              </div>
            </FooterCol>
          </div>
          <div style={serif} className="mt-28 md:mt-40 text-[clamp(4rem,16vw,16rem)] leading-[0.85] font-light tracking-tight text-neutral-900">
            Yuheng <span className="italic font-extralight">Zhao</span>
          </div>
          <div className="mt-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-[10px] tracking-[0.35em] uppercase text-neutral-500 border-t border-neutral-300 pt-8">
            <div>© MMXXVI — Yuheng Zhao Studio</div>
            <div>All photographs made on film & light.</div>
            <div>Berlin · 52.5° N</div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}

function FooterCol({ label, children }) {
  return (
    <div className="col-span-6 md:col-span-3">
      <div className="text-[10px] tracking-[0.35em] uppercase text-neutral-500 mb-4">{label}</div>
      {children}
    </div>
  );
}