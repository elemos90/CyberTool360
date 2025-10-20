# 🎯 Guia Rápido de Uso - CyberTool360

## 🚀 Como Usar o Sistema de Apps Seguros

### 1. Acessar a Aplicação

```
http://localhost:3001
```

**Login**: `admin@cycode.net`  
**Senha**: `Trocar123!`

---

## 📱 Navegar entre Apps

### No Launcher (Home)

- **Clique no card** → Abre app interno com viewer seguro
- **Menu (⋮)** → Opções:
  - ✅ Abrir
  - ✅ Abrir em nova aba
  - ✅ Adicionar/Remover favorito
  - ✅ Copiar link

### Pesquisa e Filtros

- **Barra de pesquisa** → Busca em tempo real
- **Abas de categorias** → Filtra por categoria
- **⭐ Favoritos** → Mostra apps favoritados

---

## 🔐 Viewer Interno Seguro

Quando você clica em um app, ele abre em: `/internal/[slug]`

### Controles Disponíveis

**Topbar**:
```
[◀ Voltar] [⌂ Home] [⟳ Recarregar] [↗ Nova aba] | Nome do App | [Viewport ▼] [⛶]
```

### Ações

| Botão | Ação | Atalho |
|-------|------|--------|
| ◀ Voltar | Volta para launcher | Esc |
| ⌂ Home | Vai para home | - |
| ⟳ Recarregar | Atualiza iframe | F5, Ctrl+R |
| ↗ Nova aba | Abre app externamente | - |
| Viewport ▼ | Muda tamanho da janela | - |
| ⛶ Tela cheia | Toggle fullscreen | F11 |

### Viewports

- **Desktop** (100%) - Tela cheia
- **iPhone** (414px) - Teste mobile
- **Tablet** (768px) - Teste tablet
- **Laptop** (1024px) - Laptop padrão
- **Desktop HD** (1440px) - Monitor grande

---

## 👨‍💼 Gerenciar Apps (Admin)

### Acessar Admin Panel

```
http://localhost:3001/admin
```

(Requer role ADMIN)

### Criar Novo App

1. Clique em **"+ Novo App"**
2. Preencha o formulário:

```typescript
{
  name: "Nome do App",
  slug: "nome-app", // URL-friendly
  description: "Descrição curta",
  url: "https://exemplo.com",
  openMode: "INTERNAL" | "EXTERNAL" | "SMART",
  allowlistDomains: "exemplo.com,api.exemplo.com", // CSV
  categoryId: "...", // Selecione categoria
  icon: "Shield", // Nome do ícone Lucide
  tags: "tag1,tag2", // CSV opcional
  active: true
}
```

### Modos de Abertura

#### INTERNAL (Sempre Interno)
```typescript
{
  openMode: "INTERNAL",
  allowlistDomains: "app.empresa.com"
}
```
- ✅ Abre sempre no viewer interno
- ✅ CSP restritiva aplicada
- ✅ Requer allowlist preenchida

#### EXTERNAL (Sempre Externa)
```typescript
{
  openMode: "EXTERNAL",
  allowlistDomains: "" // não necessário
}
```
- ✅ Abre sempre em nova aba
- ✅ Sem CSP customizada
- ✅ Ideal para sites públicos

#### SMART (Inteligente)
```typescript
{
  openMode: "SMART",
  allowlistDomains: "app.empresa.com" // opcional
}
```
- ✅ Com allowlist → INTERNAL
- ✅ Sem allowlist → EXTERNAL
- ✅ Flexível e seguro

### Editar App

1. Clique no app na lista
2. Edite os campos
3. Salve

### Deletar App

1. Clique em **"Deletar"**
2. Confirme

---

## 🎨 Gerenciar Categorias

### Criar Categoria

```typescript
{
  name: "Nome da Categoria",
  slug: "nome-categoria",
  icon: "Code", // Lucide icon
  order: 1 // ordem de exibição
}
```

### Ícones Disponíveis

