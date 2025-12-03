import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AuthorData } from "../types";
import { getCachedAuthor, setCachedAuthor } from "../utils/cache";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("VITE_GEMINI_API_KEY não está configurada. Verifique o arquivo .env.local");
}

const ai = new GoogleGenAI({ apiKey });

// Log de diagnóstico (apenas em dev): confirma que a chave foi carregada, sem expor o valor completo
if (import.meta.env.DEV) {
  const masked = apiKey.length > 10 ? `${apiKey.slice(0, 4)}...${apiKey.slice(-4)}` : "(curta)";
  // eslint-disable-next-line no-console
  console.info(`[Gemini] Chave carregada: ${masked}`);
}

const authorSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING, description: "Nome completo do autor" },
    citationName: { type: Type.STRING, description: "Nome do autor em formato de citação bibliográfica (ex: ASSIS, Machado de; WOOLF, Virginia)" },
    lifespan: { type: Type.STRING, description: "Ano de nascimento e morte (ex: 1839–1908)" },
    nationality: { type: Type.STRING, description: "Nacionalidade do autor" },
    bio: { type: Type.STRING, description: "Uma biografia curta e técnica, focada na importância literária (máx 300 caracteres)" },
    style: { type: Type.STRING, description: "Breve descrição do estilo literário (ex: Realismo, Modernismo)" },
    books: {
      type: Type.ARRAY,
      description: "Lista dos principais livros do autor",
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "Título do livro em Português" },
          originalTitle: { type: Type.STRING, description: "Título original (se aplicável)" },
          year: { type: Type.STRING, description: "Ano de publicação original" },
          genre: { type: Type.STRING, description: "Gênero literário da obra" },
          description: { type: Type.STRING, description: "Sinopse muito breve e técnica da obra (máx 150 caracteres)" },
          publisher: { type: Type.STRING, description: "Editora original ou editora de referência (ex: Gallimard, Penguin, Companhia das Letras)" },
        },
        required: ["title", "year", "genre", "description", "publisher"],
      },
    },
  },
  required: ["name", "citationName", "bio", "books", "lifespan", "nationality", "style"],
};

