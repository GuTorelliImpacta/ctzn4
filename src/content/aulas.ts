/**
 * Grade de aulas e modalidades. Fonte: flyer "Horários de aulas" do CT ZN (docs/spec/ct-zn.md §13).
 * Mudou a grade? Edite só este arquivo: Home, /aulas e o JSON-LD leem daqui.
 */

export type ModalidadeId = "crossfit" | "hyrox" | "ginasticos" | "kids" | "lpo";

export type Modalidade = {
  id: ModalidadeId;
  nome: string;
  descricao: string;
};

export type Aula = { hora: string; modalidade: ModalidadeId };

/** Dia da semana como no Date: 1 = segunda ... 6 = sábado. */
export type DiaGrade = { dia: 1 | 2 | 3 | 4 | 5 | 6; nome: string; curto: string; aulas: Aula[] };

export const modalidades: Modalidade[] = [
  {
    id: "crossfit",
    nome: "CrossFit",
    descricao:
      "O treino do dia em turma, com coach. De segunda a sexta das 6h30 às 21h, sábado às 8h e às 9h.",
  },
  {
    id: "hyrox",
    nome: "HYROX",
    descricao:
      "Preparação para a prova que soma 8 km de corrida com 8 estações, como remo, trenó e wall ball. Segunda a sábado, uma ou duas turmas por dia.",
  },
  {
    id: "ginasticos",
    nome: "Ginásticos",
    descricao: "Habilidades com o peso do corpo, como barra e parada de mão. Quarta às 20h.",
  },
  {
    id: "kids",
    nome: "Cross Kids",
    descricao: "Turma para crianças, terça e quinta às 18h15.",
  },
  {
    id: "lpo",
    nome: "LPO",
    descricao: "Levantamento de peso olímpico: arranco e arremesso, com técnica. Quinta às 20h.",
  },
];

export const nomeModalidade = (id: ModalidadeId) => modalidades.find((m) => m.id === id)?.nome ?? id;

const cf = (...horas: string[]): Aula[] => horas.map((hora) => ({ hora, modalidade: "crossfit" }));
const hx = (...horas: string[]): Aula[] => horas.map((hora) => ({ hora, modalidade: "hyrox" }));
const ordenar = (aulas: Aula[]) => aulas.sort((a, b) => a.hora.localeCompare(b.hora));

export const grade: DiaGrade[] = [
  {
    dia: 1,
    nome: "Segunda",
    curto: "Seg",
    aulas: ordenar([...cf("06:30", "07:30", "14:00", "16:00", "18:00", "19:00", "20:00", "21:00"), ...hx("12:00", "17:00")]),
  },
  {
    dia: 2,
    nome: "Terça",
    curto: "Ter",
    aulas: ordenar([
      ...cf("06:30", "07:30", "12:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00"),
      { hora: "18:15", modalidade: "kids" },
      ...hx("08:30", "21:00"),
    ]),
  },
  {
    dia: 3,
    nome: "Quarta",
    curto: "Qua",
    aulas: ordenar([
      ...cf("06:30", "07:30", "12:00", "16:00", "18:00", "19:00", "21:00"),
      { hora: "20:00", modalidade: "ginasticos" },
      ...hx("14:00", "17:00"),
    ]),
  },
  {
    dia: 4,
    nome: "Quinta",
    curto: "Qui",
    aulas: ordenar([
      ...cf("06:30", "07:30", "12:00", "15:00", "16:00", "17:00", "18:00", "19:00"),
      { hora: "18:15", modalidade: "kids" },
      { hora: "20:00", modalidade: "lpo" },
      ...hx("08:30", "21:00"),
    ]),
  },
  {
    dia: 5,
    nome: "Sexta",
    curto: "Sex",
    aulas: ordenar([...cf("06:30", "07:30", "12:00", "15:00", "16:00", "18:00", "19:00", "20:00"), ...hx("07:30", "17:00")]),
  },
  {
    dia: 6,
    nome: "Sábado",
    curto: "Sáb",
    aulas: ordenar([...cf("08:00", "09:00"), ...hx("10:00")]),
  },
];

/** "06:30" -> "6h30", "18:00" -> "18h" */
export function horaCurta(hhmm: string): string {
  const [h, m] = hhmm.split(":");
  return `${Number(h)}h${m === "00" ? "" : m}`;
}

export const estacoesHyrox = [
  { nome: "SkiErg", medida: "1.000 m" },
  { nome: "Sled push", medida: "50 m" },
  { nome: "Sled pull", medida: "50 m" },
  { nome: "Burpee broad jump", medida: "80 m" },
  { nome: "Remo", medida: "1.000 m" },
  { nome: "Farmers carry", medida: "200 m" },
  { nome: "Sandbag lunges", medida: "100 m" },
  { nome: "Wall balls", medida: "100 repetições" },
];
