import { useScrollReveal } from "../hooks/useScrollReveal";
import { GraduationCap, Sparkles, Code2 } from "lucide-react";

const FACTS = [
  {
    icon: Code2,
    title: "Fullstack engineering",
    body: "Comfortable across the stack — PostgreSQL data models, FastAPI services, and React/Next.js interfaces built with TypeScript and Tailwind."
  },
  {
    icon: Sparkles,
    title: "AI/ML in production",
    body: "I enjoy wiring machine learning and language models into real applications, not just notebooks — chat interfaces, recommendation logic, and smart features."
  },
  {
    icon: GraduationCap,
    title: "DeKUT student",
    body: "Currently studying at Dedan Kimathi University of Technology, building projects alongside coursework to keep learning hands-on."
  }
];

export default function About() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section id="about" ref={ref} className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="reveal text-sm font-semibold text-amber uppercase tracking-wider mb-3">
          About
        </p>
        <h2 className="reveal font-mono text-3xl sm:text-4xl font-semibold text-ink mb-14">
          Get to know me
        </h2>

        <div className="grid md:grid-cols-[280px_1fr] gap-12 items-start">
          {/* designed profile image */}
          <div className="reveal relative mx-auto md:mx-0 max-w-[280px] w-full group">
            {/* Ambient glow behind image */}
            <div className="absolute -inset-1 bg-gradient-to-tr from-amber/30 to-sage/30 rounded-2xl blur-xl opacity-40 group-hover:opacity-70 transition duration-700"></div>
            
            <div className="relative rounded-2xl overflow-hidden border border-border bg-surface shadow-2xl">
              <img 
                src="/icons/about.jpeg" 
                alt="James Mbugua" 
                className="w-full aspect-[4/5] object-cover hover:scale-105 hover:rotate-1 transition-all duration-700 ease-out grayscale-[20%] hover:grayscale-0"
              />
              {/* Inner inset ring for depth */}
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl pointer-events-none"></div>
            </div>
            
            {/* Decorative corner elements */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-amber/10 rounded-full blur-2xl -z-10 transition-transform duration-700 group-hover:scale-150"></div>
            <div className="absolute -top-4 -left-4 w-32 h-32 bg-sage/10 rounded-full blur-2xl -z-10 transition-transform duration-700 group-hover:scale-150"></div>
          </div>

          <div>
            <p className="reveal text-muted leading-relaxed text-[15px] sm:text-base">
              I'm James Mbugua, a fullstack developer who builds smart web
              applications end to end. On the backend I reach for{" "}
              <span className="text-ink">Python and FastAPI</span>, backed by{" "}
              <span className="text-ink">PostgreSQL</span> for data that
              needs to be modeled properly. On the frontend I build with{" "}
              <span className="text-ink">React and Next.js</span>, written in{" "}
              <span className="text-ink">TypeScript and JavaScript</span> and
              styled with <span className="text-ink">Tailwind CSS</span>.
            </p>
            <p className="reveal text-muted leading-relaxed text-[15px] sm:text-base mt-4">
              Alongside conventional web development, I spend time in{" "}
              <span className="text-ink">AI and machine learning</span> —
              exploring how to make applications genuinely smarter rather
              than just functional, whether that's a chatbot, a
              recommendation feature, or an automation layer under the hood.
              I'm currently a student at{" "}
              <span className="text-ink">
                Dedan Kimathi University of Technology (DeKUT)
              </span>
              , and I treat every project as a chance to sharpen both my
              engineering fundamentals and my product instincts.
            </p>

            <div className="reveal grid sm:grid-cols-3 gap-5 mt-10">
              {FACTS.map(({ icon: Icon, title, body }) => (
                <div
                  key={title}
                  className="rounded-lg border border-border bg-surface p-5 hover:border-amber/50 transition-colors"
                >
                  <Icon size={18} className="text-amber mb-3" />
                  <h3 className="font-mono text-sm text-ink mb-2">{title}</h3>
                  <p className="text-muted text-[13px] leading-relaxed">
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
