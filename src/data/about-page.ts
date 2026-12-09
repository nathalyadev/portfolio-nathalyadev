export type AboutTechItem = {
  id: string;
  label: string;
};

export type AboutTimelineItem = {
  id: string;
  period: string;
  title: string;
  description?: string;
  entries?: string[];
};

export type AboutInterestItem = {
  id: string;
  label: string;
};

export const ABOUT_TECH_STACK: AboutTechItem[] = [
  { id: "react-next", label: "React / Next.js" },
  { id: "typescript", label: "TypeScript" },
  { id: "ui-ux", label: "UI/UX Design" },
  { id: "tailwind", label: "Tailwind CSS" },
  { id: "storybook", label: "Storybook" },
  { id: "testing", label: "Jest & Cypress" },
  { id: "git", label: "Git" },
  { id: "more", label: "Entre outros..." },
];

export const ABOUT_TIMELINE: AboutTimelineItem[] = [
  {
    id: "nwsys",
    period: "2025 – Atual",
    title: "Desenvolvedora Fullstack — Nwsys",
    description:
      "Atuação em e-commerce de alta performance, checkout otimizado e integração com APIs, utilizando React, Next.js, TypeScript e C# .NET.",
  },
  {
    id: "rad",
    period: "2023 – 2025",
    title: "Desenvolvedora Junior — Rad Informática",
    description:
      "Desenvolvimento e manutenção de sistemas administrativos, dashboards e rotinas de suporte a produtos em produção.",
  },
  {
    id: "education",
    period: "Formação",
    title: "",
    entries: [
      "Análise e Desenvolvimento de Sistemas (ADS) — Unopar",
      "Técnico em Informática — IFTO",
    ],
  },
];
