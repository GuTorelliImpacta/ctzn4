import type { LocalBusiness, WithContext } from "schema-dts";
import { site } from "../content/site";
import { nomeDoDia } from "./horarios";

const DIA_SCHEMA = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** JSON-LD do negócio com NAP idêntico à ficha do Google (o que está em content/site.ts). */
export function schemaNegocio(siteUrl: URL | undefined): WithContext<LocalBusiness> {
  const { rua, bairro, cidade, uf, cep } = site.endereco;
  return {
    "@context": "https://schema.org",
    "@type": site.tipoSchema as "LocalBusiness",
    name: site.nome,
    alternateName: site.nomesAlternativos,
    logo: siteUrl ? new URL("/favicon.svg", siteUrl).toString() : undefined,
    image: siteUrl ? new URL("/og.png", siteUrl).toString() : undefined,
    description: site.descricao,
    url: siteUrl?.toString(),
    telephone: site.telefoneLink,
    address: {
      "@type": "PostalAddress",
      streetAddress: rua,
      addressLocality: cidade,
      addressRegion: uf,
      postalCode: cep,
      addressCountry: "BR",
      ...(bairro ? { areaServed: bairro } : {}),
    },
    openingHoursSpecification: site.horarios.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${DIA_SCHEMA[h.dia]}`,
      opens: h.abre,
      closes: h.fecha,
      description: nomeDoDia(h.dia),
    })),
    sameAs: site.instagram ? [`https://www.instagram.com/${site.instagram}/`] : undefined,
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.nome}, ${rua}, ${bairro}, ${cidade} - ${uf}`)}`,
  } as unknown as WithContext<LocalBusiness>;
}

/** BreadcrumbList para páginas internas. */
export function schemaTrilha(siteUrl: URL | undefined, itens: { nome: string; caminho: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: itens.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.nome,
      item: siteUrl ? new URL(item.caminho, siteUrl).toString() : item.caminho,
    })),
  };
}