Qualquer ícone do [Lucide Icons](https://lucide.dev/icons/):

- `Code`, `Database`, `Shield`, `Zap`
- `BookOpen`, `Brain`, `Cloud`, `Lock`
- `Palette`, `Settings`, `Users`, `Globe`
- E 1000+ mais...

---

## ⭐ Favoritar Apps

### Adicionar Favorito

1. **No card do app** → Menu (⋮) → "Adicionar favorito"
2. Ou clique no ícone ⭐

### Ver Favoritos

- Clique na aba **"⭐ Favoritos"** no launcher

### Remover Favorito

- Menu (⋮) → "Remover favorito"
- Ou clique no ⭐ novamente

---

## 📊 Ver Métricas (Admin)

### Dashboard

```
http://localhost:3001/admin
```

**Métricas disponíveis**:
- 📈 Apps mais abertos
- 👥 Usuários ativos
- 📅 Aberturas por período
- 🏆 Top 5 apps

### Filtros

- **Período**: Última semana, mês, ano
- **Categoria**: Filtrar por categoria
- **App específico**: Ver métricas de um app

---

## 🔑 Gerenciar Perfil

### Acessar Perfil

```
http://localhost:3001/profile
```

**Ações disponíveis**:
- ✏️ Editar nome
- 🔐 Trocar senha
- 🖼️ Avatar (Gravatar via email)
- 🚪 Logout

### Trocar Senha

1. Vá em Perfil
2. Clique em "Trocar senha"
3. Digite:
   - Senha atual
   - Nova senha (mín. 8 caracteres)
   - Confirme nova senha
4. Salve

---

## 🔐 Segurança

### CSP (Content-Security-Policy)

Cada app com modo INTERNAL recebe uma CSP customizada baseada na allowlist.

**Exemplo**:
```
App URL: https://portal.empresa.com
Allowlist: portal.empresa.com,api.empresa.com

CSP gerada:
frame-src 'self' https://portal.empresa.com https://api.empresa.com;
```

### Iframe Sandbox

Todos os iframes usam sandbox com políticas seguras:
```html
sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
```

### Headers de Segurança

Todas as respostas incluem:
- `Content-Security-Policy`
- `X-Frame-Options: DENY`
- `Referrer-Policy: no-referrer`
- `X-Content-Type-Options: nosniff`

**Ver mais**: [SECURITY.md](./SECURITY.md)

---

## 🛠️ Troubleshooting

### App não abre no viewer interno

**Causa**: Site bloqueia ser emoldurado

**Solução**: Mude `openMode` para `EXTERNAL`

### Erro de CSP no console

**Causa**: Domínio não está na allowlist

**Solução**: Adicione o domínio necessário

### Autenticação OAuth não funciona

**Causa**: Popups bloqueados

**Solução**: 
1. Permita popups no navegador
2. Ou use `openMode: EXTERNAL`

### App lento/não carrega

**Causa**: Site externo lento ou offline

**Solução**: 
1. Verifique conexão
2. Tente abrir em nova aba (↗)
3. Recarregue (⟳)

---

## 📱 PWA (Progressive Web App)

### Instalar no Celular/Desktop

#### Android/Chrome

1. Abra o app no Chrome
2. Menu (⋮) → "Instalar app"
3. Confirme

#### iOS/Safari

1. Abra o app no Safari
2. Compartilhar → "Adicionar à Tela Inicial"
3. Confirme

#### Desktop (Chrome/Edge)

1. Ícone ⊕ na barra de endereço
2. "Instalar CyberTool360"
3. Confirme

### Recursos Offline

- ✅ Cache de assets estáticos
- ✅ Funciona sem internet (parcial)
- ✅ Service Worker otimizado

---

## 🎨 Personalização

### Tema Dark/Light

- Botão 🌓 no canto superior direito
- Ou use o tema do sistema

### Cores Customizadas

Edite `src/app/globals.css`:

```css
:root {
  --primary: 217 91% 60%;      /* Azul padrão */
  --background: 222 47% 11%;   /* Fundo escuro */
}
```

### Ícones de Apps

Use qualquer ícone do [Lucide](https://lucide.dev/icons/).

Formato: Nome em PascalCase (`Shield`, `Database`, `Code`)

---

## 🔄 Fluxo Completo

```
1. Usuário acessa → http://localhost:3001
2. Login → admin@cycode.net / Trocar123!
3. Launcher → Mostra apps por categoria
4. Clica em app → /internal/[slug]
5. Route Handler valida:
   - App existe?
   - Está ativo?
   - Modo de abertura?
6. Se INTERNAL:
   - Gera CSP dinâmica
   - Renderiza HTML com iframe sandbox
   - Aplica headers de segurança
   - Registra métrica
7. Se EXTERNAL:
   - Redireciona para nova aba
8. Usuário interage com app de forma segura
```

---

## 📞 Ajuda

### Documentação Completa

- [README.md](./README.md) - Visão geral
- [SECURITY.md](./SECURITY.md) - Sistema de segurança
- [DEPLOY.md](./DEPLOY.md) - Como fazer deploy

### Suporte

1. Verifique [CHECKLIST.md](./CHECKLIST.md)
2. Consulte [INDEX.md](./INDEX.md)
3. Abra uma issue no GitHub
4. Contacte: admin@cycode.net

---

## ✅ Checklist de Uso Diário

### Usuário Final
- [ ] Login realizado
- [ ] Apps favoritos configurados
- [ ] Tema preferido selecionado
- [ ] PWA instalado (opcional)

### Admin
- [ ] Apps ativos verificados
- [ ] Allowlists configuradas
- [ ] Métricas revisadas
- [ ] Usuários gerenciados

### Segurança
- [ ] Apenas apps confiáveis em INTERNAL
- [ ] CSP sem erros no console
- [ ] Headers de segurança presentes
- [ ] Logs de acesso monitorados

---

## 🎯 Próximos Passos

1. ✅ Configure seus apps
2. ✅ Personalize categorias
3. ✅ Convide usuários
4. ✅ Monitore métricas
5. ✅ Faça backup regular

---

**Desenvolvido com ❤️ pela CyberCode360**

_Versão: 2.0.0 - Sistema Seguro de Apps_
