# 🔐 Sistema de Segurança CyberTool360

## Visão Geral

O CyberTool360 implementa um sistema de segurança robusto baseado em **Content-Security-Policy (CSP) dinâmica** e **iframe sandbox**, garantindo que apenas domínios autorizados possam ser carregados internamente.

---

## 🎯 Modos de Abertura (OpenMode)

Cada app pode ser configurado com um dos 3 modos:

### 1. **INTERNAL** - Sempre Interno
- ✅ Abre sempre no viewer interno com iframe
- ✅ Requer `allowlistDomains` configurado
- ✅ Aplica CSP restritiva por app
- ✅ Sandbox com políticas de segurança

**Exemplo de uso**: Apps internos da empresa (portais, dashboards privados)

```typescript
{
  openMode: 'INTERNAL',
  allowlistDomains: 'portal.cycode.net,dashboard.cycode.net'
}
```

### 2. **EXTERNAL** - Sempre Externa
- ✅ Abre sempre em nova aba do navegador
- ✅ Não carrega no iframe (mais seguro para sites não confiáveis)
- ✅ Não requer allowlist
- ✅ Não aplica CSP customizada

**Exemplo de uso**: Sites públicos, ferramentas externas (GitHub, Google, etc.)

```typescript
{
  openMode: 'EXTERNAL',
  allowlistDomains: '' // não necessário
}
```

### 3. **SMART** - Inteligente
- ✅ Se `allowlistDomains` estiver definido → abre INTERNO
- ✅ Se `allowlistDomains` estiver vazio → abre EXTERNO
- ✅ Melhor dos dois mundos: flexibilidade + segurança

**Exemplo de uso**: Apps que podem ser internos ou externos conforme configuração

```typescript
{
  openMode: 'SMART',
  allowlistDomains: 'app.exemplo.com' // interno
}
// ou
{
  openMode: 'SMART',
  allowlistDomains: '' // externo
}
```

---

## 🛡️ Content-Security-Policy (CSP)

### CSP Dinâmica por App

Cada app com modo INTERNAL ou SMART (com allowlist) recebe uma CSP customizada:

```http
Content-Security-Policy: 
  default-src 'self';
  base-uri 'self';
  frame-ancestors 'none';
  object-src 'none';
  img-src 'self' data: https:;
  style-src 'self' 'unsafe-inline';
  script-src 'self';
  connect-src 'self' https:;
  frame-src 'self' https://dominio-autorizado.com https://outro-dominio.com;
```

### Diretivas Explicadas

| Diretiva | Valor | Propósito |
|----------|-------|-----------|
| `default-src` | `'self'` | Bloqueia tudo exceto origem própria |
| `frame-src` | Allowlist dinâmica | Permite apenas domínios autorizados no iframe |
| `frame-ancestors` | `'none'` | Impede que a página seja emoldurada (anti-clickjacking) |
| `object-src` | `'none'` | Bloqueia Flash, Java, etc. |
| `script-src` | `'self'` | Apenas scripts da própria origem |
| `img-src` | `'self' data: https:` | Imagens de qualquer HTTPS + data URIs |
| `style-src` | `'self' 'unsafe-inline'` | Estilos inline permitidos (necessário para UI) |

---

## 🔒 Iframe Sandbox

Todos os iframes usam a propriedade `sandbox` com políticas restritivas:

```html
<iframe 
  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
  referrerpolicy="no-referrer"
  src="...">
</iframe>
```

### Políticas do Sandbox

| Política | Descrição |
|----------|-----------|
| `allow-scripts` | Permite JavaScript (necessário para apps funcionarem) |
| `allow-same-origin` | Permite que o iframe acesse sua própria origem |
| `allow-forms` | Permite submissão de formulários |
| `allow-popups` | Permite popups (para OAuth, downloads, etc.) |
| `allow-popups-to-escape-sandbox` | Popups abrem sem sandbox (para fluxos de autenticação) |

**Políticas NÃO incluídas** (por segurança):
- ❌ `allow-top-navigation` - Impede que iframe redirecione a página principal
- ❌ `allow-modals` - Impede alerts/confirms do iframe
- ❌ `allow-downloads` - Bloqueia downloads automáticos

