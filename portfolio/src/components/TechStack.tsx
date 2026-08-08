import { useScrollReveal } from "../hooks/useScrollReveal";

const GROUPS = [
  {
    label: "Backend",
    items: ["Python", "FastAPI", "PostgreSQL"]
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"]
  },
  {
    label: "AI / ML",
    items: ["Machine Learning", "AI Integrations", "LLM APIs"]
  }
];

export default function TechStack() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section id="stack" ref={ref} className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="reveal text-sm font-semibold text-amber uppercase tracking-wider mb-3">
          Skills
        </p>
        <h2 className="reveal font-mono text-3xl sm:text-4xl font-semibold text-ink mb-14">
          Tech stack
        </h2>

        <div className="grid sm:grid-cols-3 gap-8">
          {GROUPS.map((group) => (
            <div key={group.label} className="reveal">
              <h3 className="font-mono text-sm text-sage-soft mb-4 uppercase tracking-wider">
                {group.label}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 font-mono text-[13.5px] text-ink border border-border rounded-md px-4 py-2.5 bg-surface hover:border-amber/50 hover:translate-x-1 transition-all duration-200"
                  >
                    <span className="text-amber">›</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
