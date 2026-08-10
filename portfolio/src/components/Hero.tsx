import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const ROLES = [
  "fullstack developer",
  "React & Next.js engineer",
  "FastAPI + PostgreSQL",
  "AI/ML tinkerer"
];

function useTypewriter(words: string[], speed = 55, pause = 1400) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout: number;

    if (!deleting && text.length < current.length) {
      timeout = window.setTimeout(
        () => setText(current.slice(0, text.length + 1)),
        speed
      );
    } else if (!deleting && text.length === current.length) {
      timeout = window.setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text.length > 0) {
      timeout = window.setTimeout(
        () => setText(current.slice(0, text.length - 1)),
        speed / 1.6
      );
    } else {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    }

    return () => window.clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, speed, pause]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(ROLES);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 px-6 overflow-hidden"
    >
      {/* ambient backdrop */}
      <div className="pointer-events-none absolute top-1/4 -left-24 w-72 h-72 rounded-full bg-amber/10 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-96 h-96 rounded-full bg-sage/10 blur-[120px]" />

      <div className="relative max-w-6xl mx-auto w-full grid md:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-sage-soft mb-7 animate-fadeUp opacity-0">
            <span className="w-1.5 h-1.5 rounded-full bg-sage-soft" />
            Open to opportunities
          </span>

          <h1 className="font-mono text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight text-ink animate-fadeUp [animation-delay:100ms] opacity-0">
            James Mbugua
          </h1>
          <p className="mt-4 text-xl sm:text-2xl text-sage-soft font-medium h-8 animate-fadeUp [animation-delay:200ms] opacity-0">
            {typed}
            <span className="inline-block w-[2px] h-6 bg-amber ml-1 align-middle animate-blink" />
          </p>
          <p className="mt-6 max-w-lg text-muted leading-relaxed animate-fadeUp [animation-delay:300ms] opacity-0">
            I design and ship smart web applications end to end — from
            PostgreSQL schemas and FastAPI services to polished React and
            Next.js interfaces, often with an AI/ML layer woven in. Currently
            studying at Dedan Kimathi University of Technology (DeKUT).
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4 animate-fadeUp [animation-delay:400ms] opacity-0">
            <a
              href="#projects"
              className="px-6 py-3 rounded-md bg-amber text-bg text-sm font-semibold hover:bg-amber-soft transition-colors"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-md border border-border text-ink text-sm font-medium hover:border-amber hover:text-amber transition-colors"
            >
              Get in touch
            </a>
          </div>
        </div>

        {/* profile card */}
        <div className="animate-fadeUp [animation-delay:250ms] opacity-0">
          <div className="rounded-2xl border border-border bg-surface p-8 shadow-2xl shadow-black/40">
            <img 
              src="/icons/profile.jpeg" 
              alt="James Mbugua" 
              className="w-20 h-20 rounded-full object-cover border-2 border-amber/30 bg-elevated mb-6 shadow-lg shadow-amber/5"
            />

            <h3 className="font-mono text-lg text-ink mb-1">James Mbugua</h3>
            <p className="text-sm text-muted mb-6">
              Fullstack Developer · DeKUT
            </p>

            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-border">
              <div>
                <p className="font-mono text-2xl text-amber">3+</p>
                <p className="text-xs text-muted mt-1">Shipped projects</p>
              </div>
              <div>
                <p className="font-mono text-2xl text-amber">2</p>
                <p className="text-xs text-muted mt-1">Core domains</p>
              </div>
            </div>

            <a
              href="https://github.com/jamesmbugua781"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-between text-sm text-ink border border-border rounded-md px-4 py-3 hover:border-amber hover:text-amber transition-colors"
            >
              See work on GitHub
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-muted hover:text-amber transition-colors"
      >
        <span className="text-[11px] font-medium tracking-widest">SCROLL</span>
        <ArrowDown size={16} className="animate-bounce" />
      </a>
    </section>
  );
}