export const fetchAuthorBibliography = async (authorName: string, limit: number = 5): Promise<AuthorData | null> => {
  // Verificar cache primeiro
  const cached = getCachedAuthor(authorName, limit);
  if (cached) {
    console.log("✓ Dados recuperados do cache");
    return cached;
  }

  try {
    // Detectar se é Paulo Volker (variações: Paulo Volker, Paulo Voller, Paulo Völker, paulo volker, PAULO VOLKER, etc.)
    const isPauloVolker = /paulo\s+(volker|voller|völker|volkr|volckr)/i.test(authorName);
    
    let promptContent = '';
    
    if (isPauloVolker) {
      // Para Paulo Volker, usar o catálogo local
      const catalogoPath = './livros-catalogo.md';
      promptContent = `Você está consultando informações sobre PAULO VOLKER, escritor e filósofo brasileiro.

IMPORTANTE: Use EXCLUSIVAMENTE as informações do catálogo abaixo. NÃO invente ou busque dados de outras fontes.

Retorne exatamente ${limit} livros do catálogo na ordem apresentada. Se o usuário pedir mais livros do que existe no catálogo, retorne apenas os disponíveis.

DADOS DO AUTOR:
- Nome completo: Paulo Volker
- citationName: VOLKER, Paulo
- Nacionalidade: Brasileiro
- Período ativo: 1982-2025
- Bio: Escritor, filósofo e educador brasileiro com mais de 30 obras publicadas sobre filosofia, educação, empreendedorismo e literatura. Explora temas como questões existenciais, inteligência emocional, apicultura filosófica e transformação educacional.
- Estilo: Filosofia Contemporânea, Ensaios, Ficção Filosófica

CATÁLOGO COMPLETO (32 livros):

1. MANUAL AVANÇADO PARA MENTIROSOS (2021) - Filosofia - Abordagem multidisciplinar sobre a mentira como fenômeno psicológico e social. - Editora Própria
2. DISCURSOS PÓSTUMOS (2020) - Filosofia - Exploração da arte do discurso póstumo como ritual transformador. - Editora Própria
3. FILOSOFIA DO ARCO E DA FLECHA (2023) - Filosofia - Reflexão sobre arquearia em dimensões históricas e filosóficas. - Editora Própria
4. FILOSOFIA DO PROMPT (2022) - Filosofia/Tecnologia - Arte de formular perguntas eficazes para IA e conceito Time Centauro. - Editora Própria
5. SISTEMA HUMANO DE INTERROGAÇÃO (2021) - Filosofia - Investigação das sete perguntas fundamentais da existência humana. - Editora Própria
6. ESTRATÉGIA DA PERGUNTA (2022) - Filosofia/Negócios - Framework socrático para aquisição de conhecimento estratégico. - Editora Própria
7. PLATÃO: O ALGORITMO DA PERGUNTA (2023) - Filosofia - Análise dos diálogos platônicos e 26 perguntas centrais organizadas em tetralogias. - Editora Própria
8. A FILOSOFIA DAS ABELHAS (2025) - Filosofia/Ecologia - Relação histórica entre humanos e abelhas, crise do colapso das colmeias. - Editora Própria
9. OBITUÁRIOS (2020) - Filosofia - Exploração sobre morte, memória e construção social da lembrança póstuma. - Editora Própria
10. EMOÇÃO EMPREENDEDORA (2025) - Empreendedorismo - Papel das emoções no sucesso empresarial e Algoritmo Emocional-Empreendedor. - Editora Própria
11. EMPRESA DE 1 REAL (2024) - Empreendedorismo - Análise de empresas brasileiras com capital social mínimo. - Editora Própria
12. O RE-VERSO DO FILÓSOFO (2021) - Filosofia - Bastidores humanos da filosofia, experiências existenciais dos filósofos. - Editora Própria
13. FILOSOFIA DA MÚSICA (2022) - Filosofia/Arte - Exploração filosófica, histórica e analítica de 200 músicas. - Editora Própria
14. CONVERSAS DE AVIÃO (2023) - Ficção - Narrativa sobre voo de evacuação de NEOM com estrutura pitagórica. - Editora Própria
15. EXCALIBUR (2019) - Ficção Filosófica - Reinterpretação da lenda arturiana como jornada de autoconhecimento. - Editora Própria
16. ANTES DE MAIS NADA (2020) - Filosofia/Poesia - Exploração do vazio primordial que precede a existência. - Editora Própria
17. O EMPREENDEDORISMO DO MEL (2021) - Empreendedorismo/Apicultura - Análise do setor apícola e modelos de negócio sustentáveis. - Editora Própria
18. SINFONIA N.5 EM DOR MAIOR (2022) - Ficção Histórica - Estratégia inca de resistência cultural através de alimentos. - Editora Própria
19. EDUCAÇÃO EMOCIONANTE (2023) - Educação - Importância das emoções na educação do século XXI. - Editora Própria
20. AMORES ELEMENTARES (2023) - Ficção Distópica - Romance sobre amor em futuro dominado por IA. - Editora Própria
21. ENSAIO DE FOTOSOPHIA (2014) - Filosofia/Arte - Análise do trabalho fotográfico de Carlos Volker nos anos 1950. - Editora Própria
22. CHOPIN: O CORAÇÃO DA MÚSICA (2025) - Biografia/Música - Análise completa da vida e obra de Frédéric Chopin. - Editora Própria
23. EM BUSCA DO PROFUNDO (2022) - Ficção Juvenil - Jornada de autodescoberta de jovem de 15 anos. - Editora Própria
24. GERAÇÃO LUIZA (2025) - Genealogia/Memória - Filosofia da genealogia através da matriarca centenária Luiza. - Editora Própria
25. FILOSOFIA CONTEMPORÂNEA CHINESA (2025) - Filosofia - Análise de cinco filósofos chineses contemporâneos. - Editora Própria
26. CASA INTERIOR (2009) - Poesia - Metáfora da alma como casa interior e refúgio. - Editora Própria
27. EDUCAÇÃO NO MUNDO VUCA (2019) - Educação - Reflexão sobre educação em mundo volátil e incerto. - Editora Própria
28. ESCOLA EM UMA CASCA DE NOZ (2020) - Educação - Análise multifacetada do ambiente escolar contemporâneo. - Editora Própria
29. HISTÓRIA DE ABELHAS (2023) - Infantil/Educação - Narrativas educativas sobre abelhas para crianças (Projeto Abelhas). - Editora Própria
30. LIVRO DAS HABILIDADES (2021) - Educação/Psicologia - Desenvolvimento de nove habilidades socioemocionais. - Editora Própria
31. O MUNDO DAS ABELHAS (2023) - Infantil/Educação - Recurso educacional sobre abelhas para ensino básico. - Editora Própria
32. NA TRILHA DAS ABELHAS (2023) - Juvenil/Educação - História de adolescentes criando meliponário escolar. - Editora Própria
33. REVOLUÇÃO E AUTONOMIA (1982) - Filosofia - Artigos sobre Cornélius Castoriadis e correntes filosóficas. - Editora Própria

INSTRUÇÕES:
1. Selecione os primeiros ${limit} livros do catálogo acima
2. Use EXATAMENTE os dados fornecidos (título, ano, gênero, sinopse, editora)
3. Mantenha as sinopses conforme apresentadas (não resuma nem modifique)
4. citationName deve ser: VOLKER, Paulo`;
    } else {
      // Para outros autores, usar prompt padrão
      promptContent = `Atue como um bibliotecário sênior e especialista em literatura. O usuário forneceu o nome do autor: "${authorName}". 
      Identifique este autor e liste exatamente as suas ${limit} obras mais importantes (principais livros).
      
      IMPORTANTE:
      - O campo "books" deve conter exatos ${limit} itens.
      - Retorne os dados em Português do Brasil.
      - Para o campo citationName, use o formato de referência bibliográfica (SOBRENOME, Nome).
      
      Se o autor não for encontrado ou não for uma figura literária reconhecida, retorne dados vazios ou null no JSON.`;
    }
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: promptContent,
      config: {
        responseMimeType: "application/json",
        responseSchema: authorSchema,
        temperature: 0.3, // Low temperature for factual accuracy
      },
    });

    const text = response.text;
    if (!text) return null;

    const data = JSON.parse(text) as AuthorData;
    
    // Salvar no cache
    setCachedAuthor(authorName, limit, data);
    
    return data;
  } catch (error) {
    console.error("Erro ao buscar bibliografia:", error);
    const msg = (error as Error)?.message || "";
    if (msg.includes("API key not valid") || msg.includes("API_KEY_INVALID")) {
      throw new Error("Chave da API Gemini inválida. Atualize VITE_GEMINI_API_KEY no .env.local e reinicie o servidor.");
    }
    if (msg.includes("PERMISSION_DENIED")) {
      throw new Error("Permissão negada na API Gemini. Verifique restrições de referer/origem da sua chave.");
    }
    throw new Error("Falha ao consultar o catálogo literário.");
  }
};