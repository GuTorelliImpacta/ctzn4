// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import icon from "astro-icon";
import tailwindcss from "@tailwindcss/vite";

// Endereço final do site. Troque pelo domínio do cliente (sem barra no fim).
// [CONFIRMAR] domínio do CT ZN (provisório).
const SITE = process.env.SITE_URL ?? "https://ct-zn-tucuruvi.vercel.app";

export default defineConfig({
  site: SITE,
  output: "static",
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [sitemap(), icon()],
  vite: { plugins: [tailwindcss()] },
  // Sem realce de código: o Shiki usa estilos inline que a CSP bloqueia.
  markdown: { syntaxHighlight: false },

  // Fontes do cliente (Astro Fonts API: self-host, fallback com métrica ajustada e preload).
  // Preencha conforme o DESIGN.md e renderize <Font cssVariable="..." preload /> no layout.
  // Exemplo:
  // fonts: [
  //   { provider: fontProviders.google(), name: "Nome da Fonte Display", cssVariable: "--font-display", weights: [400, 500] },
  //   { provider: fontProviders.google(), name: "Nome da Fonte Texto", cssVariable: "--font-texto", weights: [400, 500] },
  // ],

  // CSP com hash automático de scripts e estilos gerados pelo Astro.
  // style-src-attr libera só atributos style="" (usados para --i nas entradas e posições calculadas);
  // frame-src libera o mapa do Google incorporado.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data: https:",
        "font-src 'self'",
        "frame-src https://www.google.com https://maps.google.com",
        "connect-src 'self'",
        "base-uri 'self'",
        "form-action 'self' https://wa.me https://api.whatsapp.com",
        "object-src 'none'",
      ],
      styleDirective: {
        resources: ["'self'", { resource: "'unsafe-inline'", kind: "attribute" }],
      },
    },
  },
});
