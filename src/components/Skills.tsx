import { motion } from "framer-motion";
import { Code2, Server, Database } from "lucide-react";

const groups = [
  {
    title: "Front-end",
    icon: Code2,
    items: ["React", "Next.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    title: "Back-end",
    icon: Server,
    items: ["Java (POO)", "Node.js", "REST APIs", "Prisma ORM"],
  },
  {
    title: "Banco de Dados",
    icon: Database,
    items: ["PostgreSQL", "MySQL", "SQL"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="px-6 py-24">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-2 text-center font-mono text-sm text-primary">Tecnologias</h2>
          <h3 className="mb-12 text-center text-3xl font-bold text-foreground sm:text-4xl">
            Skills & Ferramentas
          </h3>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {groups.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-xl border border-border/60 bg-card p-6"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <g.icon size={20} className="text-primary" />
                </div>
                <h4 className="font-semibold text-foreground">{g.title}</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-border bg-secondary/50 px-3 py-1 font-mono text-xs text-muted-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
