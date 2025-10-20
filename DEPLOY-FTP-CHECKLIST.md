# 🚀 Checklist de Deploy FTP - CyberTool360

## 📋 Informações do Servidor

**Servidor**: cybertool360.cycode.net  
**IP**: 57.128.126.160  
**Usuário FTP**: cycodene  
**Senha**: QKzL_RzBBAxgrG=M  
**Tipo**: Shared Hosting

---

## ⚠️ ATENÇÃO: Next.js não é compatível com deploy FTP tradicional

### 🔴 Problema Principal

O **CyberTool360** é uma aplicação **Next.js 14** que requer:
- ✅ Node.js runtime ativo
- ✅ Servidor capaz de executar JavaScript server-side
- ✅ Suporte a API Routes
- ✅ Servidor de aplicação rodando (`npm start` ou similar)

**FTP tradicional** serve apenas arquivos estáticos (HTML, CSS, JS, imagens).

### ❌ O que NÃO funciona com FTP puro:
- Server-side rendering (SSR)
- API Routes (`/api/*`)
- Dynamic routes
- Middleware
- Server components
- Autenticação JWT baseada em cookies httpOnly
- Conexões com MySQL via Prisma

---

## ✅ Soluções Possíveis

### Opção 1: Verificar se o Hosting Suporta Node.js ⭐ (RECOMENDADO)

**Passos:**

1. **Verificar com o provedor de hosting** se eles suportam:
   - Node.js 18+
   - Deploy de aplicações Node.js
   - MySQL database
   - SSH access

2. **Se suportarem**, o deploy seria via:
   - SSH + Git clone
   - npm install
   - npm run build
   - PM2 ou similar para manter app rodando

**Exemplo de comando:**
```bash
ssh cycodene@57.128.126.160
cd public_html  # ou diretório correto
git clone <seu-repo>
cd CyberTool360
npm install
cp .env.example .env
# Editar .env com credenciais de produção
npm run build
pm2 start npm --name "cybertool360" -- start
```

---

### Opção 2: Export Estático (LIMITADO)

**O que funciona:**
- Páginas estáticas apenas
- Sem autenticação
- Sem API Routes
- Sem backend

**Passos para testar:**

1. Modificar `next.config.js`:
```javascript
module.exports = {
  output: 'export',
  images: {
    unoptimized: true,
  },
}
```

2. Build estático:
```bash
npm run build
```

3. Resultado em `/out` pode ser enviado via FTP

**⚠️ PROBLEMA:** Isso quebra completamente a aplicação porque:
- Não terá autenticação (depende de API Routes)
- Não terá gestão de apps (depende de MySQL)
- Não terá viewer interno funcional
- Não terá métricas

**Conclusão:** Não é uma solução viável para este projeto.

---

### Opção 3: Migrar para Plataforma de Deploy Adequada ⭐⭐⭐ (MELHOR OPÇÃO)

#### A. Vercel (100% Grátis + Fácil)

**Prós:**
- ✅ Deploy automático do GitHub
- ✅ SSL grátis
- ✅ CDN global
- ✅ Perfeito para Next.js
- ✅ Configuração em 5 minutos

