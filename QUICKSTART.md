# ⚡ Início Rápido - 5 Minutos

## 1. Instalar Dependências (1 min)

```bash
npm install
```

## 2. Configurar .env (1 min)

Crie `.env` na raiz:

```env
DATABASE_URL="mysql://root:suasenha@localhost:3306/cybertool360"
JWT_SECRET="cole-chave-aleatoria-aqui"
NODE_ENV="development"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

**Gerar JWT_SECRET:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

## 3. Criar Database MySQL (1 min)

```sql
CREATE DATABASE cybertool360;
```

## 4. Setup Completo (1 min)

```bash
npm run db:setup
```

Isso faz:
- ✅ Gera Prisma Client
- ✅ Cria tabelas (migrations)
- ✅ Popula dados demo

## 5. Rodar! (1 min)

```bash
npm run dev
```

Acesse: **http://localhost:3000**

**Login demo:**
- Email: `admin@cycode.net`
- Senha: `Trocar123!`

---

## 🎯 Próximos Passos

### Customizar Apps

Edite `prisma/seed.ts` e rode:

```bash
npm run db:seed
```

### Adicionar Ícones PWA

Adicione em `public/icons/`:
- `icon-192.png`
- `icon-512.png`

### Deploy

Ver `DEPLOY.md` para instruções completas.

---

## 🆘 Problemas?

### Erro de conexão MySQL

```bash
# Verificar se MySQL está rodando
mysql -u root -p

# Se não existe o database
mysql -u root -p -e "CREATE DATABASE cybertool360;"
```

### Port 3000 ocupado

```bash
PORT=3001 npm run dev
```

### Prisma errors

```bash
# Regenerar client
npm run prisma:gen

# Reset completo (apaga dados!)
npm run prisma:reset
```

---

## 📚 Documentação Completa

- **Setup detalhado**: `SETUP.md`
- **Documentação**: `README.md`
- **Deploy**: `DEPLOY.md`
- **Contribuir**: `CONTRIBUTING.md`

---

**Pronto! Agora você tem o CyberTool360 rodando! 🚀**
