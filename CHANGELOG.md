# Changelog - CyberTool360

Todas as mudanças notáveis neste projeto serão documentadas aqui.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Semantic Versioning](https://semver.org/lang/pt-BR/).

## [1.0.0] - 2024-01-19

### 🎉 Release Inicial

Primeira versão completa do CyberTool360 - Hub/Launcher de Apps da CyberCode360.

### ✨ Funcionalidades

#### Frontend
- Launcher responsivo com grid estilo smartphone
- Sistema de pesquisa e filtros por categoria
- Favoritos (pins) personalizados por usuário
- Janela interna para apps com iframe sandbox
- Controles de viewport (Desktop/Tablet/Mobile)
- Toggle Dark/Light mode
- Animações suaves com Framer Motion
- Design mobile-first, desktop-friendly

#### Autenticação & Autorização
- Sistema de login/signup completo
- JWT em cookies httpOnly
- RBAC com 3 níveis:
  - `USER` - Acesso básico
  - `MANAGER` - CRUD apps/categorias
  - `ADMIN` - Acesso total + métricas
- Proteção de rotas por role
- Rate limiting em rotas de auth

#### Apps & Categorias
- CRUD completo de aplicações
- Suporte para 3 modos de abertura:
  - `INTERNAL` - Iframe sandbox com CSP
  - `EXTERNAL` - Nova aba
  - `SMART` - Decide automaticamente
- Categorização de apps
- Sistema de tags
- Allowlist de domínios por app
- Ícones customizáveis (Lucide React)

#### Favoritos (Pins)
- Sistema de favoritos por usuário
- Apps favoritados aparecem primeiro
- Gerenciamento via menu de contexto

#### Métricas & Analytics
- Tracking de aberturas de apps
- Dashboard administrativo com:
  - Total de aberturas
  - Usuários únicos
  - Top apps (gráfico)
  - Filtros por período (7/30 dias)

#### PWA (Progressive Web App)
- Web App Manifest configurado
- Service Worker com estratégia de cache
- Instalável em Android, iOS e Desktop
- Funcionamento offline (parcial)
- Icons 192x192 e 512x512

#### Admin Panel
- Gestão completa de apps
- Gestão de categorias
- Dashboard de métricas (Recharts)
- Interface intuitiva com tabs

### 🔒 Segurança

- Senhas hasheadas com bcrypt (10 rounds)
- JWT em cookies httpOnly com SameSite=Lax
- Validação completa com Zod
- Sanitização de URLs
- CSP dinâmica por app
- Iframe sandbox com permissões mínimas
- Rate limiting em auth (5 tentativas/15min)
- Headers de segurança (X-Frame-Options, etc.)
- SQL injection safe (Prisma)

### 🗄️ Database

- MySQL 8 com Prisma ORM
- 5 models: User, App, Category, Pin, Metric
- Migrations versionadas
- Seed completo com dados demo
- Índices otimizados

### 🎨 UI/UX

- Design system com Tailwind CSS
- Componentes shadcn/ui (14 componentes)
- Paleta: Cyan (#0EA5E9), Slate, Green
- Fontes: Inter (texto), Poppins (títulos)
- Micro-animações
- Feedback visual em todas as ações
- Acessibilidade WCAG 2.1 AA (base)

### 📚 Documentação

- `README.md` - Documentação completa
- `SETUP.md` - Setup detalhado passo a passo
- `QUICKSTART.md` - Início rápido (5 min)
- `DEPLOY.md` - Deploy em produção
- `CONTRIBUTING.md` - Guia de contribuição
- `PROJECT_SUMMARY.md` - Resumo técnico
- `CHECKLIST.md` - Checklist de verificação
- Comentários inline no código

### 🛠️ Stack Técnica

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Prisma ORM
- MySQL 8
- JWT (jose)
- Zod
- Framer Motion
- TanStack Query
- Lucide React
- Recharts

### 📦 API Endpoints

#### Auth
- `POST /api/auth/signup` - Criar conta
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `GET /api/me` - Usuário atual

#### Apps
- `GET /api/apps` - Listar apps
- `GET /api/apps/:slug` - Detalhes do app
- `POST /api/apps` - Criar app (ADMIN/MANAGER)
- `PATCH /api/apps/:slug` - Atualizar (ADMIN/MANAGER)
- `DELETE /api/apps/:slug` - Deletar (ADMIN)

#### Categories
- `GET /api/categories` - Listar categorias
- `POST /api/categories` - Criar (ADMIN/MANAGER)
- `PATCH /api/categories/:slug` - Atualizar (ADMIN/MANAGER)
- `DELETE /api/categories/:slug` - Deletar (ADMIN)

#### Pins
- `GET /api/pins` - Meus favoritos
- `POST /api/pins/:appId` - Adicionar favorito
- `DELETE /api/pins/:appId` - Remover favorito

#### Metrics
- `POST /api/metrics/open` - Registrar abertura
- `GET /api/metrics/summary` - Resumo (ADMIN)

### 📝 Seed Data

Apps demo incluídos:
- Portal de Cibersegurança (INTERNAL)
- Gestor de Exames (SMART)
- Lovable (EXTERNAL)
- Supabase (EXTERNAL)
- Dashboards Power BI (EXTERNAL)

Categorias demo:
- Dev
- Dados & IA
- Cibersegurança
- Educação

Usuário admin:
- Email: admin@cycode.net
- Senha: Trocar123! (ALTERAR!)

### ⚡ Performance

- Lighthouse targets:
  - Performance: >= 90
  - Accessibility: >= 90
  - Best Practices: >= 90
  - SEO: >= 90
  - PWA: >= 80
- Service Worker cache otimizado
- Lazy loading de componentes
- Code splitting automático

### 🧪 Testing

- Checklist manual completo
- Testes de integração (manual)
- Lighthouse CI ready
- (Testes automatizados para v1.1)

### 📋 Configuração

Arquivos de config incluídos:
- `.env.example` - Template de variáveis
- `.gitignore` - Git ignore rules
- `.eslintrc.json` - ESLint config
- `tsconfig.json` - TypeScript config
- `tailwind.config.ts` - Tailwind customização
- `next.config.js` - Next.js config
- `.vscode/settings.json` - VSCode recomendado

### 🚀 Deploy Ready

- Vercel ready
- Railway ready
- Docker ready (TODO)
- Nginx config exemplo incluído
- PM2 exemplo incluído

### 🐛 Known Issues

Nenhum issue crítico conhecido.

### 📦 Dependencies

**Production:**
- next: 14.1.0
- react: 18.2.0
- @prisma/client: 5.9.1
- bcryptjs: 2.4.3
- jose: 5.2.2
- zod: 3.22.4
- framer-motion: 11.0.3
- lucide-react: 0.323.0
- recharts: 2.12.0
- (+ outros - ver package.json)

**Development:**
- typescript: 5.3.3
- prisma: 5.9.1
- eslint: 8.56.0
- tailwindcss: 3.4.1
- (+ outros - ver package.json)

### 🙏 Agradecimentos

- Equipe CyberCode360
- Comunidade Next.js
- shadcn/ui
- Vercel

### 📄 Licença

Propriedade da CyberCode360. Todos os direitos reservados.

---

## [Unreleased]

### Planejado para v1.1

- [ ] Drag & drop para reordenar apps
- [ ] Gestão completa de usuários no admin
- [ ] Testes automatizados (Jest + Playwright)
- [ ] Export/import de configuração
- [ ] Notificações Web Push
- [ ] SSO/OAuth2 integration
- [ ] Multi-idioma (i18n)
- [ ] Temas customizáveis

### Planejado para v1.2

- [ ] App móvel nativo (Capacitor)
- [ ] App desktop nativo (Tauri)
- [ ] Analytics avançados
- [ ] Permissões granulares
- [ ] Webhooks
- [ ] API pública

---

**Formato do changelog:**

- 🎉 Release / Major
- ✨ Features / Added
- 🔒 Security
- 🐛 Bug Fixes / Fixed
- 🔧 Changed
- 🗑️ Deprecated
- ❌ Removed
- ⚡ Performance
- 📚 Docs

[1.0.0]: https://github.com/cybercode360/cybertool360/releases/tag/v1.0.0
[Unreleased]: https://github.com/cybercode360/cybertool360/compare/v1.0.0...HEAD
