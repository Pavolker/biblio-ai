# Deploy no Netlify via GitHub

Este guia explica como fazer o deploy do **Inteligência Bibliográfica** no Netlify conectando ao GitHub.

## 📋 Pré-requisitos

- Conta no [GitHub](https://github.com)
- Conta no [Netlify](https://netlify.com)
- Chave da API do Gemini válida

---

## 🚀 Passos para Deploy

### 1. Criar Repositório no GitHub

```bash
# Inicializar repositório Git (se ainda não foi feito)
git init
git add .
git commit -m "Initial commit: Inteligência Bibliográfica v1.0"

# Criar repositório no GitHub e conectar
git remote add origin https://github.com/SEU_USUARIO/NOME_DO_REPO.git
git branch -M main
git push -u origin main
```

### 2. Conectar ao Netlify

1. Acesse [app.netlify.com](https://app.netlify.com)
2. Clique em **"Add new site"** → **"Import an existing project"**
3. Escolha **GitHub** e autorize o acesso
4. Selecione o repositório do projeto
5. Configure o build:
   - **Branch to deploy:** `main`
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Node version:** 18 (já configurado no `netlify.toml`)

### 3. Configurar Variáveis de Ambiente

**IMPORTANTE:** No Netlify, adicione a variável de ambiente:

1. Vá em **Site settings** → **Environment variables**
2. Clique em **Add a variable**
3. Adicione:
   - **Key:** `VITE_GEMINI_API_KEY`
   - **Value:** Sua chave da API do Gemini
   - **Scopes:** Marque "All scopes" ou "Builds" + "Functions"

### 4. Fazer Deploy

Clique em **"Deploy site"**. O Netlify vai:
- Instalar dependências (`npm install`)
- Executar build (`npm run build`)
- Publicar o diretório `dist/`

**URL do site:** Será gerada automaticamente (ex: `https://random-name-123.netlify.app`)

---

## 🔄 Deploys Automáticos

Após a configuração inicial, **qualquer push para `main`** dispara deploy automático:

```bash
git add .
git commit -m "Atualização do app"
git push
```

O Netlify detecta o push e faz rebuild/redeploy automaticamente.

---

## ⚙️ Arquivos de Configuração

### `netlify.toml`
Define comandos de build, diretório de publicação, redirects e cache headers.

### `public/_redirects`
Garante que todas as rotas da SPA redirecionem para `index.html`.

### `.gitignore`
Protege arquivos sensíveis (`.env.local`, `node_modules`, `.netlify`, etc.) de serem commitados.

---

## 🔒 Segurança

- ✅ `.env.local` não é commitado (está no `.gitignore`)
- ✅ Chave da API configurada como variável de ambiente no Netlify
- ⚠️ **Atenção:** A chave ainda é exposta no cliente. Para produção, considere criar um backend proxy.

---

## 🎨 Customizar Domínio

No Netlify:
1. **Site settings** → **Domain management**
2. **Add custom domain**
3. Siga instruções para configurar DNS

---

## 🐛 Troubleshooting

### Build falha com erro de memória
Aumente o limite de memória no `package.json`:
```json
"scripts": {
  "build": "NODE_OPTIONS='--max-old-space-size=4096' vite build"
}
```

### Variáveis de ambiente não funcionam
- Certifique-se de que começam com `VITE_`
- Verifique se estão configuradas no Netlify (não apenas no `.env.local`)
- Refaça o deploy após adicionar variáveis

### Página 404 ao navegar
O arquivo `_redirects` deve estar em `public/_redirects` e será copiado para `dist/` automaticamente no build.

---

## 📦 Build Local de Teste

Antes do deploy, teste o build localmente:

```bash
npm run build
npm run preview
```

Acesse `http://localhost:4173` para ver a versão de produção.

---

## 📝 Checklist Final

- [ ] Repositório no GitHub criado e código commitado
- [ ] Netlify conectado ao repositório
- [ ] `VITE_GEMINI_API_KEY` configurada no Netlify
- [ ] Build local testado (`npm run build && npm run preview`)
- [ ] Deploy realizado com sucesso
- [ ] Site funcionando na URL do Netlify
- [ ] (Opcional) Domínio customizado configurado

---

**Desenvolvido por PVolker | MDH - @Copywriter 2025 - Versão 1.0**