---

## 🚀 Fluxo de Funcionamento

### 1. Usuário clica no app

```
Launcher → /internal/[slug]
```

### 2. Route Handler valida

```typescript
// src/app/internal/[slug]/route.ts

// Busca app no banco
const app = await prisma.app.findUnique({ where: { slug } });

// Valida se está ativo
if (!app || !app.active) return 404;

// Decide modo de abertura
const isInternal = 
  app.openMode === 'INTERNAL' || 
  (app.openMode === 'SMART' && !!app.allowlistDomains);

// Se EXTERNAL, redireciona
if (!isInternal) {
  return redirect(app.url); // nova aba
}
```

### 3. Constrói CSP dinâmica

```typescript
// Converte allowlist CSV em lista de domínios
const allowlist = 'app1.com,app2.com,https://app3.com';

// Normaliza domínios
const frameSrc = buildFrameSrc(allowlist);
// → "'self' https://app1.com https://app2.com https://app3.com"

// Monta CSP completa
const csp = buildCSP(frameSrc);
```

### 4. Retorna HTML com CSP

```html
<!doctype html>
<html>
<head>
  <meta http-equiv="Content-Security-Policy" content="[CSP]">
</head>
<body>
  <iframe sandbox="..." src="..."></iframe>
</body>
</html>
```

### 5. Browser aplica políticas

- ✅ CSP bloqueia domínios não autorizados
- ✅ Sandbox restringe comportamentos perigosos
- ✅ Referrer-Policy protege privacidade
- ✅ X-Frame-Options impede clickjacking

---

## 🎨 Interface do Viewer

O viewer interno (`/internal/[slug]`) oferece:

### Topbar com Controles

```
[◀ Voltar] [⌂ Home] [⟳ Recarregar] [↗ Nova aba] | App Name | [Viewport] [⛶ Tela cheia]
```

**Recursos**:
- ✅ Navegação rápida (voltar, home)
- ✅ Recarregar iframe (F5 também funciona)
- ✅ Abrir em nova aba (fallback)
- ✅ Seletor de viewport (Desktop, iPhone, Tablet, Laptop)
- ✅ Modo tela cheia (F11 ou botão)

### Viewports Disponíveis

| Viewport | Largura | Uso |
|----------|---------|-----|
| Desktop | 100% | Tela cheia |
| iPhone | 414px | Teste mobile |
| Tablet | 768px | Teste tablet |
| Laptop | 1024px | Laptops padrão |
| Desktop HD | 1440px | Monitores grandes |

### Atalhos de Teclado

| Tecla | Ação |
|-------|------|
| `F5` ou `Ctrl+R` | Recarregar iframe |
| `Esc` | Voltar (se não em fullscreen) |
| `F11` | Toggle fullscreen |

---

## 📊 Métricas e Tracking

Cada abertura de app é registrada automaticamente:

```typescript
await prisma.metric.create({
  data: { 
    appId: app.id,
    userAgent: 'Mozilla/5.0...',
    referrer: 'https://...',
  }
});
```

**Dados coletados**:
- App aberto
- Data/hora
- User agent (navegador)
- Referrer (de onde veio)
- Usuário (se autenticado)

**Privacidade**:
- ❌ Não coleta IPs
- ❌ Não coleta dados pessoais
- ✅ Apenas métricas agregadas

---

## 🔧 Configuração de Apps

### Via Admin Panel

1. Acesse `/admin`
2. Clique em "Novo App"
3. Configure:
   - **Open Mode**: INTERNAL / EXTERNAL / SMART
   - **Allowlist Domains**: Lista CSV de domínios

### Via API

```typescript
POST /api/apps
{
  "name": "Portal Interno",
  "slug": "portal",
  "url": "https://portal.cycode.net",
  "openMode": "INTERNAL",
  "allowlistDomains": "portal.cycode.net,api.cycode.net",
  "categoryId": "cat-xxx"
}
```

### Via Prisma (seed)

