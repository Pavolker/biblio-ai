const HISTORY_KEY = "bibliographia_search_history";
const MAX_HISTORY_ITEMS = 10;

export interface SearchHistoryItem {
  query: string;
  timestamp: number;
}

export const getSearchHistory = (): SearchHistoryItem[] => {
  try {
    const history = localStorage.getItem(HISTORY_KEY);
    return history ? JSON.parse(history) : [];
  } catch (error) {
    console.error("Erro ao ler histórico:", error);
    return [];
  }
};

export const addToSearchHistory = (query: string): void => {
  try {
    const history = getSearchHistory();
    
    // Remover query existente se já estiver no histórico
    const filteredHistory = history.filter(item => 
      item.query.toLowerCase() !== query.toLowerCase()
    );
    
    // Adicionar nova query no início
    const newHistory = [
      { query, timestamp: Date.now() },
      ...filteredHistory
    ].slice(0, MAX_HISTORY_ITEMS);
    
    localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
  } catch (error) {
    console.error("Erro ao salvar histórico:", error);
  }
};

export const clearSearchHistory = (): void => {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch (error) {
    console.error("Erro ao limpar histórico:", error);
  }
};

export const removeFromHistory = (query: string): void => {
  try {
    const history = getSearchHistory();
    const newHistory = history.filter(item => item.query !== query);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
  } catch (error) {
    console.error("Erro ao remover do histórico:", error);
  }
};
