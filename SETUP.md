# Setup Rápido - CyberTool360

## 1️⃣ Pré-requisitos

Certifique-se de ter instalado:
- ✅ Node.js 18+ ([Download](https://nodejs.org/))
- ✅ MySQL 8+ ([Download](https://dev.mysql.com/downloads/))
- ✅ Git ([Download](https://git-scm.com/))

## 2️⃣ Clonar e Instalar

```bash
# Navegar até a pasta
cd "d:/PROJECTOS IA/CyberTool360"

# Instalar dependências
npm install
```

## 3️⃣ Configurar MySQL

### Opção A: MySQL Local

```sql
-- Conecte ao MySQL
mysql -u root -p

-- Crie o database
CREATE DATABASE cybertool360 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Crie um usuário (opcional)
CREATE USER 'ct360user'@'localhost' IDENTIFIED BY 'sua-senha-forte';
GRANT ALL PRIVILEGES ON cybertool360.* TO 'ct360user'@'localhost';
FLUSH PRIVILEGES;
```

### Opção B: MySQL Cloud

Use serviços como:
- [PlanetScale](https://planetscale.com/) (Free tier)
- [Railway](https://railway.app/)
- [Supabase](https://supabase.com/) (PostgreSQL)

## 4️⃣ Configurar Variáveis de Ambiente

Copie o arquivo de exemplo:

```bash
# Windows PowerShell
copy .env.example .env

# Linux/Mac
cp .env.example .env
```

Edite `.env` com suas configurações:

```env
# Exemplo para MySQL local
DATABASE_URL="mysql://root:suasenha@localhost:3306/cybertool360"

# Gere uma chave JWT forte (use um gerador online ou execute o comando abaixo)
JWT_SECRET="insira-chave-aleatoria-256bits-aqui"

# Ambiente
NODE_ENV="development"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 💡 Gerar JWT_SECRET

**PowerShell:**
```powershell
[Convert]::ToBase64String([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
```

**Node.js:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

**Online:**
- https://generate-secret.vercel.app/32

## 5️⃣ Setup do Banco de Dados

Execute o setup completo (tudo de uma vez):

```bash
npm run db:setup
```

Ou passo a passo:

```bash
# 1. Gerar Prisma Client
npm run prisma:gen

# 2. Criar tabelas (migrations)
npm run prisma:migrate

# 3. Popular com dados demo
npm run db:seed
```

**✅ Saída esperada do seed:**
```
✅ Admin: admin@cycode.net
✅ Categorias: dev, dados-ia, ciberseguranca, educacao
✅ Apps: portal-ciberseguranca, gestor-exames, lovable, supabase, powerbi
✅ Pins criados para admin@cycode.net
🎉 Seed finalizado com sucesso.
```

## 6️⃣ Adicionar Ícones PWA (Opcional)

Crie ou adicione ícones em `public/icons/`:

**Tamanhos necessários:**
- `icon-192.png` (192x192px)
- `icon-512.png` (512x512px)
- `maskable-512.png` (512x512px)

**Ferramenta rápida:**
```bash
# Se tiver um logo SVG ou PNG
npx @vite-pwa/assets-generator --preset minimal public/logo.png
```

**Temporariamente:** Use um placeholder simples (quadrado azul com "CT")

## 7️⃣ Rodar em Desenvolvimento

```bash
npm run dev
```

Acesse: **http://localhost:3000**

## 8️⃣ Login com Conta Demo

Use as credenciais criadas pelo seed:

- **Email:** `admin@cycode.net`
- **Senha:** `Trocar123!`
- **Role:** ADMIN (acesso total)

⚠️ **IMPORTANTE:** Altere a senha após o primeiro login!

## 9️⃣ Verificar Funcionalidades

### ✅ Checklist de Teste

- [ ] Login funciona
- [ ] Launcher mostra os apps
- [ ] Pesquisa funciona
- [ ] Filtrar por categoria funciona
- [ ] Adicionar/remover favoritos funciona
- [ ] Abrir app em janela interna funciona
- [ ] Abrir app em nova aba funciona
- [ ] Painel admin é acessível
- [ ] Dark/Light mode funciona
- [ ] PWA é instalável (ícone na barra do navegador)

### 🔍 Testar PWA

**Chrome/Edge:**
1. Abra DevTools (F12)
2. Application → Manifest
3. Application → Service Workers
4. Lighthouse → Progressive Web App (score deve ser alto)

## 🐛 Troubleshooting Comum

### ❌ Erro: "Can't reach database server"

**Causa:** MySQL não está rodando ou credenciais erradas

**Solução:**
```bash
# Windows: Verifique o serviço
services.msc → MySQL80

# Teste a conexão
mysql -u root -p

# Verifique DATABASE_URL no .env
```

### ❌ Erro: "Prisma schema validation failed"

**Causa:** Schema desatualizado

**Solução:**
```bash
npm run prisma:gen
```

### ❌ Erro: "Module not found"

**Causa:** Dependências não instaladas

**Solução:**
```bash
# Limpar e reinstalar
rm -rf node_modules package-lock.json
npm install
```

### ❌ Service Worker não atualiza

**Solução:**
```js
// No console do navegador:
navigator.serviceWorker.getRegistrations().then(r => r.forEach(reg => reg.unregister()))
// Depois recarregue a página
```

### ❌ Port 3000 já em uso

**Solução:**
```bash
# Usar outra porta
PORT=3001 npm run dev

# Ou matar o processo (Windows PowerShell)
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process
```

## 🚀 Próximos Passos

1. **Customizar Apps**
   - Edite `prisma/seed.ts`
   - Rode `npm run db:seed` novamente

2. **Adicionar Usuários**
   - Use a página de signup: http://localhost:3000/signup
   - Ou crie pelo painel admin (em desenvolvimento)

3. **Customizar Visual**
   - Cores: `src/app/globals.css`
   - Logo: `public/icons/`
   - Fontes: `src/app/layout.tsx`

4. **Deploy**
   - Veja `README.md` seção Deploy
   - Configure variáveis de ambiente no Vercel/Railway
   - Rode migrations em produção

## 📞 Ajuda

- **Documentação:** `README.md`
- **Issues:** Reporte bugs no repositório
- **Suporte:** Contacte a equipe CyberCode360

---

**Última atualização:** 2024
