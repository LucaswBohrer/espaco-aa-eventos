/**
 * Espaço A&A Eventos — Campo Bom/RS. Conteúdo real da pesquisa de 15/12/2026
 * (~/workspace/prospeccao/espaco-aa/pesquisa.md). Sem preço, sem depoimento
 * inventado, capacidade só onde há fonte (Andradas: até 200; Imigração: não
 * publicada — o site diz isso em vez de inventar número).
 */

export const WHATSAPP = "5551995628162"; // (51) 99562-8162 — formato correto
export const WHATSAPP_DISPLAY = "(51) 99562-8162";

export type EspacoId = "andradas" | "imigracao";

export interface Festa {
  ano: number;
  mes: string;
  espaco: EspacoId | null;
  cardapio: string | null;
  tipo: string;
  convidados: number;
  nome: string;
}

export const MESES = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];

export const TIPOS = [
  "Casamento",
  "15 anos",
  "Festa infantil",
  "Formatura",
  "Aniversário",
  "Corporativo",
];

export const CARDAPIOS = [
  { nome: "Coquetel", detalhe: "pra circular, conversar e beliscar a noite toda" },
  { nome: "Galeto com massa", detalhe: "o clássico gaúcho servido à mesa" },
  { nome: "Churrasco", detalhe: "brasa, salada e aquela mesa farta" },
  { nome: "Salmão com grelhados", detalhe: "o menu mais leve e refinado da casa" },
];

export const CASAS: Record<
  EspacoId,
  {
    nome: string;
    apelido: string;
    endereco: string;
    instagram: string;
    seguidores: string;
    avaliacao: string;
    capacidade: string;
    estrutura: string[];
  }
> = {
  andradas: {
    nome: "Espaço A&A",
    apelido: "a casa da Andradas",
    endereco: "R. dos Andradas, 641 · Centro",
    instagram: "@aeaeventoscb",
    seguidores: "6.794 seguidores",
    avaliacao: "4,8★ · 112 avaliações no Google",
    capacidade: "até 200 convidados",
    estrutura: [
      "Pista espelhada com LED",
      "Lounge com lustre",
      "Escadaria iluminada",
      "Espaço kids completo",
      "Telão e iluminação de pista",
    ],
  },
  imigracao: {
    nome: "A&A Imigração",
    apelido: "a casa da Cairú",
    endereco: "R. Cairú, 197 · Centro",
    instagram: "@aeaeventosimigracao",
    seguidores: "2.972 seguidores",
    avaliacao: "4,9★ · 14 avaliações no Google",
    capacidade: "capacidade a confirmar com a casa",
    estrutura: [
      "Ambiente climatizado",
      "14 lustres de cristal",
      "Câmara fria com 12 torneiras",
      "Cozinha equipada e gerador próprio",
      "Mesas e cadeiras Tiffany",
      "Pista de dança e banheiros acessíveis",
    ],
  },
};

/** Tudo que os pacotes incluem (reel oficial da casa). */
export const INCLUSO = [
  "Decoração",
  "Cerimonialista",
  "DJ",
  "Garçons",
  "Segurança",
  "Iluminação",
  "Telão",
  "Espaço kids",
];

export function mensagemWhatsApp(f: Festa): string {
  const linhas = [
    `Oi! ${f.nome.trim() ? `Aqui é ${f.nome.trim()}. ` : ""}Quero um orçamento de festa com vocês.`,
    "",
    `• Tipo de festa: ${f.tipo}`,
    `• Data que penso: ${f.mes} de ${f.ano}`,
    `• Convidados: cerca de ${f.convidados}`,
    `• Casa: ${f.espaco ? `${CASAS[f.espaco].nome} (${CASAS[f.espaco].endereco})` : "ainda em dúvida entre as duas"}`,
  ];
  if (f.cardapio) linhas.push(`• Cardápio que me chamou: ${f.cardapio}`);
  linhas.push("", "Podem me passar valores e disponibilidade? Obrigado!");
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(linhas.join("\n"))}`;
}
