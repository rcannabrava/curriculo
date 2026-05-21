export type ProjectsId = "Autoatendimento" | "Lotus" | "Fokus" | "Java";

export const projects = [
  {
    id: "Autoatendimento",
    name: "Sistema de Autoatendimento para Restaurantes",
    description:
      "Aplicação full stack com fluxo completo de pedidos, checkout e pagamento via Stripe. Deploy em produção na Vercel.",
    stack: [
      "Next.js 14",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Prisma ORM",
      "Stripe API",
    ],
    demo: "https://self-service-system-sepia.vercel.app/mcdonalds",
    github: "https://github.com/rcannabrava/self-service-ordering-system",
  },
  {
    id: "Lotus",
    name: "Lotus Rio Tour",
    description:
      "Site de turismo de tours privados no Rio de Janeiro, desenvolvido com SSR utilizando React, TypeScript, TanStack Start e Cloudflare Workers. O projeto conta com suporte multilíngue via Tolgee, SEO otimizado, páginas dinâmicas de tours e interface totalmente responsiva.",
    stack: [
      "React 19",
      "TypeScript",
      "Tailwind",
      "TanStack",
      "Cloudflare Workers",
    ],
    demo: "https://lotusriotour.com",
    github: "https://github.com/rcannabrava/lotusriotour",
  },
  {
    id: "Java",
    name: "Sistema de Streaming",
    description:
      "Simulação de uma plataforma de streaming em Java, construída com foco em orientação a objetos e aplicação prática dos quatro pilares da POO, explorando encapsulamento, herança, abstração e polimorfismo na modelagem do sistema.",
    stack: ["Java", "POO"],
    github: "https://github.com/rcannabrava/streaming",
  },
  {
    id: "Fokus",
    name: "Fokus — Timer Pomodoro",
    description:
      "Aplicação de produtividade baseada na técnica Pomodoro. O usuário alterna entre modos de foco, descanso curto e descanso longo, com timer configurável, música de fundo opcional e lista de tarefas integrada com operações de adicionar, editar, concluir e deletar (CRUD).",
    stack: ["HTML", "CSS", "JavaScript"],
    demo: "https://fokus-ochre-alpha.vercel.app",
    github: "https://github.com/rcannabrava/fokus",
  },
];
