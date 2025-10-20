# ✅ Checklist de Verificação - CyberTool360

Use este checklist para verificar se tudo está funcionando corretamente.

## 🔧 Setup Inicial

### Instalação
- [ ] Node.js 18+ instalado
- [ ] MySQL 8+ instalado e rodando
- [ ] Dependências instaladas (`npm install`)
- [ ] `.env` criado e configurado
- [ ] Database criado no MySQL
- [ ] Prisma Client gerado (`npm run prisma:gen`)
- [ ] Migrations executadas (`npm run prisma:migrate`)
- [ ] Seed executado (`npm run db:seed`)

### Verificação do Seed
- [ ] Admin criado (admin@cycode.net)
- [ ] 4 categorias criadas
- [ ] 5 apps de exemplo criados
- [ ] Pins do admin criados

## 🚀 Funcionalidades Core

### Autenticação
- [ ] Página de login acessível (/signin)
- [ ] Página de cadastro acessível (/signup)
- [ ] Login com credenciais demo funciona
- [ ] Logout funciona
- [ ] JWT cookie é criado
- [ ] Redirect após login funciona
- [ ] Redirect de rotas protegidas funciona

### Launcher (Home)
- [ ] Grid de apps carrega
- [ ] Cards de apps aparecem corretamente
- [ ] Ícones dos apps são mostrados
- [ ] Categorias aparecem no topo
- [ ] Pesquisa funciona
- [ ] Filtro por categoria funciona
- [ ] Favoritos aparecem primeiro
- [ ] Hover nos cards funciona
- [ ] Menu ⋯ aparece no hover

### Apps
- [ ] Clicar em app abre janela interna
- [ ] "Abrir em nova aba" funciona
- [ ] "Favoritar" funciona
- [ ] "Remover favorito" funciona
- [ ] "Copiar link" funciona
- [ ] Badge de "Externo" vs "Interno" aparece

### Janela Interna (/app/:slug)
- [ ] Iframe carrega corretamente
- [ ] Botão "Voltar" funciona
- [ ] Botão "Home" funciona
- [ ] Botão "Recarregar" funciona
- [ ] Botão "Nova aba" funciona
- [ ] Seletor de viewport funciona
  - [ ] Desktop
  - [ ] Tablet
  - [ ] Mobile
- [ ] Fullscreen funciona
- [ ] URL inválida mostra erro
- [ ] App EXTERNAL redireciona imediatamente

### Perfil
- [ ] Página de perfil acessível (/profile)
- [ ] Dados do usuário aparecem
- [ ] Avatar/ícone aparece
- [ ] Email, nome, role mostrados

### Admin Panel (/admin)
- [ ] Página só acessível para ADMIN/MANAGER
- [ ] USER é bloqueado
- [ ] Aba "Apps" funciona
- [ ] Aba "Categorias" funciona
- [ ] Aba "Métricas" funciona (ADMIN only)
- [ ] Lista de apps carrega
- [ ] Botão "Editar" funciona
- [ ] Botão "Deletar" funciona (ADMIN only)
- [ ] Gráfico de métricas aparece
- [ ] Filtro de período (7/30 dias) funciona

## 🎨 UI/UX

### Visual
- [ ] Dark mode funciona
- [ ] Light mode funciona
- [ ] Toggle dark/light no header funciona
- [ ] Cores corretas (primary, secondary, accent)
- [ ] Fontes carregam (Inter, Poppins)
- [ ] Ícones Lucide aparecem
- [ ] Animações suaves (Framer Motion)

### Responsividade
- [ ] Mobile (< 640px) - Grid 2 colunas
- [ ] Tablet (640-1024px) - Grid 3-4 colunas
- [ ] Desktop (> 1024px) - Grid 5-6 colunas
- [ ] Header responsivo
- [ ] Menu mobile funciona
- [ ] Pesquisa em mobile funciona