```typescript
await prisma.app.create({
  data: {
    name: 'Portal',
    slug: 'portal',
    url: 'https://portal.cycode.net',
    openMode: 'INTERNAL',
    allowlistDomains: 'portal.cycode.net',
    categoryId: '...',
  }
});
```

---

## 🧪 Testando Segurança

### 1. Teste de CSP

Abra `/internal/app-teste` e verifique no DevTools:

```javascript
// Console → Network → Headers
Content-Security-Policy: default-src 'self'; frame-src 'self' https://permitido.com;
```

### 2. Teste de Domínio Bloqueado

Configure um app com:
```
openMode: INTERNAL
allowlistDomains: "exemplo.com"
url: "https://naopermitido.com"
```

**Resultado esperado**: Erro de CSP no console

### 3. Teste de Sandbox

Tente executar no iframe:
```javascript
// Deve falhar: redirecionar parent
top.location.href = 'https://malicioso.com'; // ❌ Bloqueado

// Deve funcionar: popup normal
window.open('https://google.com'); // ✅ Permitido
```

---

## 🚨 Troubleshooting

### App não carrega no iframe

**Causa**: Domínio não está na allowlist

**Solução**:
1. Verifique a allowlist do app
2. Adicione o domínio correto
3. Inclua todos os subdomínios necessários

Exemplo:
```
app.exemplo.com → adicione: app.exemplo.com
```

### Erro "Refused to frame"

**Causa**: Site externo bloqueia ser emoldurado (`X-Frame-Options`)

**Solução**:
1. Mude `openMode` para `EXTERNAL`
2. Site abrirá em nova aba automaticamente

### CSP bloqueia recursos

**Causa**: Recursos de domínios não autorizados (CDN, fontes, etc.)

**Solução**:
1. Adicione os domínios necessários na allowlist
2. Exemplo: `cdn.exemplo.com,fonts.googleapis.com`

### Autenticação OAuth não funciona

**Causa**: Popups bloqueados ou sandbox muito restritivo

**Solução**:
1. Já incluímos `allow-popups-to-escape-sandbox`
2. Verifique se o navegador não está bloqueando popups
3. Se necessário, use `openMode: EXTERNAL`

---

## 📚 Referências

### Documentação Oficial

- [MDN: Content-Security-Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP)
- [MDN: Iframe Sandbox](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe#attr-sandbox)
- [OWASP: Clickjacking Defense](https://cheatsheetseries.owasp.org/cheatsheets/Clickjacking_Defense_Cheat_Sheet.html)

### Ferramentas

- [CSP Evaluator](https://csp-evaluator.withgoogle.com/) - Valida CSP
- [SecurityHeaders.com](https://securityheaders.com/) - Testa headers
- Chrome DevTools → Console - Mostra violações de CSP

---

## ✅ Checklist de Segurança

Antes de adicionar um novo app interno:

- [ ] URL é HTTPS (nunca HTTP)
- [ ] Domínio está na allowlist
- [ ] `openMode` está correto (INTERNAL/EXTERNAL/SMART)
- [ ] Testado no viewer interno
- [ ] Sem erros de CSP no console
- [ ] Autenticação funciona (se aplicável)
- [ ] App é de fonte confiável
- [ ] Revisado por ADMIN

---

## 🔐 Boas Práticas

### DO ✅

- ✅ Use INTERNAL apenas para apps confiáveis da empresa
- ✅ Seja específico na allowlist (evite wildcards)
- ✅ Use EXTERNAL para sites públicos/não confiáveis
- ✅ Teste sempre em diferentes navegadores
- ✅ Revise logs de métricas regularmente

### DON'T ❌

- ❌ Não adicione domínios desnecessários na allowlist
- ❌ Não use INTERNAL para sites não confiáveis
- ❌ Não desative CSP ou sandbox
- ❌ Não exponha apps internos publicamente
- ❌ Não ignore erros de CSP no console

---

**Desenvolvido com ❤️ e segurança pela CyberCode360**

_Última atualização: v2.0.0 - Sistema de CSP Dinâmica_
