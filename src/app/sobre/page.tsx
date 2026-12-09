
import { SITE_NAME, SITE_OG_IMAGE } from "@/lib/site";
import { AboutPage } from "@/template/pages/about";

import type { Metadata } from "next";

const pageTitle = "Sobre";
const pageDescription =
  "Conheça a trajetória de Nathálya Souza: desenvolvedora Fullstack com foco em React, Next.js, TypeScript e experiências digitais de alto impacto.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords: [
    "sobre",
    "desenvolvedora fullstack",
    "React",
    "Next.js",
    "TypeScript",
    "UI/UX Design",
    "Nathálya Souza",
  ],
  alternates: {
    canonical: "/sobre",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/sobre",
    siteName: SITE_NAME,
    title: `${pageTitle} | ${SITE_NAME} — Front-end e UI/UX Design`,
    description: pageDescription,
    images: [
      {
        url: SITE_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `Sobre ${SITE_NAME} — Front-end e UI/UX Design`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | ${SITE_NAME}`,
    description: pageDescription,
    images: [SITE_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Sobre() {
  return <AboutPage />;
}