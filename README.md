<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# 📚 Inteligência Bibliográfica

Aplicação web para gerar bibliografias literárias curadas usando IA (Google Gemini). Pesquise por autores e obtenha informações biográficas completas e suas principais obras.

View your app in AI Studio: https://ai.studio/apps/drive/1PG_pTcR6zuM9p617W-6ZwU5vUTIqPKqO

## ✨ Funcionalidades

- 🔍 **Busca Inteligente**: Pesquise autores e receba dados biográficos estruturados
- 📖 **Bibliografia Curada**: Liste as principais obras com descrições, gêneros e editoras
- 💾 **Cache Local**: Resultados salvos localmente para acesso rápido (24h)
- 🕒 **Histórico de Buscas**: Acesse suas últimas 10 pesquisas
- 📥 **Exportação Múltipla**: Exporte em formatos ABNT, APA, BibTeX ou Markdown
- 🔗 **Mesclador de Bibliografias**: Combine múltiplos arquivos `.md` em uma lista consolidada
- ♿ **Acessibilidade**: Modais com focus trap e suporte a teclado (ESC)

## 🚀 Como Executar

**Pré-requisitos:** Node.js 18+

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar API Key do Gemini

Copie o arquivo de exemplo:
```bash
cp .env.example .env.local
```

Edite `.env.local` e adicione sua chave:
```env
VITE_GEMINI_API_KEY=sua_chave_aqui
```

> 💡 Obtenha sua chave em: https://aistudio.google.com/app/apikey

### 3. Executar aplicação
```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

## 🏗️ Tecnologias

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS (utilitários inline)
- **Icons**: Heroicons
- **IA**: Google Generative AI SDK (Gemini 2.5 Flash)

## 📂 Estrutura do Projeto

```
bibliographia/
├── components/          # Componentes React
│   ├── AuthorHeader.tsx
│   ├── BibliographyList.tsx
│   ├── BibliographyMerger.tsx
│   ├── BookCard.tsx
│   ├── ExportMenu.tsx
│   └── SearchBar.tsx
├── hooks/              # Custom React hooks
│   ├── useDebounce.ts
│   └── useFocusTrap.ts
├── services/           # Serviços externos
│   └── geminiService.ts
├── utils/              # Utilitários
│   ├── cache.ts
│   ├── exportFormats.ts
│   └── searchHistory.ts
├── types.ts            # TypeScript interfaces
└── App.tsx             # Componente principal
```

## 📦 Exportação de Bibliografias

O app suporta exportação em 4 formatos:

### 1. **Markdown (.md)**
Documento completo com biografia e obras detalhadas

### 2. **ABNT (.txt)**
Formato brasileiro para referências acadêmicas
```
LISPECTOR, Clarice. **A Paixão Segundo G.H.**. Editora do Autor, 1964.
```

### 3. **APA 7 (.txt)**
Padrão da American Psychological Association
```
Lispector, C. (1964). *A Paixão Segundo G.H.*. Editora do Autor.
```

### 4. **BibTeX (.bib)**
Para uso em LaTeX e gestores de referências
```bibtex
@book{clarice1964_1,
  author = {Clarice Lispector},
  title = {A Paixão Segundo G.H.},
  year = {1964},
  publisher = {Editora do Autor}
}
```

## 🗂️ Mesclador de Bibliografias

1. Clique no ícone de "Mesclar Bibliografias" no header
2. Adicione múltiplos arquivos `.md`
3. O sistema consolida automaticamente:
   - Remove duplicatas
   - Ordena alfabeticamente (pt-BR)
   - Gera arquivo único para download

## 💾 Cache e Histórico

- **Cache**: Resultados salvos por 24h no `localStorage`
- **Histórico**: Últimas 10 buscas acessíveis no dropdown
- **Limpeza**: Use DevTools → Application → Local Storage para limpar manualmente

## 🔒 Segurança

⚠️ **Nota Importante**: A API key é usada no cliente. Para produção, recomenda-se:
- Implementar backend proxy (Express/Next.js API Routes)
- Configurar rate limiting
- Usar variáveis de ambiente do servidor

## 📄 Licença

Este projeto usa o Google Gemini AI. Verifique os [Termos de Serviço do Google AI](https://ai.google.dev/terms) antes de usar em produção.

## 🤝 Contribuindo

Contribuições são bem-vindas! Sugestões de melhoria:
- [ ] Backend proxy para ocultar API key
- [ ] Testes unitários (Vitest)
- [ ] Testes E2E (Playwright)
- [ ] Suporte a mais formatos de exportação (PDF, CSV)
- [ ] Modo dark theme
- [ ] Internacionalização (i18n)