### Acessibilidade
- [ ] Navegação por teclado funciona
- [ ] Focus visible nos elementos
- [ ] Aria-labels presentes
- [ ] Contraste adequado (dark e light)
- [ ] Alt text em imagens
- [ ] Skip links (opcional)

## 🔒 Segurança

### Autenticação
- [ ] Senha é hasheada (bcrypt)
- [ ] JWT em cookie httpOnly
- [ ] Cookie com SameSite=Lax
- [ ] Logout limpa cookie
- [ ] Token expira (7 dias)

### Validação
- [ ] Signup valida email
- [ ] Signup requer senha 8+ chars
- [ ] Login valida credenciais
- [ ] API valida com Zod
- [ ] Erros não expõem info sensível

### Rate Limiting
- [ ] Login limitado (5/15min)
- [ ] Signup limitado (3/15min)
- [ ] IP tracking funciona

### Iframe/CSP
- [ ] Apps INTERNAL usam allowlist
- [ ] Domínios fora da allowlist são bloqueados
- [ ] Sandbox mínimo aplicado
- [ ] javascript: URLs bloqueadas
- [ ] data: URLs bloqueadas

### Headers
- [ ] X-Frame-Options: DENY
- [ ] X-Content-Type-Options: nosniff
- [ ] X-XSS-Protection: 1; mode=block
- [ ] Referrer-Policy configurado

## 📱 PWA

### Manifest
- [ ] /manifest.json acessível
- [ ] Name e short_name corretos
- [ ] Icons definidos (192, 512)
- [ ] theme_color correto
- [ ] display: standalone

### Service Worker
- [ ] /sw.js acessível
- [ ] SW registra sem erros
- [ ] Cache funciona
- [ ] Offline mostra cache
- [ ] API usa network-first

### Instalação
- [ ] Ícone "Instalar" aparece no Chrome
- [ ] App pode ser instalado
- [ ] App instalado abre standalone
- [ ] App instalado funciona offline (parcial)

### DevTools
- [ ] Application → Manifest sem erros
- [ ] Application → Service Workers ativo
- [ ] Lighthouse PWA score alto (>80)

## 📊 Métricas

### Tracking
- [ ] Abrir app registra métrica
- [ ] userId capturado (se logado)
- [ ] userAgent capturado
- [ ] referrer capturado
- [ ] openedAt timestamp correto

### Dashboard
- [ ] Total opens correto
- [ ] Unique users correto
- [ ] Top apps aparecem
- [ ] Gráfico renderiza (Recharts)
- [ ] Filtro 7/30 dias funciona

## ⚡ Performance

### Lighthouse Scores (Target: >= 90)
- [ ] Performance: >= 90
- [ ] Accessibility: >= 90
- [ ] Best Practices: >= 90
- [ ] SEO: >= 90
- [ ] PWA: >= 80

### Loading
- [ ] First Contentful Paint < 1.8s
- [ ] Time to Interactive < 3.8s
- [ ] Speed Index < 3.4s
- [ ] Total Blocking Time < 200ms
- [ ] Largest Contentful Paint < 2.5s
- [ ] Cumulative Layout Shift < 0.1

### Otimizações
- [ ] Images lazy load
- [ ] Icons lazy load
- [ ] Code splitting automático (Next.js)
- [ ] Service Worker cache ativo

## 🗄️ Database

### Prisma
- [ ] Schema válido
- [ ] Migrations aplicadas
- [ ] Client gerado
- [ ] Seed funciona
- [ ] Studio abre (`npm run prisma:studio`)

### Queries
- [ ] Apps list rápido (< 100ms)
- [ ] Categories list rápido
- [ ] Metrics aggregate funciona
- [ ] Joins eficientes (include)
- [ ] Índices aplicados

### Integridade
- [ ] Foreign keys funcionam
- [ ] Cascade deletes funcionam
- [ ] Unique constraints aplicados
- [ ] Default values corretos

## 🔧 DevOps

