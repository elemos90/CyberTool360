# Deploy em Produção - CyberTool360

Guia para deploy do CyberTool360 em diferentes plataformas.

## 📋 Pré-Deploy Checklist

- [ ] `.env` configurado com valores de produção
- [ ] `JWT_SECRET` forte e aleatório
- [ ] MySQL database configurado
- [ ] Migrations rodadas
- [ ] Seed executado (dados demo)
- [ ] Build local funciona (`npm run build`)
- [ ] Lighthouse score >= 90
- [ ] Ícones PWA adicionados

## 🚀 Opções de Deploy

### 1. Vercel (Recomendado)

**Prós:** Integração perfeita com Next.js, CDN global, SSL automático

**Passo a passo:**

```bash
# 1. Instalar Vercel CLI
npm i -g vercel

# 2. Login
vercel login

# 3. Deploy
vercel
```

**Configurar Variáveis de Ambiente:**

No dashboard da Vercel:
- Settings → Environment Variables
- Adicionar:
  - `DATABASE_URL`
  - `JWT_SECRET`
  - `NODE_ENV=production`
  - `NEXT_PUBLIC_APP_URL=https://seu-dominio.vercel.app`

**Database:**
- Use PlanetScale (MySQL serverless)
- Ou Railway/Supabase

**Migrations:**

```bash
# Em produção, rode migrations via CLI da Vercel
vercel env pull .env.production.local
npx prisma migrate deploy
```

### 2. Railway

**Prós:** MySQL incluído, fácil setup, deploy automático do GitHub

**Passo a passo:**

