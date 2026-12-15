/**
 * Fatos do cliente: fonte única de verdade do site.
 * Cada valor vem da spec (docs/spec/ct-zn.md). O que não tem fonte fica vazio,
 * e o componente que depende dele não aparece. Nunca invente telefone, endereço,
 * preço, nota ou depoimento.
 */

export type Horario = {
  /** 0 = domingo ... 6 = sábado */
  dia: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  abre: string; // "09:00"
  fecha: string; // "18:00"
};

export type Site = {
  nome: string;
  nomesAlternativos: string[];
  tipoSchema: string;
  descricao: string;
  cidade: string;
  endereco: { rua: string; bairro: string; cidade: string; uf: string; cep: string };
  telefone?: string; // como aparece na página
  telefoneLink?: string; // E.164 para tel:
  whatsapp?: string; // só dígitos com DDI: "5511900000000"
  mensagemWhatsapp: string;
  instagram?: string;
  mapaEmbed?: string;
  horarios: Horario[];
  acaoPrincipal: { rotulo: string; href: string };
};

const telefone = "(11) 3567-4884";
const telefoneLink = "+551135674884";
/** [CONFIRMAR] WhatsApp do CT. Preenchido, a ação principal passa a ser o WhatsApp. */
const whatsapp: string | undefined = undefined;
const mensagemWhatsapp = "Olá! Vim pelo site do CT ZN e quero combinar meu primeiro treino.";

export const site: Site = {
  nome: "Centro de Treinamento ZN",
  nomesAlternativos: ["CT ZN", "Centro de Treinamento Zona Norte"],
  tipoSchema: "ExerciseGym",
  descricao:
    "Box de CrossFit e HYROX na Av. Nova Cantareira, 4066, Tucuruvi. Turmas de segunda a sábado a partir das 6h30. Ligue (11) 3567-4884.",
  cidade: "São Paulo",
  endereco: {
    rua: "Av. Nova Cantareira, 4066",
    bairro: "Tucuruvi",
    cidade: "São Paulo",
    uf: "SP",
    cep: "02330-000",
  },
  telefone,
  telefoneLink,
  whatsapp,
  mensagemWhatsapp,
  instagram: "ct_zn_",
  mapaEmbed: undefined,
  horarios: [
    { dia: 1, abre: "06:30", fecha: "22:00" },
    { dia: 2, abre: "06:30", fecha: "22:00" },
    { dia: 3, abre: "06:30", fecha: "22:00" },
    { dia: 4, abre: "06:30", fecha: "22:00" },
    { dia: 5, abre: "06:30", fecha: "21:00" },
    { dia: 6, abre: "08:00", fecha: "12:00" },
  ],
  acaoPrincipal: whatsapp
    ? {
        rotulo: "Chamar no WhatsApp",
        href: `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensagemWhatsapp)}`,
      }
    : { rotulo: "Ligar para o CT", href: `tel:${telefoneLink}` },
};

export const menu = [
  { rotulo: "Grade de hoje", href: "/#hoje" },
  { rotulo: "Aulas e horários", href: "/aulas" },
  { rotulo: "Endereço", href: "/#visita" },
];
