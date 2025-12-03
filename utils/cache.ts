import { AuthorData } from "../types";

const CACHE_PREFIX = "bibliographia_cache_";
const CACHE_EXPIRY_MS = 1000 * 60 * 60 * 24; // 24 horas

interface CacheEntry {
  data: AuthorData;
  timestamp: number;
}

export const getCachedAuthor = (authorName: string, limit: number): AuthorData | null => {
  try {
    const cacheKey = `${CACHE_PREFIX}${authorName.toLowerCase()}_${limit}`;
    const cached = localStorage.getItem(cacheKey);
    
    if (!cached) return null;
    
    const entry: CacheEntry = JSON.parse(cached);
    const now = Date.now();
    
    // Verificar se o cache expirou
    if (now - entry.timestamp > CACHE_EXPIRY_MS) {
      localStorage.removeItem(cacheKey);
      return null;
    }
    
    return entry.data;
  } catch (error) {
    console.error("Erro ao ler cache:", error);
    return null;
  }
};

export const setCachedAuthor = (authorName: string, limit: number, data: AuthorData): void => {
  try {
    const cacheKey = `${CACHE_PREFIX}${authorName.toLowerCase()}_${limit}`;
    const entry: CacheEntry = {
      data,
      timestamp: Date.now(),
    };
    localStorage.setItem(cacheKey, JSON.stringify(entry));
  } catch (error) {
    console.error("Erro ao salvar cache:", error);
  }
};

export const clearCache = (): void => {
  try {
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
      if (key.startsWith(CACHE_PREFIX)) {
        localStorage.removeItem(key);
      }
    });
  } catch (error) {
    console.error("Erro ao limpar cache:", error);
  }
};
