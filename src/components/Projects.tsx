import { ExternalLink, Github } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  {
    name: "Sistema de Autoatendimento para Restaurantes",
    description:
      "Aplicação full stack com fluxo completo de pedidos, checkout e pagamento via Stripe. Deploy em produção na Vercel.",
    stack: ["Next.js 14", "React", "TypeScript", "PostgreSQL", "Prisma ORM", "Stripe API"],
    demo: "https://self-service-system-sepia.vercel.app/mcdonalds",
    github: "https://github.com/rcannabrava/self-service-ordering-system",
  },
  {
    name: "Sistema de Streaming",
    description:
      "Plataforma de streaming simulada com modelagem orientada a objetos em Java, aplicando os 4 pilares de POO.",
    stack: ["Java", "POO"],
    github: "https://github.com/rcannabrava/streaming",
  },
  {
    name: "Fokus — Timer Pomodoro",
    description:
      "Aplicação de produtividade baseada na técnica Pomodoro. O usuário alterna entre modos de foco, descanso curto e descanso longo, com timer configurável, música de fundo opcional e lista de tarefas integrada com operações de adicionar, editar, concluir e deletar (CRUD).",
    stack: ["HTML", "CSS", "JavaScript"],
    demo: "https://fokus-ochre-alpha.vercel.app",
    github: "https://github.com/rcannabrava/fokus",
  },
];

const Projects = () => {
  return (
    <section id="projetos" className="px-6 py-24">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-2 text-center font-mono text-sm text-primary">Portfólio</h2>
          <h3 className="mb-12 text-center text-3xl font-bold text-foreground sm:text-4xl">
            Projetos em destaque
          </h3>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group rounded-xl border border-border/60 bg-card p-6 transition-all hover:border-primary/30 hover:box-glow"
            >
              <h4 className="mb-3 text-lg font-semibold text-foreground">{p.name}</h4>
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                {p.description}
              </p>

              <div className="mb-5 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-secondary px-3 py-1 font-mono text-xs text-primary"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                {p.demo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-primary/10 px-4 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/20"
                  >
                    <ExternalLink size={14} /> Ver demo
                  </a>
                )}
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-border px-4 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <Github size={14} /> Ver código
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
