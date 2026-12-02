/* Tudo aqui veio do Instagram (@andreags.biomedica) ou do Google Maps,
   consultados em 2 dez. 2026. O que não foi achado está como [FALTA: …]. */
export const PHONE = "5573991315372";
export const PHONE_LABEL = "(73) 99131-5372";
export const INSTAGRAM = "https://www.instagram.com/andreags.biomedica/";
export const MAPS =
  "https://www.google.com/maps/search/?api=1&query=Consult%C3%B3rio+de+Est%C3%A9tica+Avan%C3%A7ada+Andr%C3%A9a+Gon%C3%A7alves+Itabuna";

export function whatsappLink(items = []) {
  const base = "Olá, Dra. Andréa! Vim pelo site e quero agendar uma avaliação.";
  const list = items.length ? `\n\nTenho interesse em:\n${items.map((i) => `- ${i}`).join("\n")}` : "";
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(base + list)}`;
}

export const AREAS = [
  {
    id: "rosto",
    name: "Rosto",
    items: ["Botox", "Bioestimulador de colágeno", "Fios de sustentação (PDO)", "Microagulhamento", "Peelings químicos", "Preenchimento com ácido hialurônico", "Skinbooster", "Laser Lavieen", "Ultraformer", "Harmonização", "GHK-Cu"],
  },
  { id: "corpo", name: "Corpo", items: ["Bioestimulador de colágeno", "Ultraformer", "Microvasos (PEIM)"] },
  { id: "cabelo", name: "Cabelo", items: ["Intradermoterapia", "Microagulhamento"] },
  {
    id: "suplementacao",
    name: "Suplementação",
    items: ["Vitamina D", "Vitamina D + K2", "Vitamina B12", "Vitamina C", "Complexo B", "Coenzima Q10", "Vitamina ADEK", "PQQ", "Curcumina"],
  },
];

// Avaliações públicas de 5 estrelas no Google. Só o primeiro nome; "…" marca trecho.
export const REVIEWS_URL = MAPS;
export const REVIEWS = [
  ["Gabriela", "Mão bem leve e muito atenciosa. Gostei bastante!"],
  ["Cristiane", "Ambiente elegante e acolhedor. Gostei e já indiquei para algumas amigas."],
  ["Kleyomara", "Atendimento de excelência! … Explica tudo muito bem detalhado …"],
  ["Salmo", "Excelente profissional!! Indico com a maior tranquilidade."],
  ["Mary", "… hora marcada não tive que perder tempo esperando …"],
  ["Vinicius", "Excelente profissional. Atendimento excelente. Preço justo. Parabéns!!!"],
];