1. Criar conta em [railway.app](https://railway.app)
2. New Project → Deploy from GitHub
3. Selecionar repositório
4. Adicionar MySQL service
5. Configurar variáveis de ambiente
6. Deploy automático!

**Configuração:**

```bash
# Railway fornece DATABASE_URL automaticamente
# Adicione apenas:
JWT_SECRET=...
NODE_ENV=production
```

**Comandos:**

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Link ao projeto
railway link

# Rodar migrations
railway run npx prisma migrate deploy
```

### 3. DigitalOcean App Platform

**Prós:** Controle total, bom custo-benefício

**Setup:**

1. Criar App no DigitalOcean
2. Conectar repositório GitHub
3. Adicionar MySQL managed database
4. Configurar build command: `npm run build`
5. Run command: `npm start`

**Variáveis:**

```env
DATABASE_URL=${db.DATABASE_URL}
JWT_SECRET=...
NODE_ENV=production
```

### 4. VPS (Ubuntu/Nginx)

**Para produção empresarial com controle total:**

```bash
# 1. SSH no servidor
ssh user@seu-servidor.com

# 2. Instalar Node.js 18+
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 3. Instalar MySQL
sudo apt install mysql-server

# 4. Clone o projeto
git clone https://github.com/seu-repo/cybertool360.git
cd cybertool360

# 5. Instalar dependências
npm install

# 6. Configurar .env
cp .env.example .env
nano .env

# 7. Setup database
npm run db:setup

# 8. Build
npm run build

# 9. Instalar PM2
npm install -g pm2

# 10. Rodar com PM2
pm2 start npm --name "cybertool360" -- start
pm2 save
pm2 startup
```

**Nginx config:**

```nginx
server {
    listen 80;
    server_name seu-dominio.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 🗄️ Database em Produção

### Opção 1: PlanetScale (Recomendado para Vercel)

```bash
# 1. Criar conta em planetscale.com
# 2. Criar database
pscale db create cybertool360 --region us-east

# 3. Criar branch
pscale branch create cybertool360 main

# 4. Obter connection string
pscale connect cybertool360 main --port 3309

# 5. Usar no .env
DATABASE_URL="mysql://..."
```

### Opção 2: Railway MySQL

```bash
# Railway provisiona automaticamente
# DATABASE_URL é fornecido como variável
```

### Opção 3: Supabase (PostgreSQL)

```prisma
// Alterar em schema.prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

## 🔒 Segurança em Produção

### SSL/HTTPS

- Vercel/Railway: Automático
- VPS: Use Certbot (Let's Encrypt)

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d seu-dominio.com
```

### Variáveis de Ambiente

**Nunca commite:**
- `.env`
- Senhas
- API keys
- JWT secrets

**Use:**
- `.env.example` com placeholders
- Secrets manager da plataforma

### Rate Limiting

Em produção, substitua rate-limit em memória por Redis:

```typescript
// lib/rate-limit.ts (produção)
import { Redis } from '@upstash/redis'

const redis = new Redis({
  url: process.env.REDIS_URL!,
  token: process.env.REDIS_TOKEN!,
})

export async function rateLimit(key: string) {
  const count = await redis.incr(key)
  if (count === 1) {
    await redis.expire(key, 60)
  }
  return count <= 5
}
```

### Headers de Segurança

Já configurados em `next.config.js` e `middleware.ts`:
- X-Frame-Options
- X-Content-Type-Options
- X-XSS-Protection
- Referrer-Policy

## 📊 Monitoramento

### Logs

**Vercel:**
- Dashboard → Logs
- Runtime logs em tempo real

**Railway:**
- View Logs no dashboard

**PM2 (VPS):**

```bash
pm2 logs cybertool360
pm2 monit
```

### Performance

Use serviços de APM:
- [Sentry](https://sentry.io/) - Erro tracking
- [LogRocket](https://logrocket.com/) - Session replay
- [Vercel Analytics](https://vercel.com/analytics) - Web Vitals

### Uptime

Configure monitoring:
- [UptimeRobot](https://uptimerobot.com/)
- [Pingdom](https://www.pingdom.com/)
- [BetterUptime](https://betteruptime.com/)

## 🔄 CI/CD

### GitHub Actions

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: 18
          
      - name: Install
        run: npm ci
        
      - name: Build
        run: npm run build
        
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## 🧪 Testes Pré-Deploy

```bash
# 1. Lint
npm run lint

# 2. Type check
npx tsc --noEmit

# 3. Build
npm run build

# 4. Test build locally
npm start

# 5. Lighthouse (Chrome DevTools)
# Performance, Accessibility, Best Practices, SEO >= 90
```

## 📱 PWA em Produção

### Verificar PWA

1. Abrir DevTools
2. Application → Manifest
3. Application → Service Workers
4. Lighthouse → PWA audit

### Adicionar ao App Stores (Opcional)

Use [PWABuilder](https://www.pwabuilder.com/) para:
- Google Play Store (Android)
- Microsoft Store (Windows)
- App Store (com workarounds)

## 🔧 Troubleshooting Produção

### Build falha

```bash
# Limpar cache
rm -rf .next node_modules
npm install
npm run build
```

### Database connection timeout

```bash
# Verificar DATABASE_URL
# Verificar firewall/whitelist IP
# Testar conexão:
npx prisma db pull
```

### 500 errors

```bash
# Ver logs:
vercel logs [deployment-url]

# Ou Railway:
railway logs

# Ou PM2:
pm2 logs cybertool360 --err
```

### Service Worker não atualiza

```javascript
// Force update
navigator.serviceWorker.getRegistrations().then(registrations => {
  registrations.forEach(registration => registration.update())
})
```

## 📈 Otimizações

### CDN para Assets

- Vercel: Automático
- Cloudflare: Adicionar na frente

### Database

```prisma
// Connection pooling
datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
  relationMode = "prisma" // Para PlanetScale
}
```

### Caching

```typescript
// Next.js config
module.exports = {
  async headers() {
    return [
      {
        source: '/icons/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }
        ]
      }
    ]
  }
}
```

## ✅ Post-Deploy

- [ ] Testar todas as funcionalidades
- [ ] Verificar PWA instalável
- [ ] Testar em mobile real
- [ ] Rodar Lighthouse
- [ ] Configurar monitoring
- [ ] Configurar backups do DB
- [ ] Documentar credenciais (1Password/Vault)
- [ ] Configurar domínio customizado
- [ ] Adicionar Google Analytics (opcional)

## 🆘 Suporte

Problemas no deploy?
1. Verificar logs
2. Consultar documentação da plataforma
3. Abrir issue no GitHub
4. Contactar equipe CyberCode360

---

**Bom deploy! 🚀**
