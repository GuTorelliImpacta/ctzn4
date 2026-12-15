/**
 * Imagem Open Graph (1200×630) gerada no build com Satori → SVG → PNG (sharp).
 * Usa a fonte de display do site a partir do pacote @fontsource (Satori lê .woff, não .woff2):
 * troque FONTE_OG pelo pacote e peso da fonte escolhida no DESIGN.md.
 * Cores vêm dos mesmos tokens do DESIGN.md; o texto é o nome e a categoria do H1.
 */
import type { APIRoute } from "astro";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import satori from "satori";
import sharp from "sharp";
import { site } from "../content/site";

const FONTE_OG = "@fontsource/archivo/files/archivo-latin-500-normal.woff";
const COR = { fundo: "#0c1540", tinta: "#f4f6fb", acao: "#e5392d" }; // espelhe os tokens do DESIGN.md

export const GET: APIRoute = async () => {
  const fonte = await readFile(createRequire(import.meta.url).resolve(FONTE_OG));
  const svg = await satori(
    {
      type: "div",
      props: {
        style: {
          width: "1200px", height: "630px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between",
          padding: "64px 72px", background: COR.fundo, color: COR.tinta, fontFamily: "Display",
        },
        children: [
          { type: "div", props: { style: { fontSize: 34, color: COR.acao }, children: [site.endereco.bairro, site.endereco.cidade].filter(Boolean).join(" · ") } },
          { type: "div", props: { style: { fontSize: 92, lineHeight: 0.98, letterSpacing: "-0.03em", maxWidth: "980px" }, children: "CrossFit e HYROX no Tucuruvi" } },
          { type: "div", props: { style: { fontSize: 32, lineHeight: 1.3, maxWidth: "980px", maxHeight: "84px", overflow: "hidden" }, children: `${site.nome} · ${site.endereco.rua} · ${site.telefone}` } },
        ],
      },
    },
    { width: 1200, height: 630, fonts: [{ name: "Display", data: fonte, weight: 500, style: "normal" }] },
  );
  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
