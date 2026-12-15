/**
 * Ajudantes de movimento sem dependências (não puxam GSAP para o bundle):
 * media queries, inicialização sob demanda e pausa fora da tela.
 */
export const MQ = {
  movimento: "(prefers-reduced-motion: no-preference)",
  reduzido: "(prefers-reduced-motion: reduce)",
  desktop: "(min-width: 1024px) and (hover: hover) and (pointer: fine)",
  ponteiroFino: "(hover: hover) and (pointer: fine)",
};

export function podeAnimar(): boolean {
  return window.matchMedia(MQ.movimento).matches;
}

/** Executa `iniciar` uma vez quando o elemento está a `margem` da tela. */
export function quandoPerto(el: Element, iniciar: () => void, margem = "200px") {
  if (!("IntersectionObserver" in window)) {
    iniciar();
    return;
  }
  const io = new IntersectionObserver(
    (entradas) => {
      if (entradas.some((e) => e.isIntersecting)) {
        io.disconnect();
        iniciar();
      }
    },
    { rootMargin: margem },
  );
  io.observe(el);
}

/** Pausa um loop (rAF, vídeo) quando o elemento sai da tela ou a aba fica escondida. */
export function pausarForaDaTela(el: Element, aoMudar: (visivel: boolean) => void) {
  let naTela = false;
  const avisar = () => aoMudar(naTela && document.visibilityState === "visible");
  const io = new IntersectionObserver((e) => {
    naTela = e.some((x) => x.isIntersecting);
    avisar();
  });
  io.observe(el);
  document.addEventListener("visibilitychange", avisar);
  return () => {
    io.disconnect();
    document.removeEventListener("visibilitychange", avisar);
  };
}
