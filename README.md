# CyberTool360 🚀

Hub/Launcher de apps da CyberCode360 com experiência tipo Speed Dial do Opera.

## 🌟 Características

- **PWA Instalável** - Funciona como app nativo no Android, iOS e Desktop
- **Launcher Intuitivo** - Grid responsivo estilo smartphone com categorias e pesquisa
- **Janela Interna** - Iframe sandbox com CSP para apps internos
- **Dark/Light Mode** - Tema adaptável com preferência do sistema
- **RBAC** - Controle de acesso com 3 níveis (ADMIN, MANAGER, USER)
- **Métricas** - Dashboard com estatísticas de uso dos apps
- **Mobile-First** - Design otimizado para mobile e desktop
- **A11y** - Acessibilidade WCAG 2.1 AA

## 🛠️ Stack Tecnológica

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **UI**: Tailwind CSS, shadcn/ui, Lucide Icons, Framer Motion
- **Estado**: TanStack Query (React Query)
- **Backend**: Next.js API Routes
- **Database**: MySQL 8 com Prisma ORM
- **Auth**: JWT (httpOnly cookies) + bcrypt
- **PWA**: Service Worker + Web Manifest

## 📋 Pré-requisitos

- Node.js 18+ 
- MySQL 8+
- npm ou yarn

## 🚀 Setup Rápido

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente

Copie `.env.example` para `.env` e configure:

```bash
# Database
DATABASE_URL="mysql://USER:PASS@localhost:3306/cybertool360"

# JWT Secret (gere uma chave aleatória forte)
JWT_SECRET="sua-chave-secreta-256bits"

# App
NODE_ENV="development"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 3. Configurar database

```bash
# Gerar Prisma Client
npm run prisma:gen

# Rodar migrations
npm run prisma:migrate

# Popular com dados demo
npm run db:seed
```

### 4. Rodar em desenvolvimento

```bash
npm run dev
```

Acesse: http://localhost:3000

## 👤 Credenciais Demo

Após rodar o seed:

- **Email**: admin@cycode.net
- **Senha**: Trocar123!
- **Role**: ADMIN

⚠️ **IMPORTANTE**: Altere a senha após o primeiro login!

## 📁 Estrutura do Projeto

```
cybertool360/
├── prisma/
│   ├── schema.prisma      # Schema do banco de dados
│   └── seed.ts            # Script de seed
├── public/
│   ├── icons/             # Ícones PWA (192x192, 512x512)
│   ├── manifest.json      # Web App Manifest
│   └── sw.js              # Service Worker
├── src/
│   ├── app/
│   │   ├── (auth)/        # Páginas de autenticação
│   │   ├── api/           # API Routes
│   │   ├── app/[slug]/    # Janela interna do app
│   │   ├── admin/         # Painel admin
│   │   ├── profile/       # Perfil do usuário
│   │   ├── layout.tsx     # Layout raiz
│   │   └── page.tsx       # Launcher (home)
│   ├── components/
│   │   ├── ui/            # Componentes shadcn/ui
│   │   ├── app-card.tsx   # Card de app
│   │   └── ...
│   └── lib/
│       ├── auth.ts        # Funções de autenticação
│       ├── prisma.ts      # Cliente Prisma
│       ├── utils.ts       # Utilitários
│       └── validations.ts # Schemas Zod
└── package.json
```

## 🔐 Segurança

### CSP (Content Security Policy)

Apps INTERNAL têm CSP dinâmica baseada em `allowlistDomains`:

```
default-src 'self';
frame-src 'self' https://dominio-permitido.com;
```

### Sandbox do Iframe

```html
<iframe sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox">
```

### Rate Limiting

- Login/Signup: 5 tentativas por 15 min
- Rate limit em memória (use Redis em produção)

### Outras Medidas

- JWT em cookies httpOnly
- Passwords com bcrypt (10 rounds)
- Validação Zod em todas as rotas
- Sanitização de URLs
- Headers de segurança (helmet)

## 📊 API Routes

### Autenticação

- `POST /api/auth/signup` - Criar conta
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `GET /api/me` - Usuário atual

### Apps

- `GET /api/apps` - Listar apps (query: search, category, pinned)
- `GET /api/apps/:slug` - Detalhes do app
- `POST /api/apps` - Criar app (ADMIN/MANAGER)
- `PATCH /api/apps/:slug` - Atualizar app (ADMIN/MANAGER)
- `DELETE /api/apps/:slug` - Deletar app (ADMIN)

### Categorias

- `GET /api/categories` - Listar categorias
- `POST /api/categories` - Criar categoria (ADMIN/MANAGER)
- `PATCH /api/categories/:slug` - Atualizar (ADMIN/MANAGER)
- `DELETE /api/categories/:slug` - Deletar (ADMIN)

### Favoritos (Pins)

- `GET /api/pins` - Meus favoritos
- `POST /api/pins/:appId` - Adicionar favorito
- `DELETE /api/pins/:appId` - Remover favorito

### Métricas

- `POST /api/metrics/open` - Registrar abertura de app
- `GET /api/metrics/summary?period=7|30` - Resumo (ADMIN)

## 🎨 Customização

### Cores (Tailwind CSS)

Edite `src/app/globals.css`:

```css
:root {
  --primary: 199 89% 48%;     /* #0EA5E9 - Cyan */
  --secondary: 210 40% 96.1%; /* #111827 - Slate */
  --accent: 142 76% 36%;      /* #22C55E - Green */
}
```

### Ícones PWA

Adicione em `public/icons/`:
- `icon-192.png` (192x192)
- `icon-512.png` (512x512)
- `maskable-512.png` (512x512 maskable)

### Seed Data

Edite `prisma/seed.ts` para adicionar seus apps e categorias.

## 🚢 Deploy

### Produção

```bash
# Build
npm run build

