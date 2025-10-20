# 🚀 Deploy Rápido na Vercel - CyberTool360

Guia passo-a-passo para fazer deploy do CyberTool360 na Vercel em 15 minutos.

---

## 📋 Pré-requisitos

- [ ] Conta no GitHub
- [ ] Projeto no GitHub (público ou privado)
- [ ] Node.js 18+ instalado localmente

---

## 🎯 Passo 1: Preparar o Repositório

### 1.1 Criar repositório no GitHub (se não existir)

```bash
# No diretório do projeto
git init
git add .
git commit -m "Initial commit - CyberTool360"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/cybertool360.git
git push -u origin main
```

### 1.2 Verificar que `.gitignore` está correto

✅ Não deve commitar:
- `.env`
- `node_modules/`
- `.next/`
- `sync_config.jsonc`

---

## 🎯 Passo 2: Configurar Database (MySQL)

### Opção A: PlanetScale (Recomendado - Grátis)

1. **Criar conta:** [planetscale.com](https://planetscale.com)

2. **Criar database:**
   - Nome: `cybertool360`
   - Região: `US East` (ou mais próximo de você)

3. **Obter connection string:**
   - Clicar em "Connect"
   - Copiar a string MySQL (formato Prisma)
   - Exemplo: `mysql://user:pass@us-east.connect.psdb.cloud/cybertool360?sslaccept=strict`

4. **Guardar para depois** (vamos usar no Passo 4)

### Opção B: Railway (Alternativa - $5 grátis/mês)

1. **Criar conta:** [railway.app](https://railway.app)

2. **New Project → Provision MySQL**

3. **Copiar DATABASE_URL:**
   - Aba "Variables"
   - Copiar valor de `DATABASE_URL`

---

## 🎯 Passo 3: Deploy na Vercel

### 3.1 Criar conta na Vercel

1. Acesse [vercel.com](https://vercel.com)
2. "Sign Up" com GitHub
3. Autorizar Vercel a acessar seus repositórios

### 3.2 Importar Projeto

1. Dashboard → **"Add New..."** → **"Project"**
2. Selecionar repositório `cybertool360`
3. **Configure Project:**
   - Framework Preset: `Next.js` (detectado automaticamente)
   - Root Directory: `./` (deixar padrão)
   - Build Command: `npm run build` (deixar padrão)
   - Output Directory: `.next` (deixar padrão)

### 3.3 **NÃO CLICAR EM "DEPLOY" AINDA!**

Primeiro, configurar variáveis de ambiente.

---

## 🎯 Passo 4: Configurar Variáveis de Ambiente

### 4.1 Gerar JWT Secret

**No terminal local:**
```bash
node generate-jwt-secret.js
```

Copiar o valor gerado.

### 4.2 Adicionar Variáveis na Vercel

Na tela de configuração do projeto:

1. **Expandir "Environment Variables"**

2. **Adicionar cada variável:**

| Name | Value | Environment |
|------|-------|-------------|
| `DATABASE_URL` | `mysql://user:pass@host/db...` | Production |
| `JWT_SECRET` | `<valor gerado no passo 4.1>` | Production |
| `NODE_ENV` | `production` | Production |
| `NEXT_PUBLIC_APP_URL` | `https://seu-app.vercel.app` | Production |

**⚠️ IMPORTANTE:** O `NEXT_PUBLIC_APP_URL` você ainda não sabe. Use um placeholder por enquanto, vamos atualizar depois.

### 4.3 Deploy!

Agora sim, clicar em **"Deploy"** 🚀

---

## 🎯 Passo 5: Rodar Migrations

Após o deploy inicial:

### 5.1 Instalar Vercel CLI

```bash
npm install -g vercel
```

### 5.2 Login

```bash
vercel login
```

### 5.3 Link ao projeto

```bash
# No diretório do projeto
vercel link
```

Seguir o wizard:
- Scope: Sua conta
- Link to existing project: Yes
- Project name: cybertool360

### 5.4 Baixar variáveis de produção

```bash
vercel env pull .env.production.local
```

### 5.5 Rodar migrations

```bash
npx prisma migrate deploy
```

### 5.6 Popular database (opcional)

```bash
npx prisma db seed
```

---

## 🎯 Passo 6: Atualizar URL da Aplicação

### 6.1 Obter URL do Vercel

Após deploy, Vercel fornece uma URL:
```
https://cybertool360.vercel.app
```
ou
```
https://cybertool360-seu-usuario.vercel.app
```

### 6.2 Atualizar variável de ambiente

1. Dashboard Vercel → Seu Projeto
2. Settings → Environment Variables
3. Editar `NEXT_PUBLIC_APP_URL`
4. Trocar para a URL correta da Vercel
5. Redeploy: Deployments → Latest → ⋯ → Redeploy

---

## 🎯 Passo 7: Configurar Domínio Customizado (Opcional)

### Se quiser usar `cybertool360.cycode.net`:

1. **Vercel Dashboard → Settings → Domains**

2. **Add Domain:**
   - Digite: `cybertool360.cycode.net`
   - Add

3. **Configurar DNS no seu provedor:**

   **Opção A: CNAME (Recomendado)**
   ```
   Tipo: CNAME
   Nome: cybertool360
   Valor: cname.vercel-dns.com
   ```

   **Opção B: A Record**
   ```
   Tipo: A
   Nome: cybertool360
   Valor: 76.76.21.21
   ```

4. **Aguardar propagação DNS** (pode levar até 48h, geralmente 15-30 min)

5. **SSL automático** configurado pela Vercel ✅

---

## ✅ Verificação Final

### Testar a aplicação:

1. **Abrir URL da Vercel:**
   ```
   https://cybertool360.vercel.app
   ```

2. **Criar conta:**
   - Ir para `/signup`
   - Criar primeiro usuário (será ADMIN)

3. **Login:**
   - Email: seu@email.com
   - Senha: a que você criou

4. **Testar funcionalidades:**
   - [ ] Launcher carrega apps
   - [ ] Abrir um app interno funciona
   - [ ] Admin panel acessível
   - [ ] Criar novo app funciona
   - [ ] Métricas aparecem

---

## 🔧 Troubleshooting

### Build falha

**Erro comum:** `DATABASE_URL is not defined`

**Solução:**
- Vercel → Settings → Environment Variables
- Verificar que `DATABASE_URL` está configurado
- Redeploy

### Prisma Client error

**Erro:** `Can't reach database server`

**Solução:**
```bash
# Verificar connection string
vercel env pull
cat .env.production.local

# Testar conexão
npx prisma db pull
```

### 500 Internal Server Error

**Ver logs:**
```bash
vercel logs [url-do-deployment]
```

Ou no dashboard: Deployments → Latest → View Function Logs

---

## 📈 Monitoramento

### Analytics (Incluído Grátis)

Vercel → Analytics → Enable

Métricas incluídas:
- Page views
- Unique visitors
- Top pages
- Devices
- Browsers
- Performance (Web Vitals)

---

## 💰 Custos

### Vercel (Hobby Plan - Grátis)

✅ Incluído:
- 100 GB bandwidth/mês
- Unlimited deployments
- Automatic HTTPS
- Edge Network (CDN)
- Analytics

### PlanetScale (Hobby - Grátis)

✅ Incluído:
- 5 GB storage
- 1 billion row reads/mês
- 10 million row writes/mês

### Total: **R$ 0,00/mês** 🎉

---

## 🚀 Deploy Automático

Após configurado, **cada push no GitHub** faz deploy automático!

```bash
# Fazer alterações
git add .
git commit -m "Feature: nova funcionalidade"
git push

# Vercel faz deploy automaticamente! 🚀
```

Ver progresso: Vercel Dashboard → Deployments

---

## 🔄 Rollback

Se algo der errado:

1. Vercel Dashboard → Deployments
2. Selecionar deployment anterior
3. **Promote to Production**

---

## 📞 Suporte

**Vercel:** [vercel.com/support](https://vercel.com/support)  
**PlanetScale:** [planetscale.com/docs](https://planetscale.com/docs)  
**Prisma:** [prisma.io/docs](https://prisma.io/docs)

---

## ✅ Checklist Completo

- [ ] Repositório no GitHub
- [ ] Database PlanetScale/Railway criado
- [ ] Conta Vercel criada
- [ ] Projeto importado na Vercel
- [ ] Variáveis de ambiente configuradas
- [ ] Deploy realizado
- [ ] Migrations rodadas
- [ ] Database populado (seed)
- [ ] URL atualizada
- [ ] Domínio configurado (opcional)
- [ ] Aplicação testada
- [ ] Analytics habilitado

---

**Pronto! Sua aplicação está no ar! 🎉**

---

**Desenvolvido com ❤️ pela CyberCode360**
