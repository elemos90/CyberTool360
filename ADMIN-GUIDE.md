# 👨‍💼 Guia do Painel Admin - CyberTool360

## 📋 Visão Geral

O Painel Admin é a interface de gestão completa do CyberTool360, permitindo controle total sobre apps, categorias, usuários e métricas.

---

## 🔐 Acesso

**URL**: http://localhost:3001/admin

**Requisitos**: Role `ADMIN` ou `MANAGER`

```
Admin: admin@cycode.net / Trocar123!
```

---

## 🎯 Funcionalidades Implementadas

### ✅ 1. Gestão de Apps

#### Ver Todos os Apps
- Lista completa de apps cadastrados
- Informações: Nome, Categoria, openMode, ícone
- Status ativo/inativo visível

#### Criar Novo App
**Botão**: `+ Nova App`

**Campos**:
- ✅ Nome * (obrigatório)
- ✅ Slug * (auto-gerado, URL-friendly)
- ✅ Descrição (opcional)
- ✅ URL * (obrigatório, validado)
- ✅ Modo de Abertura * (INTERNAL/EXTERNAL/SMART)
- ✅ Allowlist de Domínios (CSV, condicional)
- ✅ Categoria * (seleção)
- ✅ Ícone (Lucide, padrão: Box)
- ✅ Tags (CSV, opcional)
- ✅ Ativo (switch, padrão: true)

