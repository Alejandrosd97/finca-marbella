export const site = {
  name: "Naranjas de la Safor",
  location: "La Safor, Valencia",

  whatsapp: "",

  orderMessage:
    "Hola, me gustaría pedir naranjas. ¿Qué formatos tenéis disponibles y cuándo repartís?",
};

export function getWhatsAppUrl(
  message: string = site.orderMessage
): string | null {
  const phone = site.whatsapp.replace(/\D/g, "");

  if (!phone) return null;

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}