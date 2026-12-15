/**
 * Base de movimento compartilhada pelas receitas.
 * - GSAP e plugins são registrados uma única vez.
 * - `quandoPerto` só inicializa um efeito quando ele chega perto da tela (o JS pesado não
 *   entra no carregamento inicial nem compete com o LCP).
 * - `podeAnimar` respeita prefers-reduced-motion; sem permissão, a receita fica no estado final.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registrado = false;

export function registrarGsap(...plugins: object[]) {
  if (!registrado) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({ ease: "expo.out", duration: 0.8 });
    registrado = true;
  }
  if (plugins.length) gsap.registerPlugin(...plugins);
  return { gsap, ScrollTrigger };
}

export { MQ, podeAnimar, quandoPerto, pausarForaDaTela } from "./mq";
