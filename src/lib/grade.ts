/**
 * Regras da grade usadas no navegador (abas do dia, próxima turma, aberto agora).
 * Sem dependências: entra no JS funcional.
 */
import type { DiaGrade } from "../content/aulas";
import type { Horario } from "../content/site";
export { agoraSP } from "./horarios";

export function emMinutos(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
}

export function horaCurta(hhmm: string): string {
  const [h, m] = hhmm.split(":");
  return `${Number(h)}h${m === "00" ? "" : m}`;
}

/** Próxima turma ainda não começada hoje, ou undefined. */
export function proximaAula(grade: DiaGrade[], dia: number, minutos: number) {
  const hoje = grade.find((d) => d.dia === dia);
  return hoje?.aulas.find((a) => emMinutos(a.hora) > minutos);
}

/** Primeiro dia com aula depois de `dia` (volta para segunda depois de sábado). */
export function proximoDiaComAula(grade: DiaGrade[], dia: number): DiaGrade | undefined {
  for (let i = 1; i <= 7; i++) {
    const d = grade.find((x) => x.dia === (dia + i) % 7);
    if (d?.aulas.length) return d;
  }
  return undefined;
}

export function situacaoFuncionamento(horarios: Horario[], dia: number, minutos: number) {
  const hoje = horarios.find((h) => h.dia === dia);
  if (hoje && minutos >= emMinutos(hoje.abre) && minutos < emMinutos(hoje.fecha)) {
    return { aberto: true, texto: `Aberto agora · fecha às ${horaCurta(hoje.fecha)}` };
  }
  if (hoje && minutos < emMinutos(hoje.abre)) {
    return { aberto: false, texto: `Fechado agora · abre hoje às ${horaCurta(hoje.abre)}` };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (dia + i) % 7;
    const h = horarios.find((x) => x.dia === d);
    if (h) {
      const quando = i === 1 ? "amanhã" : ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"][d];
      return { aberto: false, texto: `Fechado agora · abre ${quando} às ${horaCurta(h.abre)}` };
    }
  }
  return { aberto: false, texto: "Fechado agora" };
}
