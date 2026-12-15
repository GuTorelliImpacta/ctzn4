/** Monta o link do WhatsApp com mensagem pré-preenchida. Nada é enviado pelo site. */
export function linkWhatsapp(numero: string | undefined, mensagem: string): string | undefined {
  if (!numero) return undefined;
  const digitos = numero.replace(/\D/g, "");
  return `https://wa.me/${digitos}?text=${encodeURIComponent(mensagem)}`;
}
