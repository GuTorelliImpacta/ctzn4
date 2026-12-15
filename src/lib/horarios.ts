import type { Horario } from "../content/site";

const DIAS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"] as const;

export function nomeDoDia(dia: number): string {
  return DIAS[dia] ?? "";
}

/** Data e hora atuais em São Paulo, independente do fuso do visitante. */
export function agoraSP(): { dia: number; minutos: number } {
  const partes = new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Sao_Paulo",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const mapa: Record<string, number> = { dom: 0, seg: 1, ter: 2, qua: 3, qui: 4, sex: 5, sáb: 6 };
  const semana = (partes.find((p) => p.type === "weekday")?.value ?? "dom").replace(".", "").toLowerCase();
  const h = Number(partes.find((p) => p.type === "hour")?.value ?? 0) % 24;
  const m = Number(partes.find((p) => p.type === "minute")?.value ?? 0);
  return { dia: mapa[semana] ?? 0, minutos: h * 60 + m };
}

function emMinutos(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
}

/** "Aberto agora" só com horário confirmado na spec. Sem horários, retorna undefined. */
export function abertoAgora(horarios: Horario[]): boolean | undefined {
  if (!horarios.length) return undefined;
  const { dia, minutos } = agoraSP();
  return horarios.some((h) => h.dia === dia && minutos >= emMinutos(h.abre) && minutos < emMinutos(h.fecha));
}
