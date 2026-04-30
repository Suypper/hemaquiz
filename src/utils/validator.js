export function normalizeText(text) {
  if (!text) return "";
  return text
    .normalize("NFD") // Separa os acentos das letras
    .replace(/[\u0300-\u036f]/g, "") // Remove os acentos
    .toLowerCase() // Tudo para minúsculo
    .trim() // Remove espaços no começo e fim
    .replace(/\s+/g, " "); // Substitui múltiplos espaços por um só
}

/**
 * Remove números, plurais simples (trailing 's') e conectores comuns
 * de uma parte da resposta do usuário.
 * Ex: "2 segmentados" -> "segmentado"
 * Ex: "3 linfócitos"  -> "linfocito"
 */
function cleanPart(part) {
  let cleaned = normalizeText(part);
  // Remove números no início (ex: "2 ", "3 ")
  cleaned = cleaned.replace(/^\d+\s*/, "");
  // Remove plural simples (trailing 's') — mas não para palavras curtas
  if (cleaned.length > 4 && cleaned.endsWith("s")) {
    cleaned = cleaned.slice(0, -1);
  }
  return cleaned.trim();
}

/**
 * Verifica se a resposta do usuário está correta.
 * 
 * Suporta:
 * - Resposta simples: "linfócito" 
 * - Com quantidade: "2 segmentados"
 * - Composta: "2 segmentados, 1 linfócito" ou "segmentado e linfócito"
 * 
 * Para respostas compostas, TODAS as partes precisam corresponder a alguma
 * resposta aceita. Isso garante que o usuário identificou corretamente.
 */
export function checkAnswer(userInput, acceptedAnswers) {
  if (!userInput || !acceptedAnswers || !Array.isArray(acceptedAnswers)) return false;

  const normalizedAccepted = acceptedAnswers.map(a => normalizeText(a));

  // Também cria versões "limpas" (sem plural) das respostas aceitas
  const cleanedAccepted = acceptedAnswers.map(a => cleanPart(a));

  // 1) Tenta match direto primeiro (resposta simples)
  const normalizedInput = normalizeText(userInput);
  if (normalizedAccepted.includes(normalizedInput)) {
    return true;
  }

  // 2) Tenta match com a versão limpa (sem plural, sem número)
  const cleanedInput = cleanPart(userInput);
  if (cleanedAccepted.includes(cleanedInput)) {
    return true;
  }

  // 3) Para respostas compostas: divide por vírgula, " e ", "/"
  const parts = userInput
    .split(/[,\/]|\se\s/)
    .map(p => p.trim())
    .filter(p => p.length > 0);

  if (parts.length > 1) {
    // Cada parte deve corresponder a pelo menos uma resposta aceita
    const allMatch = parts.every(part => {
      const cp = cleanPart(part);
      return cleanedAccepted.includes(cp);
    });
    if (allMatch) return true;
  }

  return false;
}