# Start
npm start
```

### Variáveis de Ambiente (Produção)

```bash
DATABASE_URL="mysql://..."
JWT_SECRET="chave-forte-aleatoria"
NODE_ENV="production"
NEXT_PUBLIC_APP_URL="https://seu-dominio.com"
```

### Deploy em Vercel/Netlify

1. Configure as variáveis de ambiente
2. Configure MySQL (ex: PlanetScale, Railway)
3. Rode migrations: `npx prisma migrate deploy`
4. Deploy!

## 📱 PWA

### Instalar no Android/iOS

1. Abra no Chrome/Safari
2. Menu → "Adicionar à tela inicial"
3. App funciona offline com Service Worker

### Desktop (Chrome/Edge)

1. Ícone de instalação na barra de endereço
2. Ou Menu → "Instalar CyberTool360"

## 🧪 Scripts Disponíveis

```bash
npm run dev              # Dev server
npm run build            # Build produção
npm run start            # Start produção
npm run lint             # ESLint

npm run prisma:gen       # Gerar Prisma Client
npm run prisma:studio    # Prisma Studio GUI
npm run prisma:migrate   # Rodar migrations
npm run prisma:deploy    # Deploy migrations (prod)
npm run db:seed          # Popular database
npm run db:setup         # Setup completo (gen + migrate + seed)
```

## 🔧 Troubleshooting

### Erro de conexão MySQL

Verifique:
- MySQL está rodando
- Credenciais corretas no `.env`
- Database `cybertool360` existe

```sql
CREATE DATABASE cybertool360 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### Service Worker não atualiza

```js
// No console do navegador
navigator.serviceWorker.getRegistrations().then(r => r.forEach(reg => reg.unregister()))
```

### Lighthouse scores baixos

- Adicione ícones PWA otimizados
- Configure headers de cache
- Otimize imagens
- Use lazy loading

## 🗺️ Roadmap

- [ ] Drag & drop para reordenar apps
- [ ] Gestão de usuários no painel admin
- [ ] Temas customizáveis
- [ ] Notificações Web Push
- [ ] SSO/OAuth integração
- [ ] Export/import de configuração
- [ ] Tauri (app desktop nativo)
- [ ] Capacitor (app mobile nativo)

## 📄 Licença

Propriedade da CyberCode360. Todos os direitos reservados.

## 🤝 Contribuir

Para contribuir, contacte a equipe da CyberCode360.

---

**Desenvolvido com ❤️ pela CyberCode360**
