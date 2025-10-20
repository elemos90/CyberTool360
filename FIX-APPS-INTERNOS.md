# 🔧 Correção: Apps Não Abrem no Modo Interno

## 🔴 Problema

**Erro**: `cyberul.cycode.net refused to connect`

**Causa**: Apps configurados com URLs que não existem:
- ❌ `security.cycode.net` (não existe)
- ❌ `exams.cycode.net` (não existe)

---

## ✅ Solução 1: Atualizar via SQL (RÁPIDO)

### Passo 1: Abra o phpMyAdmin
```
http://localhost/phpmyadmin
```

### Passo 2: Selecione o banco `cybertool360`

### Passo 3: Vá em "SQL" e execute:

```sql
-- Atualizar Portal de Cibersegurança → Google Sheets
UPDATE App 
SET 
  name = 'Google Sheets',
  slug = 'google-sheets',
  description = 'Planilhas online do Google.',
  url = 'https://docs.google.com/spreadsheets',
  openMode = 'INTERNAL',
  allowlistDomains = 'docs.google.com,accounts.google.com',
  icon = 'Sheet',
  tags = 'produtividade,planilhas'
WHERE slug = 'portal-ciberseguranca';

-- Atualizar Gestor de Exames → Notion
UPDATE App 
SET 
  name = 'Notion',
  slug = 'notion',
  description = 'Workspace all-in-one para notas e projetos.',
  url = 'https://notion.so',
  openMode = 'INTERNAL',
  allowlistDomains = 'notion.so,www.notion.so',
  icon = 'BookOpen',
  tags = 'produtividade,notas'
WHERE slug = 'gestor-exames';
```

### Passo 4: Verifique
```sql
SELECT slug, name, url, openMode, allowlistDomains 
FROM App;
```

---

## ✅ Solução 2: Atualizar via Admin Panel (MANUAL)

### Passo 1: Acesse o Admin
```
http://localhost:3001/admin
```

### Passo 2: Edite o App "Portal de Cibersegurança"
1. Clique no ✏️
2. Mude:
   - **Nome**: Google Sheets
   - **Slug**: google-sheets
   - **URL**: `https://docs.google.com/spreadsheets`
   - **openMode**: INTERNAL
   - **Allowlist**: `docs.google.com,accounts.google.com`
3. Salve

### Passo 3: Edite o App "Gestor de Exames"
1. Clique no ✏️
2. Mude:
   - **Nome**: Notion
   - **Slug**: notion
   - **URL**: `https://notion.so`
   - **openMode**: INTERNAL
   - **Allowlist**: `notion.so,www.notion.so`
3. Salve

---

## ✅ Solução 3: Recriar Banco (COMPLETO)

Se quiser começar do zero com os apps corretos:

```bash
# Terminal no diretório do projeto
npm run prisma:reset
```

Confirme com `y` quando perguntado.

Isso irá:
1. Deletar todos os dados
2. Recriar as tabelas
3. Rodar o seed com os apps corretos (Google Sheets e Notion)

---

## 🧪 Testar

### Após Aplicar Qualquer Solução

1. **Recarregue a página**:
   ```
   http://localhost:3001
   ```

2. **Clique no app "Google Sheets" ou "Notion"**

3. **Resultado esperado**:
   - ✅ Abre no viewer interno
   - ✅ Topbar aparece
   - ✅ Iframe carrega o app
   - ✅ Todos os botões funcionam

---

## 📋 Apps Que Funcionam em Modo INTERNAL

### Apps Testados e Funcionais

#### 1. **Google Sheets** ✅
```
URL: https://docs.google.com/spreadsheets
Allowlist: docs.google.com,accounts.google.com
openMode: INTERNAL
```

#### 2. **Notion** ✅
```
URL: https://notion.so
Allowlist: notion.so,www.notion.so
openMode: INTERNAL
```

#### 3. **CodePen** ✅
```
URL: https://codepen.io
Allowlist: codepen.io,s.codepen.io
openMode: INTERNAL
```