**Validações**:
- Nome e URL obrigatórios
- URL deve ser válida (https://)
- Slug único
- Allowlist obrigatória se openMode = INTERNAL

#### Editar App
**Botão**: ✏️ (Pencil)

**Funcionalidades**:
- ✅ Editar todos os campos (exceto slug)
- ✅ Slug é read-only após criação
- ✅ Mesmas validações da criação
- ✅ Botão "Deletar" destacado

#### Deletar App
**Botão**: 🗑️ (Trash)

**Proteção**:
- ✅ Confirmação obrigatória
- ✅ Apenas ADMIN pode deletar
- ✅ Deleta em cascata (pins, metrics)

---

### ✅ 2. Gestão de Categorias

#### Ver Todas as Categorias
- Lista completa de categorias
- Contador de apps por categoria
- Ícone visual de cada categoria

#### Criar Nova Categoria
**Botão**: `+ Nova Categoria`

**Campos**:
- ✅ Nome * (obrigatório)
- ✅ Slug * (auto-gerado)
- ✅ Ícone (Lucide, padrão: Folder)

**Dialog Modal**: Formulário elegante

#### Editar Categoria
**Botão**: ✏️ (Pencil)

**Funcionalidades**:
- ✅ Editar nome e ícone
- ✅ Slug é read-only
- ✅ Mesmo dialog modal

#### Deletar Categoria
**Botão**: 🗑️ (Trash)

**Proteção**:
- ✅ Confirmação obrigatória
- ✅ Apenas ADMIN pode deletar
- ✅ Deleta apps em cascata (cuidado!)

---

### ✅ 3. Métricas (ADMIN only)

#### Dashboard
**Acesso**: Tab "Métricas"

**Cards de Resumo**:
- 📊 Total de Aberturas
- 👥 Utilizadores Únicos
- 📱 Apps Ativos

**Gráfico**:
- 📈 Top Apps (Recharts)
- ⏱️ Filtro por período (7 ou 30 dias)
- 📊 Visualização em barras

**Dados exibidos**:
- Nome do app
- Número de aberturas
- Ranking automático

---

### ✅ 4. Utilizadores (Em desenvolvimento)

#### Status
- 🚧 Funcionalidade planejada
- 👥 Gestão de roles
- 🔐 Permissões granulares

**Próximas features**:
- CRUD de usuários
- Atribuição de roles (ADMIN/MANAGER/USER)
- Histórico de atividades
- Reset de senhas

---

## 🎛️ Controles do Viewer Interno

Quando um app é aberto via `/internal/[slug]`:

### Topbar Completa

```
[◀ Voltar] [⌂ Home] [⟳ Recarregar] [↗ Nova aba] | App Name | [Viewport ▼] [⛶ Tela cheia]
```

#### ✅ Botões Implementados

| Botão | Função | Status |
|-------|--------|--------|
| ◀ Voltar | `history.back()` | ✅ Funcional |
| ⌂ Home | `location.href='/'` | ✅ Funcional |
| ⟳ Recarregar | Reload iframe | ✅ Funcional |
| ↗ Nova aba | `window.open(url)` | ✅ Funcional |
| Viewport ▼ | Dropdown selector | ✅ Funcional |
| ⛶ Tela cheia | `requestFullscreen()` | ✅ Funcional |

#### Viewports Disponíveis

| Viewport | Largura | Uso |
|----------|---------|-----|
| Desktop | 100% | Tela completa |
| iPhone (414px) | 414px | Mobile test |
| Tablet (768px) | 768px | Tablet test |
| Laptop (1024px) | 1024px | Laptop test |
| Desktop (1440px) | 1440px | HD screen |

#### Atalhos de Teclado

| Tecla | Ação |
|-------|------|
| `F5`, `Ctrl+R` | Recarregar iframe |
| `Esc` | Voltar (se não fullscreen) |
| `F11` | Toggle fullscreen |

---

## 🔒 Segurança

### CSP Dinâmica

Cada app INTERNAL recebe CSP customizada:

```http
Content-Security-Policy: 
  default-src 'self';
  frame-src 'self' https://dominio1.com https://dominio2.com;
  ...
```

### Iframe Sandbox

```html
<iframe 
  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
  referrerpolicy="no-referrer"
  src="...">
</iframe>
```

### Permissões RBAC

| Ação | USER | MANAGER | ADMIN |
|------|------|---------|-------|
| Ver apps | ✅ | ✅ | ✅ |
| Abrir apps | ✅ | ✅ | ✅ |
| Criar app | ❌ | ✅ | ✅ |
| Editar app | ❌ | ✅ | ✅ |
| Deletar app | ❌ | ❌ | ✅ |
| Ver métricas | ❌ | ❌ | ✅ |
| Gerir users | ❌ | ❌ | ✅ |

---

## 🎨 UI/UX

### Design
- ✅ Interface moderna e limpa
- ✅ Dark/Light mode suportado
- ✅ Responsive (mobile-first)
- ✅ Animações suaves (Framer Motion)

### Feedback
- ✅ Toasts de sucesso/erro
- ✅ Loading states
- ✅ Confirmações de ações destrutivas
- ✅ Validações em tempo real

### Componentes
- ✅ shadcn/ui (Radix UI + Tailwind)
- ✅ Lucide Icons
- ✅ Recharts para gráficos
- ✅ Dialogs modais
- ✅ Forms validados

---

## 📝 Fluxos Completos

### Criar App Completo

```
1. Admin → Painel Admin
2. Clique "Apps" tab
3. Clique "+ Nova App"
4. Preenche formulário:
   - Nome: "Portal RH"
   - Slug: auto-gerado "portal-rh"
   - URL: "https://rh.empresa.com"
   - openMode: INTERNAL
   - allowlist: "rh.empresa.com,api.empresa.com"
   - Categoria: "Produtividade"
   - Ícone: "Users"
   - Tags: "rh,pessoal"
   - Ativo: true
5. Clique "Criar App"
6. Toast: "App criado com sucesso!"
7. Redirecionado para /admin
8. App aparece na lista
9. Usuários veem no launcher
```

### Editar App Existente

```
1. Admin → Painel Admin → Apps
2. Clique ✏️ no app desejado
3. Rota: /admin/apps/[slug]
4. Edita campos necessários
5. Clique "Salvar Alterações"
6. Toast: "App atualizado!"
7. Volta para /admin
8. Mudanças refletidas imediatamente
```

### Criar Categoria

```
1. Admin → Painel Admin → Categorias
2. Clique "+ Nova Categoria"
3. Dialog abre
4. Preenche:
   - Nome: "Recursos Humanos"
   - Slug: auto-gerado "recursos-humanos"
   - Ícone: "Users"
5. Clique "Salvar"
6. Dialog fecha
7. Categoria aparece na lista
8. Disponível para apps
```

### Ver Métricas

```
1. Admin → Painel Admin → Métricas
2. Visualiza cards:
   - Total de aberturas
   - Usuários únicos
   - Apps ativos
3. Ve gráfico Top Apps
4. Filtra por período (7/30 dias)
5. Analisa dados
```

---

## 🛠️ Troubleshooting

### App não aparece no launcher

**Verificar**:
1. ✅ App está ativo? (`active: true`)
2. ✅ Categoria existe?
3. ✅ Banco de dados atualizado?
4. ✅ Cache do navegador limpo?

### Erro ao criar app

**Causas comuns**:
1. ❌ Slug duplicado
2. ❌ URL inválida
3. ❌ Categoria não selecionada
4. ❌ AllowlistINCORRECTA para INTERNAL

### Dialog não abre

**Soluções**:
1. Verificar console do navegador
2. Limpar cache
3. Restart do dev server
4. Verificar se Dialog component existe

### Gráfico não carrega

**Verificar**:
1. Existem métricas no banco?
2. Período selecionado tem dados?
3. Apps foram abertos?
4. Console tem erros?

---

## 🔄 Manutenção

### Backup Regular

```bash
# Export database
mysqldump cybertool360 > backup.sql

# Backup específico
mysqldump cybertool360 App Category > apps_backup.sql
```

### Limpeza de Métricas

```sql
-- Deletar métricas antigas (> 90 dias)
DELETE FROM Metric 
WHERE openedAt < DATE_SUB(NOW(), INTERVAL 90 DAY);
```

### Reordenar Apps

```sql
-- Atualizar ordem de exibição
UPDATE App SET `order` = 1 WHERE slug = 'app-importante';
UPDATE App SET `order` = 2 WHERE slug = 'app-secundario';
```

---

## 📚 Documentação Relacionada

- **[SECURITY.md](./SECURITY.md)** - Sistema de segurança CSP
- **[USAGE-GUIDE.md](./USAGE-GUIDE.md)** - Guia de uso geral
- **[README.md](./README.md)** - Documentação completa
- **[API docs](./API.md)** - Endpoints da API (em breve)

---

## ✅ Checklist Admin

### Diário
- [ ] Verificar apps ativos
- [ ] Revisar métricas do dia
- [ ] Monitorar erros (console)

### Semanal
- [ ] Analisar top apps
- [ ] Revisar usuários ativos
- [ ] Atualizar apps obsoletos

### Mensal
- [ ] Backup completo
- [ ] Limpeza de métricas antigas
- [ ] Auditoria de segurança
- [ ] Review de permissões

---

## 🎯 Próximas Features

### Roadmap Q1 2025

- [ ] **Utilizadores**
  - CRUD completo
  - Gestão de roles
  - Histórico de atividades
  
- [ ] **Relatórios**
  - Export PDF/CSV
  - Agendamento de relatórios
  - Dashboards customizados

- [ ] **Logs**
  - Audit logs
  - Rastreamento de mudanças
  - Alertas automáticos

- [ ] **Bulk Operations**
  - Importação CSV
  - Edição em massa
  - Ações batch

---

**Desenvolvido com ❤️ pela CyberCode360**

_Versão: 2.0.0 - Admin Completo_
