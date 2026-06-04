import React, { useEffect, useRef, useState } from "react";

/* ---------- HOOKS ---------- */
function useReveal(threshold = 0.15) {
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
        transition: `opacity 1.2s cubic-bezier(.2,.7,.2,1) ${delay}ms, transform 1.2s cubic-bezier(.2,.7,.2,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ---------- LOADING ---------- */
function Loading() {
  return (
    <div className="fixed inset-0 bg-[#fafaf7] flex items-center justify-center z-[100]">
      <div className="w-2 h-2 rounded-full bg-neutral-900 animate-[breath_1.8s_ease-in-out_infinite]" />
      <style>{`
        @keyframes breath {
          0%, 100% { opacity: 0.2; transform: scale(0.85); }
          50%      { opacity: 1;   transform: scale(1.15); }
        }
      `}</style>
    </div>
  );
}

/* ---------- APP ---------- */
export default function App() {
  const [portraits, setPortraits] = useState([]);
  const [landscapes, setLandscapes] = useState([]);
  const [travel, setTravel] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (document.getElementById("__fonts")) return;
    const l = document.createElement("link");
    l.id = "__fonts";
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@200;300;400;500;600&display=swap";
    document.head.appendChild(l);
  }, []);

  useEffect(() => {
    let alive = true;
    fetch("http://localhost:8000/api/photos")
      .then((r) => {
        if (!r.ok) throw new Error("Network error");
        return r.json();
      })
      .then((data) => {
        if (!alive) return;
        const g = data.grouped || {};
        const map = (arr = []) =>
          arr.map((p) => ({
            src: p.url,
            title: p.title,
            meta: p.location,
            gear: p.camera_gear,
          }));
        setPortraits(map(g.portrait));
        setLandscapes(map(g.landscape));
        setTravel(map(g.travel));
        setLoading(false);
      })
      .catch((e) => {
        if (!alive) return;
        setError(e.message);
        setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  const serif = { fontFamily: '"Cormorant Garamond", "Times New Roman", serif' };
  const sans = { fontFamily: 'Inter, -apple-system, system-ui, sans-serif' };

  if (loading) return <Loading />;

  if (error) {
    return (
      <div
        style={sans}
        className="min-h-screen bg-[#fafaf7] flex items-center justify-center text-neutral-700 text-[11px] tracking-[0.35em] uppercase"
      >
        Unable to load · {error}
      </div>
    );
  }

  return (
    <div
      style={sans}
      className="bg-[#fafaf7] text-neutral-900 antialiased selection:bg-neutral-900 selection:text-white overflow-x-hidden"
    >
      {/* ============== NAV ============== */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-[#fafaf7]/70 border-b border-neutral-200/60">
        <div className="max-w-[1700px] mx-auto px-6 md:px-10 py-5 flex items-center justify-between">
          <a href="#" className="tracking-[0.35em] text-[11px] uppercase font-medium">Yuheng · Zhao</a>
          <nav className="hidden md:flex gap-10 text-[11px] tracking-[0.28em] uppercase font-medium text-neutral-600">
            {["Portrait", "Landscape", "Travel", "About", "Contact"].map((x) => (
              <a
                key={x}
                href={`#${x.toLowerCase()}`}
                className="relative hover:text-black transition-colors duration-500 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-black after:transition-all after:duration-500 hover:after:w-full"
              >
                {x}
              </a>
            ))}
          </nav>
          <div className="hidden md:block text-[11px] tracking-[0.28em] uppercase font-medium text-neutral-600">
            Vol. MMXXVI
          </div>
        </div>
      </header>

      {/* ============== HERO ============== */}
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
          <h1
            style={serif}
            className="text-[clamp(4.2rem,17vw,17rem)] leading-[0.85] font-light tracking-tight text-center"
          >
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

        <style>{`
          @keyframes heroLine { 0% { transform: translateY(-100%) } 100% { transform: translateY(200%) } }
        `}</style>
      </section>

      {/* ============== EDITORIAL QUOTE ============== */}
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

      {/* ============== 01 PORTRAIT ============== */}
      <section id="portrait" className="px-6 md:px-10 py-20 md:py-32">
        <div className="max-w-[1700px] mx-auto">
          <SectionHeading number="01" title="Portrait" subtitle="The Quiet Faces — 2023 / 2024" serif={serif} />

          <div className="mt-20 grid grid-cols-12 gap-x-10 md:gap-x-12 gap-y-24">
            {portraits.map((img, i) => {
              const layouts = [
                "col-span-12 md:col-span-5 md:col-start-1",
                "col-span-12 md:col-span-4 md:col-start-9 md:mt-40",
                "col-span-12 md:col-span-6 md:col-start-1",
                "col-span-12 md:col-span-4 md:col-start-9 md:mt-24",
                "col-span-12 md:col-span-5 md:col-start-1",
                "col-span-12 md:col-span-4 md:col-start-9 md:mt-40",
              ];
              return (
                <Reveal key={i} delay={(i % 2) * 120}>
                  <figure className={`${layouts[i % layouts.length]} group`}>
                    <div className="relative overflow-hidden aspect-[3/4] bg-neutral-100">
                      <img
                        src={img.src}
                        alt={img.title}
                        loading="lazy"
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1500ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-700" />
                      <div className="absolute left-4 top-4 text-white text-[10px] tracking-[0.4em] uppercase opacity-0 group-hover:opacity-90 transition-opacity duration-700">
                        Read more
                      </div>
                    </div>
                    <figcaption className="mt-5 flex items-baseline justify-between gap-6">
                      <div>
                        <div style={serif} className="text-2xl md:text-3xl font-light tracking-tight">{img.title}</div>
                        <div className="text-[10px] tracking-[0.35em] uppercase text-neutral-500 mt-2">{img.meta}</div>
                        {img.gear && (
                          <div className="text-[10px] tracking-[0.35em] uppercase text-neutral-400 mt-1">{img.gear}</div>
                        )}
                      </div>
                      <div className="text-[10px] tracking-[0.35em] uppercase text-neutral-400 shrink-0">
                        № {String(i + 1).padStart(2, "0")}
                      </div>
                    </figcaption>
                  </figure>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============== 02 LANDSCAPE ============== */}
      <section id="landscape" className="px-6 md:px-10 py-20 md:py-32 bg-[#f3f2ec]">
        <div className="max-w-[1800px] mx-auto">
          <SectionHeading number="02" title="Landscape" subtitle="The Wide Silence — Patagonia to the Alps" serif={serif} />

          <div className="mt-20 space-y-28 md:space-y-40">
            {landscapes.map((img, i) => (
              <Reveal key={i}>
                <figure className={`group ${i % 2 === 0 ? "md:pr-24" : "md:pl-32"}`}>
                  <div className="relative overflow-hidden aspect-[16/9] bg-neutral-200">
                    <img
                      src={img.src}
                      alt={img.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-all duration-[1600ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    <div className="absolute bottom-6 right-6 text-white text-[10px] tracking-[0.4em] uppercase opacity-0 group-hover:opacity-90 transition-opacity duration-700">
                      View series →
                    </div>
                  </div>
                  <figcaption className="mt-8 grid grid-cols-12 items-baseline gap-4">
                    <div className="col-span-2 md:col-span-1 text-[10px] tracking-[0.4em] uppercase text-neutral-500">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div className="col-span-10 md:col-span-7">
                      <div style={serif} className="text-3xl md:text-5xl font-light tracking-tight">{img.title}</div>
                      {img.gear && (
                        <div className="text-[10px] tracking-[0.4em] uppercase text-neutral-400 mt-3">{img.gear}</div>
                      )}
                    </div>
                    <div className="col-span-12 md:col-span-4 text-left md:text-right text-[10px] tracking-[0.4em] uppercase text-neutral-500">
                      {img.meta}
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============== 03 TRAVEL ============== */}
      <section id="travel" className="px-6 md:px-10 py-20 md:py-32">
        <div className="max-w-[1700px] mx-auto">
          <SectionHeading number="03" title="Travel" subtitle="Notes from Elsewhere — A field diary in light" serif={serif} />

          {travel.length >= 6 && (
            <div
              className="mt-20 grid grid-cols-12 gap-4 md:gap-6"
              style={{ gridAutoRows: "6.5vw" }}
            >
              <TravelTile img={travel[0]} className="col-span-12 md:col-span-7 row-span-12 md:row-span-10" serif={serif} />
              <TravelTile img={travel[1]} className="col-span-6  md:col-span-5 row-span-8  md:mt-24" serif={serif} />
              <TravelTile img={travel[2]} className="col-span-6  md:col-span-3 row-span-8" serif={serif} />
              <TravelTile img={travel[3]} className="col-span-12 md:col-span-4 row-span-10" serif={serif} />
              <TravelTile img={travel[4]} className="col-span-6  md:col-span-5 row-span-9" serif={serif} />
              <TravelTile img={travel[5]} className="col-span-6  md:col-span-5 row-span-7" serif={serif} />
            </div>
          )}
        </div>
      </section>

      {/* ============== ABOUT ============== */}
      <section id="about" className="px-6 md:px-10 py-24 md:py-44 bg-neutral-950 text-neutral-50">
        <div className="max-w-[1500px] mx-auto grid grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-5">
            <Reveal>
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=1400&q=90"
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
                  Yuheng Zhao (b. 2005) is a Xian-based photographer working across portraiture, landscape, and long-form travel essays. His work has appeared in <em>Sustech</em>, <em>ongKong</em>, and <em>The Qu Jiang Times Magazine</em>.
                </p>
                <p>
                  He approaches each project as an act of listening — to a face, a coastline, a city at six in the morning. The camera is only there to make the listening permanent.
                </p>
              </div>

              <div className="mt-16 grid grid-cols-3 gap-6 md:gap-10 border-t border-neutral-800 pt-10">
                <Stat n="120+" label="Editorial features" serif={serif} />
                <Stat n="34"   label="Countries documented" serif={serif} />
                <Stat n="12"   label="Years in practice" serif={serif} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============== CONTACT / FOOTER ============== */}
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
                <div className="text-lg font-light leading-relaxed">
                  Auguststraße 26<br />10117 Berlin, DE
                </div>
              </FooterCol>
              <FooterCol label="Representation">
                <div className="text-lg font-light leading-relaxed">
                  Webber Gallery<br />London / NYC
                </div>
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
    </div>
  );
}

/* ---------- SUBCOMPONENTS ---------- */
function SectionHeading({ number, title, subtitle, serif }) {
  return (
    <Reveal>
      <div className="grid grid-cols-12 items-end border-b border-neutral-300 pb-6 md:pb-10 gap-4">
        <div className="col-span-2 md:col-span-2 text-[10px] tracking-[0.4em] uppercase text-neutral-500">
          № {number}
        </div>
        <div className="col-span-10 md:col-span-7">
          <h2 style={serif} className="text-[clamp(3rem,9vw,9rem)] leading-[0.9] font-light tracking-tight">
            {title}
          </h2>
        </div>
        <div className="col-span-12 md:col-span-3 text-left md:text-right text-[10px] tracking-[0.4em] uppercase text-neutral-500">
          {subtitle}
        </div>
      </div>
    </Reveal>
  );
}

function TravelTile({ img, className, serif }) {
  return (
    <figure className={`group relative overflow-hidden bg-neutral-100 ${className}`}>
      <img
        src={img.src}
        alt={img.title}
        loading="lazy"
        className="w-full h-full object-cover transition-all duration-[1500ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/45 transition-colors duration-700" />
      <figcaption className="absolute inset-0 flex flex-col justify-end p-5 md:p-8 text-white translate-y-3 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700">
        <div style={serif} className="text-3xl md:text-5xl font-light tracking-tight leading-none">{img.title}</div>
        <div className="text-[10px] tracking-[0.4em] uppercase mt-3 opacity-80">{img.meta}</div>
        {img.gear && (
          <div className="text-[10px] tracking-[0.4em] uppercase mt-1 opacity-60">{img.gear}</div>
        )}
      </figcaption>
    </figure>
  );
}

function Stat({ n, label, serif }) {
  return (
    <div>
      <div style={serif} className="text-4xl md:text-6xl font-light leading-none">{n}</div>
      <div className="text-[10px] tracking-[0.35em] uppercase text-neutral-500 mt-3 leading-tight">{label}</div>
    </div>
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