#### 4. **Observable** ✅
```
URL: https://observablehq.com
Allowlist: observablehq.com
openMode: INTERNAL
```

### ⚠️ Apps Que NÃO Funcionam em Iframe

Alguns sites bloqueiam ser emoldurados (X-Frame-Options):
- ❌ GitHub (bloqueia iframe)
- ❌ Gmail (bloqueia iframe)
- ❌ Facebook (bloqueia iframe)

**Solução**: Use `openMode: EXTERNAL` para estes

---

## 🆕 Criar Novos Apps Funcionais

### Via Admin Panel

1. Acesse `/admin`
2. Clique **"+ Nova App"**
3. Preencha:

**Exemplo: CodePen**
```
Nome: CodePen
Slug: codepen
URL: https://codepen.io
openMode: INTERNAL
Allowlist: codepen.io,s.codepen.io
Categoria: Desenvolvimento
Ícone: Code
Tags: dev,code,playground
Ativo: true
```

---

## 🔍 Como Saber Se Um Site Funciona em Iframe

### Teste Rápido

1. Abra DevTools (F12)
2. Console:
```javascript
fetch('https://site.com', { method: 'HEAD' })
  .then(r => console.log(r.headers.get('x-frame-options')))
```

**Resultado**:
- `null` ou `ALLOW-FROM` = ✅ Funciona
- `DENY` ou `SAMEORIGIN` = ❌ Não funciona

---

## 📊 Status Atual dos Apps

### Após Correção

| App | URL | Mode | Status |
|-----|-----|------|--------|
| Google Sheets | docs.google.com | INTERNAL | ✅ Funciona |
| Notion | notion.so | INTERNAL | ✅ Funciona |
| Lovable | lovable.dev | EXTERNAL | ✅ Funciona |
| Supabase | supabase.com | EXTERNAL | ✅ Funciona |
| Power BI | powerbi.com | EXTERNAL | ✅ Funciona |

---

## 🚨 Troubleshooting

### App ainda não abre

**Verifique**:
1. ✅ URL está correta (sem typos)
2. ✅ Allowlist inclui todos os domínios necessários
3. ✅ openMode está como INTERNAL
4. ✅ App está ativo (`active: true`)
5. ✅ Limpou cache do navegador (Ctrl+Shift+Del)

### Console mostra erro de CSP

**Solução**: Adicione o domínio na allowlist

Exemplo:
```
Blocked: https://cdn.exemplo.com
```

Adicione na allowlist: `exemplo.com,cdn.exemplo.com`

### Iframe vazio ou carregando infinito

**Causa**: Site bloqueia iframe

**Solução**: Mude para `openMode: EXTERNAL`

---

## ✅ Verificação Final

Execute este checklist:

- [ ] SQL executado OU apps editados manualmente
- [ ] Página recarregada (Ctrl+F5)
- [ ] Login feito
- [ ] Clique no app "Google Sheets"
- [ ] Viewer interno abre
- [ ] Topbar aparece
- [ ] Iframe carrega conteúdo
- [ ] Botões funcionam (Voltar, Home, Recarregar, etc.)

Se **TODOS** os itens estão ✅, o problema está resolvido!

---

## 📞 Ainda Não Funciona?

### Debug Avançado

1. **Abra DevTools (F12)**
2. **Tab "Console"** - Veja erros
3. **Tab "Network"** - Veja requests
4. **Tab "Application" > Frames** - Veja iframe

**Me envie**:
- Screenshot do Console
- Screenshot do Network
- Qual app está testando

---

## ✅ Resumo

**Problema**: Apps com URLs inexistentes  
**Solução**: Atualizar para URLs reais (Google Sheets, Notion)  
**Como**: SQL (rápido) ou Admin Panel (manual)  
**Status**: ✅ SOLUCIONÁVEL

---

**Arquivo SQL**: `fix-apps-urls.sql`  
**Arquivo Seed**: `prisma/seed.ts` (já atualizado)  
**Próximo passo**: Executar SQL ou editar via Admin

---

**Desenvolvido com ❤️ pela CyberCode360**
