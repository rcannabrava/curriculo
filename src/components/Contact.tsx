import { Mail, Github, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section id="contato" className="px-6 pt-24 pb-8">
      <div className="container mx-auto max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-2 font-mono text-sm text-primary">Contato</h2>
          <h3 className="mb-6 text-3xl font-bold text-foreground sm:text-4xl">
            Vamos conversar?
          </h3>
          <p className="mb-8 text-sm leading-relaxed text-muted-foreground">
            Estou em busca do meu primeiro estágio em desenvolvimento.
            <br />
            Se quiser conversar, me manda uma mensagem.
          </p>

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=rodrigofcannabrava@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mb-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:shadow-lg hover:shadow-primary/25"
          >
            <Mail size={18} />
            rodrigofcannabrava@gmail.com
          </a>

          <div className="mt-8 flex items-center justify-center gap-5">
            <a
              href="https://github.com/rcannabrava"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label="GitHub"
            >
              <Github size={22} />
            </a>
            <a
              href="https://linkedin.com/in/rodrigo-furstenau"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label="LinkedIn"
            >
              <Linkedin size={22} />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="container mx-auto mt-12 border-t border-border/40 pt-4 text-center">
        <p className="font-mono text-xs text-muted-foreground/60">
          © {new Date().getFullYear()} Rodrigo Furstenau. Feito com React &
          Tailwind CSS.
        </p>
      </div>
    </section>
  );
};

export default Contact;
