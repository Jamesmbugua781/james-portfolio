import { useScrollReveal } from "../hooks/useScrollReveal";
import { Github, ExternalLink, Film, ShoppingBag, Bot } from "lucide-react";

const PROJECTS = [
  {
    icon: Film,
    title: "Movie Explorer",
    description:
      "A React app for discovering and searching movies — browse by title, genre, and rating, with clean detail views pulled from a movie data API.",
    tags: ["React", "TypeScript", "REST API"],
    repo: "https://github.com/jamesmbugua781/movie-explorer"
  },
  {
    icon: ShoppingBag,
    title: "E-Commerce Web App",
    description:
      "A full-stack storefront with a FastAPI backend, PostgreSQL database, and a React/Next.js frontend — product catalog, cart, and checkout flow.",
    tags: ["FastAPI", "PostgreSQL", "Next.js", "Tailwind"],
    repo: "https://github.com/jamesmbugua781/e-commerce-app"
  },
  {
    icon: Bot,
    title: "AI Chatbot",
    description:
      "A conversational chatbot with a Python/FastAPI backend integrating an AI/ML model to hold context-aware, natural conversations.",
    tags: ["Python", "FastAPI", "AI/ML"],
    repo: "https://github.com/jamesmbugua781/ai-chatbot"
  }
];

export default function Projects() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section id="projects" ref={ref} className="py-28 px-6 bg-surface/40">
      <div className="max-w-6xl mx-auto">
        <p className="reveal text-sm font-semibold text-amber uppercase tracking-wider mb-3">
          Work
        </p>
        <h2 className="reveal font-mono text-3xl sm:text-4xl font-semibold text-ink mb-14">
          Selected projects
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {PROJECTS.map(({ icon: Icon, title, description, tags, repo }) => (
            <a
              key={title}
              href={repo}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal group rounded-lg border border-border bg-bg p-6 flex flex-col hover:border-amber/60 hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-10 h-10 rounded-md bg-elevated flex items-center justify-center">
                  <Icon size={18} className="text-sage-soft" />
                </div>
                <ExternalLink
                  size={16}
                  className="text-muted group-hover:text-amber transition-colors"
                />
              </div>

              <h3 className="font-mono text-lg text-ink mb-2">{title}</h3>
              <p className="text-muted text-[13.5px] leading-relaxed flex-1">
                {description}
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[11px] px-2.5 py-1 rounded border border-border text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2 mt-6 pt-4 border-t border-border font-mono text-xs text-muted group-hover:text-amber transition-colors">
                <Github size={14} />
                View on GitHub
              </div>
            </a>
          ))}
        </div>

        <p className="reveal text-center text-muted text-sm mt-12">
          More on{" "}
          <a
            href="https://github.com/jamesmbugua781"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber hover:text-amber-soft underline underline-offset-4"
          >
            github.com/jamesmbugua781
          </a>
        </p>
      </div>
    </section>
  );
}