**Passos:**
1. Criar conta em [vercel.com](https://vercel.com)
2. Conectar repositório GitHub
3. Configurar variáveis de ambiente:
   - `DATABASE_URL`
   - `JWT_SECRET`
   - `NODE_ENV=production`
4. Deploy automático!

**Database:** Use PlanetScale (MySQL grátis) ou Railway

---

#### B. Railway (Grátis + MySQL Incluído)

**Prós:**
- ✅ MySQL já incluído
- ✅ Deploy do GitHub
- ✅ $5 grátis/mês

**Passos:**
1. Criar conta em [railway.app](https://railway.app)
2. New Project → Deploy from GitHub
3. Adicionar MySQL service
4. Deploy automático!

---

#### C. Render (Grátis)

**Passos:**
1. [render.com](https://render.com)
2. Conectar GitHub
3. Configurar como Web Service
4. Adicionar PostgreSQL grátis

---

### Opção 4: Usar o Domínio Atual com Proxy/Redirect

Se você **precisa** manter o domínio `cybertool360.cycode.net`:

1. Deploy em Vercel/Railway
2. Configure um **CNAME** ou **Proxy Reverso** no seu hosting atual:

```nginx
# No seu servidor atual
server {
    server_name cybertool360.cycode.net;
    location / {
        proxy_pass https://seu-app.vercel.app;
        proxy_set_header Host seu-app.vercel.app;
    }
}
```

Ou simplesmente redirecionar:
```html
<!-- index.html no FTP -->
<!DOCTYPE html>
<html>
<head>
    <meta http-equiv="refresh" content="0;url=https://seu-app.vercel.app">
</head>
<body>Redirecionando...</body>
</html>
```

---

## 📦 O que está pronto no projeto

✅ **Build de produção funcional**
- `.next/` gerado com sucesso
- Todos os assets otimizados
- Bundle pronto para deploy

✅ **Código corrigido**
- Erro de tipo no `auth.ts` corrigido
- Build sem erros TypeScript

✅ **Database schema**
- Prisma schema pronto
- Migrations criadas
- Seed script funcional

✅ **Configuração**
- `.env.example` documentado
- `next.config.js` com headers de segurança
- PWA manifest e service worker

---

## ❌ O que NÃO está pronto para FTP

❌ **Runtime Node.js**
- FTP não executa código Node.js
- Next.js precisa de servidor ativo

❌ **Database em produção**
- Precisa configurar MySQL remoto
- Rodar migrations
- Popular com seed

❌ **Variáveis de ambiente**
- `.env` de produção não existe
- `JWT_SECRET` precisa ser gerado
- `DATABASE_URL` precisa ser configurado

❌ **Configuração SSL/HTTPS**
- Certificado SSL não configurado
- Headers de segurança dependem de servidor web

---

## 🎯 Recomendação Final

### Para Deploy Imediato (15 minutos):

1. **Use Vercel:**
   ```bash
   npm i -g vercel
   vercel login
   vercel
   ```

2. **Configure Database:**
   - [PlanetScale](https://planetscale.com) - MySQL grátis
   - Ou [Railway](https://railway.app) - MySQL grátis

3. **Configure Variáveis:**
   - No dashboard da Vercel
   - Adicionar `DATABASE_URL` e `JWT_SECRET`

4. **Domínio:**
   - Vercel fornece: `seu-app.vercel.app`
   - Configure CNAME para `cybertool360.cycode.net`

### Para manter o hosting atual:

1. **Verificar** se o hosting suporta Node.js
2. **Contactar** o suporte do hosting
3. **Perguntar** sobre:
   - Node.js support?
   - SSH access?
   - PM2 ou processo managers?
   - MySQL database access?

---

## 📞 Próximos Passos

### Opção A: Deploy via Vercel (RÁPIDO)
- [ ] Criar repositório no GitHub (se não existir)
- [ ] Criar conta na Vercel
- [ ] Conectar repo ao Vercel
- [ ] Configurar PlanetScale/Railway para MySQL
- [ ] Adicionar variáveis de ambiente
- [ ] Deploy automático!

### Opção B: Deploy no Hosting Atual
- [ ] Contactar suporte do hosting
- [ ] Verificar suporte Node.js
- [ ] Solicitar SSH access
- [ ] Configurar MySQL database
- [ ] Deploy manual via SSH

### Opção C: Migrar Hosting
- [ ] Contratar VPS (DigitalOcean, Linode, etc.)
- [ ] Configurar servidor Ubuntu + Node.js
- [ ] Deploy com PM2/Nginx
- [ ] Configurar SSL com Let's Encrypt

---

## 🛠️ Comandos Úteis

### Gerar JWT Secret
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Testar Build Local
```bash
npm run build
npm start
# Acessar http://localhost:3000
```

### Verificar Requisitos
```bash
node --version  # Deve ser >= 18
npm --version
```

---

## 📚 Documentação

- [DEPLOY.md](./DEPLOY.md) - Guia completo de deploy
- [README.md](./README.md) - Setup e configuração
- [SETUP.md](./SETUP.md) - Instalação detalhada

---

## ✅ Status Atual

**BUILD:** ✅ Concluído  
**FTP DEPLOY:** ❌ Não compatível  
**ALTERNATIVAS:** ✅ Documentadas  
**PRÓXIMO PASSO:** Escolher plataforma de deploy adequada

---

**Desenvolvido com ❤️ pela CyberCode360**
