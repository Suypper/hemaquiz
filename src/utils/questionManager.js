import staticQuestions from '../data/questions.json';

const STORAGE_KEY = 'hemaquiz_custom_questions';

/**
 * Retorna todas as questões: as estáticas (do JSON) + as cadastradas pelo usuário (localStorage).
 */
export function getAllQuestions() {
  const custom = getCustomQuestions();
  return [...staticQuestions, ...custom];
}

/**
 * Retorna apenas as questões cadastradas pelo usuário.
 */
export function getCustomQuestions() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

/**
 * Adiciona uma nova questão cadastrada pelo usuário.
 * A imagem é armazenada como base64 data URL.
 */
export function addCustomQuestion({ imageDataUrl, respostasAceitas, categoria, descricao }) {
  const custom = getCustomQuestions();

  // Gera um ID único baseado no timestamp
  const maxId = [...staticQuestions, ...custom].reduce((max, q) => Math.max(max, q.id), 0);

  const newQuestion = {
    id: maxId + 1,
    url_imagem: imageDataUrl,
    respostas_aceitas: respostasAceitas,
    categoria: categoria,
    descricao: descricao || ''
  };

  custom.push(newQuestion);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(custom));
  return newQuestion;
}

/**
 * Remove uma questão cadastrada pelo usuário pelo ID.
 */
export function removeCustomQuestion(id) {
  const custom = getCustomQuestions().filter(q => q.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(custom));
}

/**
 * Retorna a contagem total de questões disponíveis.
 */
export function getQuestionCount() {
  return getAllQuestions().length;
}
