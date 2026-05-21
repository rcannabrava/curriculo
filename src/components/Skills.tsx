import { skills } from "@/data/skills";
import { motion } from "framer-motion";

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
          <h2 className="mb-2 text-center font-mono text-sm text-primary">
            Tecnologias
          </h2>
          <h3 className="mb-12 text-center text-3xl font-bold text-foreground sm:text-4xl">
            Skills & Ferramentas
          </h3>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {skills.map((skills, i) => (
            <motion.div
              key={skills.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-xl border border-border/60 bg-card p-6"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <skills.icon size={20} className="text-primary" />
                </div>

                <h4 className="font-semibold text-foreground">
                  {skills.title}
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.items.map((item) => (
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