### Build
- [ ] `npm run build` sem erros
- [ ] `npm run build` sem warnings críticos
- [ ] Build output otimizado
- [ ] Static files gerados

### Lint
- [ ] `npm run lint` sem erros
- [ ] ESLint config correto
- [ ] TypeScript sem erros

### Environment
- [ ] .env não commitado
- [ ] .env.example atualizado
- [ ] Variáveis necessárias documentadas

## 📚 Documentação

### Arquivos
- [ ] README.md completo
- [ ] SETUP.md detalhado
- [ ] QUICKSTART.md conciso
- [ ] DEPLOY.md com opções
- [ ] CONTRIBUTING.md para devs
- [ ] PROJECT_SUMMARY.md informativo

### Code Comments
- [ ] Funções complexas comentadas
- [ ] Types documentados
- [ ] API endpoints documentados

## 🧪 Testes Manuais

### Fluxo Usuário Normal
1. [ ] Acessa /
2. [ ] Não logado - pode ver apps
3. [ ] Clica "Entrar"
4. [ ] Faz login
5. [ ] Volta ao launcher
6. [ ] Pesquisa app
7. [ ] Adiciona favorito
8. [ ] Favorito aparece primeiro
9. [ ] Abre app interno
10. [ ] App carrega no iframe
11. [ ] Testa controles (reload, viewport, etc)
12. [ ] Volta ao launcher
13. [ ] Abre perfil
14. [ ] Faz logout

### Fluxo Manager
1. [ ] Login como manager
2. [ ] Acessa /admin
3. [ ] Cria novo app
4. [ ] Edita app existente
5. [ ] Tenta deletar - bloqueado (ADMIN only)
6. [ ] Cria categoria
7. [ ] Edita categoria

### Fluxo Admin
1. [ ] Login como admin
2. [ ] Acessa /admin
3. [ ] Vê todas as abas
4. [ ] Deleta app
5. [ ] Vê métricas
6. [ ] Filtra por período
7. [ ] Gráfico atualiza

## 🚨 Edge Cases

### Erros
- [ ] URL inválida mostra erro 404
- [ ] App inexistente mostra erro
- [ ] Sem internet mostra offline
- [ ] Token expirado redireciona login
- [ ] Form validation mostra erros

### Boundary Cases
- [ ] Muitos apps (50+) carrega OK
- [ ] Nome app muito longo trunca
- [ ] Descrição longa trunca
- [ ] Sem apps mostra mensagem
- [ ] Sem favoritos OK
- [ ] Categoria vazia OK

## ✅ Critérios de Aceite Final

### Obrigatórios (Must Have)
- [x] Launcher funcional
- [x] Autenticação completa
- [x] RBAC 3 níveis
- [x] Apps CRUD
- [x] Janela interna com iframe
- [x] PWA instalável
- [x] Dark/Light mode
- [x] Responsivo
- [x] Métricas básicas
- [x] Segurança (CSP, sandbox, validation)

### Desejáveis (Should Have)
- [x] Admin panel completo
- [x] Dashboard métricas
- [x] Favoritos
- [x] Pesquisa e filtros
- [x] Documentação completa
- [x] Seed com dados demo

### Nice to Have (Futuro)
- [ ] Drag & drop reorder
- [ ] User management UI
- [ ] Export/import config
- [ ] Web Push notifications
- [ ] SSO/OAuth
- [ ] Tests (unit/e2e)
- [ ] Tauri/Capacitor

## 📝 Notas de Teste

**Data do teste**: _____________

**Testado por**: _____________

**Versão**: 1.0.0

**Ambiente**:
- [ ] Dev (localhost)
- [ ] Staging
- [ ] Production

**Issues encontradas**:

1. _______________________________
2. _______________________________
3. _______________________________

**Status geral**:
- [ ] ✅ Aprovado
- [ ] ⚠️ Aprovado com ressalvas
- [ ] ❌ Requer correções

---

**Assinatura**: _____________  
**Data**: _____________
