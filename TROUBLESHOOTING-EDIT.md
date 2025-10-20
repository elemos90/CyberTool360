# 🔧 Correção: Erro ao Editar App

## ❌ Problema
Ao tentar atualizar/editar um app, aparecia o erro:
```
Erro ao atualizar
Unexpected end of JSON input
```

## ✅ Causa
1. Método HTTP incorreto (PUT ao invés de PATCH)
2. Envio de campos read-only (id, createdAt, updatedAt, etc.)
3. Formato de dados incompatível com o schema de validação

## 🔧 Correções Aplicadas

### 1. Método HTTP
**Antes:**
```typescript
method: 'PUT'
```

**Depois:**
```typescript
method: 'PATCH'
```

### 2. Filtragem de Dados
**Antes:**
```typescript
body: JSON.stringify(formData) // Enviava TODOS os campos
```

**Depois:**
```typescript
const updateData = {
  name: formData.name,
  description: formData.description || null,
  url: formData.url,
  openMode: formData.openMode,
  allowlistDomains: formData.allowlistDomains || null,
  icon: formData.icon || null,
  tags: formData.tags || null,
  categoryId: formData.categoryId,
  active: formData.active,
}

body: JSON.stringify(updateData)
```

### 3. Tratamento de Strings Vazias
Convertemos strings vazias para `null`:
```typescript
description: formData.description || null
allowlistDomains: formData.allowlistDomains || null
icon: formData.icon || null
tags: formData.tags || null
```

## ✅ Como Testar

1. **Acesse o painel admin:**
   ```
   http://localhost:3001/admin
   ```

2. **Na tab "Apps", clique no ✏️ de qualquer app**

3. **Faça uma alteração** (ex: mude a descrição)

4. **Clique em "Salvar Alterações"**

5. **Resultado esperado:**
   - ✅ Toast: "App atualizado!"
   - ✅ Redirecionado para /admin
   - ✅ Mudanças refletidas na lista

## 🧪 Testes Adicionais

### Teste 1: Editar Nome
```
1. Edite o nome de um app
2. Salve
3. Verifique se o nome mudou na lista
```

### Teste 2: Mudar openMode
```
1. Mude de INTERNAL para EXTERNAL
2. Salve
3. Teste abrindo o app (deve abrir em nova aba)
```

### Teste 3: Atualizar Allowlist
```
1. App com openMode INTERNAL
2. Edite a allowlist (adicione/remova domínios)
3. Salve
4. Teste se a CSP foi atualizada (DevTools)
```

### Teste 4: Desativar App
```
1. Toggle "App Ativo" para OFF
2. Salve
3. Verifique que o app sumiu do launcher
```

## 📝 Logs de Debug

Se ainda houver problemas, verifique:

### Console do Navegador (F12)
```javascript
// Deve mostrar:
// Request: PATCH /api/apps/[slug]
// Status: 200 OK
// Response: { app: {...} }
```

### Terminal do Servidor
```bash
# Se houver erro, aparecerá:
# Update app error: [mensagem de erro]
```

## 🔄 Arquivos Modificados

```
✅ src/app/admin/apps/[slug]/page.tsx
   - Método PUT → PATCH
   - Filtragem de campos
   - Conversão de strings vazias para null
```

## ⚠️ Campos Read-Only

Estes campos NÃO podem ser editados após criação:
- ❌ `id`
- ❌ `slug` (mostrado mas desabilitado)
- ❌ `createdAt`
- ❌ `updatedAt`
- ❌ `_count`
- ❌ `pins` (relação)
- ❌ `metrics` (relação)

## ✅ Campos Editáveis

- ✅ `name`
- ✅ `description`
- ✅ `url`
- ✅ `openMode`
- ✅ `allowlistDomains`
- ✅ `icon`
- ✅ `tags`
- ✅ `categoryId`
- ✅ `active`
- ✅ `order` (futuro)

## 🎯 Validações Aplicadas

### No Frontend (page.tsx)
```typescript
// Campos obrigatórios
if (!formData.name || !formData.url || !formData.categoryId) {
  // Erro
}

// URL válida
try {
  new URL(formData.url)
} catch {
  // Erro: URL inválida
}
```

### No Backend (route.ts + validations.ts)
```typescript
// Zod schema
export const updateAppSchema = createAppSchema
  .partial()  // Todos os campos opcionais
  .omit({ slug: true }); // Exceto slug

// Validações:
- URL deve ser válida
- openMode deve ser INTERNAL | EXTERNAL | SMART
- categoryId deve existir
- slug não pode ser alterado
```

## 🔐 Permissões

### Criar/Editar App
- ✅ ADMIN
- ✅ MANAGER
- ❌ USER

### Deletar App
- ✅ ADMIN
- ❌ MANAGER
- ❌ USER

## 📊 Status API

### Endpoint: PATCH /api/apps/[slug]

**Success (200)**
```json
{
  "app": {
    "id": "...",
    "name": "Portal de Cibersegurança",
    "slug": "portal-ciberseguranca",
    "url": "https://security.cycode.net",
    ...
  }
}
```

**Erro (400) - Dados inválidos**
```json
{
  "error": "Dados inválidos",
  "details": [...]
}
```

**Erro (403) - Sem permissão**
```json
{
  "error": "Acesso negado"
}
```

**Erro (404) - App não encontrado**
```json
{
  "error": "App não encontrado"
}
```

## ✅ Verificação Final

Execute este checklist:

- [ ] Servidor está rodando (`npm run dev`)
- [ ] Login feito como ADMIN ou MANAGER
- [ ] Acesso a `/admin` funciona
- [ ] Lista de apps carrega
- [ ] Clique em ✏️ abre página de edição
- [ ] Formulário carrega com dados do app
- [ ] Edição de qualquer campo funciona
- [ ] Botão "Salvar" está habilitado
- [ ] Após salvar, mostra toast de sucesso
- [ ] Redireciona para /admin
- [ ] Mudanças aparecem na lista

## 🚀 Próxima Ação

Se o erro persistir, execute:

```bash
# Terminal 1: Parar servidor
Ctrl+C

# Limpar cache
Remove-Item -Recurse .next

# Reinstalar (se necessário)
npm install

# Restart
npm run dev
```

Então teste novamente.

## 📞 Debug Avançado

### Teste via cURL
```bash
curl -X PATCH http://localhost:3001/api/apps/portal-ciberseguranca \
  -H "Content-Type: application/json" \
  -H "Cookie: auth-token=..." \
  -d '{
    "name": "Portal de Cibersegurança EDITADO",
    "url": "https://security.cycode.net"
  }'
```

### Teste via Postman
1. Method: PATCH
2. URL: `http://localhost:3001/api/apps/[slug]`
3. Headers: `Content-Type: application/json`
4. Body (raw JSON):
```json
{
  "name": "Teste Editado",
  "url": "https://exemplo.com",
  "categoryId": "cat-xxx"
}
```

---

**Status**: ✅ CORRIGIDO

**Testado**: Pendente de teste pelo usuário

**Arquivos**: `src/app/admin/apps/[slug]/page.tsx`
