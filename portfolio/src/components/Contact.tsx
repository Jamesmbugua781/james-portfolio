import { useScrollReveal } from "../hooks/useScrollReveal";
import { Mail, Github, MessageCircle } from "lucide-react";

export default function Contact() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section id="contact" ref={ref} className="py-28 px-6 bg-surface/40">
      <div className="max-w-3xl mx-auto text-center">
        <p className="reveal text-sm font-semibold text-amber uppercase tracking-wider mb-3">
          Contact
        </p>
        <h2 className="reveal font-mono text-3xl sm:text-4xl font-semibold text-ink mb-5">
          Let's build something
        </h2>
        <p className="reveal text-muted leading-relaxed max-w-xl mx-auto mb-12">
          Have a project in mind, or just want to talk about web apps and
          AI? My inbox and DMs are open.
        </p>

        <div className="reveal grid sm:grid-cols-3 gap-5">
          <a
            href="mailto:jmbugua781@gmail.com"
            className="flex flex-col items-center gap-3 rounded-lg border border-border bg-bg p-6 hover:border-amber/60 hover:-translate-y-1 transition-all duration-300"
          >
            <Mail size={20} className="text-amber" />
            <span className="font-mono text-xs text-ink break-all">
              jmbugua781@gmail.com
            </span>
          </a>

          <a
            href="https://github.com/jamesmbugua781"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 rounded-lg border border-border bg-bg p-6 hover:border-amber/60 hover:-translate-y-1 transition-all duration-300"
          >
            <Github size={20} className="text-sage-soft" />
            <span className="font-mono text-xs text-ink">
              jamesmbugua781
            </span>
          </a>

          <a
            href="https://wa.me/254115463607"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 rounded-lg border border-border bg-bg p-6 hover:border-amber/60 hover:-translate-y-1 transition-all duration-300"
          >
            <MessageCircle size={20} className="text-[#5FBF7A]" />
            <span className="font-mono text-xs text-ink">
              +254 115 463 607
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
