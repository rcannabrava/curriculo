import { motion } from "framer-motion";
import { GraduationCap, Plane, Briefcase, BookOpen } from "lucide-react";

const items = [
  {
    period: "Jan 2023 – Jun 2027",
    title: "Bacharelado em Ciência da Computação",
    subtitle: "Centro Universitário IBMR, Rio de Janeiro",
    icon: GraduationCap,
  },
  {
    period: "2023 – ∞",
    title: "Formação em Desenvolvimento de Software",
    subtitle: "Alura (300h+): Java, JavaScript, React, Python, HTML, CSS, Banco de Dados",
    icon: BookOpen,
  },
  {
    period: "Fev 2024 – Atual",
    title: "Motorista de Turismo Autônomo",
    subtitle: "Lotus Rio Tour, Rio de Janeiro",
    icon: Briefcase,
  },
  {
    period: "Jun 2025 – Dez 2025",
    title: "Intercâmbio Acadêmico",
    subtitle: "English Language Institute, San Francisco, EUA",
    icon: Plane,
  },
];

const Timeline = () => {
  return (
    <section id="timeline" className="px-6 py-24">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-2 text-center font-mono text-sm text-primary">Trajetória</h2>
          <h3 className="mb-12 text-center text-3xl font-bold text-foreground sm:text-4xl">
            Educação & Experiência
          </h3>
        </motion.div>

        <div className="relative ml-4 border-l-2 border-border/60 pl-8">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative mb-10 last:mb-0"
            >
              {/* Dot */}
              <div className="absolute -left-[calc(2rem+13px)] flex h-6 w-6 items-center justify-center rounded-full border-2 border-primary bg-background">
                <item.icon size={12} className="text-primary" />
              </div>

              <span className="mb-1 block font-mono text-xs text-primary">{item.period}</span>
              <h4 className="mb-1 text-base font-semibold text-foreground">{item.title}</h4>
              <p className="text-sm text-muted-foreground">{item.subtitle}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
