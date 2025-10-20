# 🚀 Deploy via cPanel - CyberTool360

Guia completo para fazer deploy do CyberTool360 em hosting com cPanel que suporta Node.js.

---

## 📋 Pré-requisitos do Hosting

### ✅ O que PRECISA estar disponível:

- [ ] **Node.js 18+** (via cPanel Node.js Selector ou SSH)
- [ ] **SSH Access** (Terminal)
- [ ] **MySQL Database** (geralmente incluído)
- [ ] **Git** (para clonar projeto)
- [ ] **Process Manager** (PM2 ou similar)

### 🔍 Como Verificar

1. **Login no cPanel**: `https://cybertool360.cycode.net:2083`
2. **Procurar por**:
   - "Setup Node.js App" ou "Node.js Selector"
   - "Terminal" ou "SSH Access"
   - "MySQL Databases"

---

## ⚠️ Atenção: Nem Todo cPanel Suporta Node.js

### Se NÃO tiver "Setup Node.js App":

❌ **Hosting não suporta aplicações Node.js**  
✅ **Solução**: Usar Vercel (veja `DEPLOY-VERCEL-QUICKSTART.md`)

### Se TIVER "Setup Node.js App":

✅ **Hosting suporta Node.js**  
✅ **Pode continuar este guia**

---

## 🎯 Opção 1: Deploy via cPanel Node.js App (FÁCIL)

### Passo 1: Configurar MySQL Database

1. **cPanel → MySQL Databases**

2. **Criar Database:**
   - Nome: `cycodene_cybertool360`
   - Criar

3. **Criar Usuário:**
   - Usuário: `cycodene_ctuser`
   - Senha: (gerar senha forte)
   - Criar

4. **Adicionar Usuário ao Database:**
   - Selecionar usuário: `cycodene_ctuser`
   - Selecionar database: `cycodene_cybertool360`
   - Privilégios: **ALL PRIVILEGES**
   - Salvar

5. **Anotar credenciais:**
   ```
   Host: localhost
   Database: cycodene_cybertool360
   User: cycodene_ctuser
   Password: [senha gerada]
   ```

---

### Passo 2: Upload do Projeto

#### Método A: Via Git (Recomendado)

1. **cPanel → Terminal**

2. **Navegar para diretório:**
   ```bash
   cd ~
   # ou
   cd public_html
   ```

3. **Clonar repositório:**
   ```bash
   git clone https://github.com/SEU-USUARIO/cybertool360.git
   cd cybertool360
   ```

#### Método B: Via File Manager + ZIP

1. **No seu PC, criar ZIP do projeto:**
   ```bash
   # Excluir node_modules e .next antes
   rm -rf node_modules .next
   zip -r cybertool360.zip .
   ```

2. **cPanel → File Manager**

3. **Upload do ZIP** para `public_html/`

4. **Extrair ZIP**

5. **cPanel → Terminal:**
   ```bash
   cd public_html/cybertool360
   ```

---

### Passo 3: Configurar Node.js App no cPanel

1. **cPanel → Setup Node.js App**

2. **Create Application:**
   - **Node.js version**: 18.x ou superior
   - **Application mode**: Production
   - **Application root**: `public_html/cybertool360` (ou caminho correto)
   - **Application URL**: `cybertool360.cycode.net`
   - **Application startup file**: `server.js` (vamos criar)

3. **Clicar em "Create"**

---

### Passo 4: Criar Arquivo de Servidor

**No Terminal do cPanel:**

```bash
cd ~/public_html/cybertool360
nano server.js
```

**Conteúdo do `server.js`:**

```javascript
const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');

const dev = process.env.NODE_ENV !== 'production';
const hostname = 'localhost';
const port = process.env.PORT || 3000;

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true);
      await handle(req, res, parsedUrl);
    } catch (err) {
      console.error('Error occurred handling', req.url, err);
      res.statusCode = 500;
      res.end('Internal server error');
    }
  }).listen(port, (err) => {
    if (err) throw err;
    console.log(`> Ready on http://${hostname}:${port}`);
  });
});
```

**Salvar**: `Ctrl+O`, `Enter`, `Ctrl+X`

---

### Passo 5: Configurar Variáveis de Ambiente

**No Terminal:**

```bash
cd ~/public_html/cybertool360
nano .env
```

**Conteúdo do `.env`:**

```bash
# Database
DATABASE_URL="mysql://cycodene_ctuser:SUA_SENHA@localhost:3306/cycodene_cybertool360"

# JWT Secret (gerar novo)
JWT_SECRET="GERAR_NOVO_COM_generate-jwt-secret.js"

# App
NODE_ENV="production"
NEXT_PUBLIC_APP_URL="https://cybertool360.cycode.net"

# CSP
CSP_DEFAULT="'self'"
```

**Gerar JWT Secret:**

```bash
node generate-jwt-secret.js
# Copiar o valor gerado e colar no .env
```

**Salvar**: `Ctrl+O`, `Enter`, `Ctrl+X`

---

### Passo 6: Instalar Dependências

**No Terminal:**

```bash
cd ~/public_html/cybertool360
npm install
```

**Se der erro de memória:**

```bash
npm install --prefer-offline --no-audit
```

---

### Passo 7: Rodar Migrations

```bash
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
```

---

### Passo 8: Build da Aplicação

```bash
npm run build
```

**⚠️ Nota:** Este passo pode demorar 2-5 minutos.

---

### Passo 9: Iniciar Aplicação no cPanel

1. **cPanel → Setup Node.js App**

2. **Encontrar sua aplicação**

3. **Clicar em "Start"** ou "Restart"

4. **Verificar Status**: Deve mostrar "Running"

---

### Passo 10: Configurar .htaccess (Proxy Reverso)

**Criar/Editar `.htaccess` em `public_html/`:**

```bash
cd ~/public_html
nano .htaccess
```

**Conteúdo:**

```apache
# Ativar Rewrite
RewriteEngine On

# Se for domínio principal
RewriteCond %{HTTP_HOST} ^cybertool360\.cycode\.net$ [NC]
RewriteCond %{REQUEST_URI} !^/\.well-known/
RewriteRule ^(.*)$ http://127.0.0.1:3000/$1 [P,L]

# Headers de segurança
<IfModule mod_headers.c>
    Header always set X-Content-Type-Options "nosniff"
    Header always set X-XSS-Protection "1; mode=block"
    Header always set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>

# Habilitar compressão
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css application/javascript application/json
</IfModule>
```

**Salvar**: `Ctrl+O`, `Enter`, `Ctrl+X`

---

### Passo 11: Configurar SSL

1. **cPanel → SSL/TLS Status**

2. **Selecionar domínio**: `cybertool360.cycode.net`

3. **Run AutoSSL** (Let's Encrypt gratuito)

4. **Aguardar** certificado ser instalado

---

### Passo 12: Testar

1. **Abrir navegador**: `https://cybertool360.cycode.net`

2. **Deve aparecer** a página de login/signup

3. **Criar primeira conta** (será ADMIN)

---

## 🎯 Opção 2: Deploy via SSH + PM2 (AVANÇADO)

### Passo 1: Acesso SSH

```bash
ssh cycodene@57.128.126.160
# Ou via cPanel → Terminal
```

---

### Passo 2: Instalar PM2

```bash
npm install -g pm2
```

**Se não tiver permissão global:**

```bash
npm install pm2 --save
```

---

### Passo 3: Criar Ecosystem File

```bash
cd ~/public_html/cybertool360
nano ecosystem.config.js
```

**Conteúdo:**

```javascript
module.exports = {
  apps: [{
    name: 'cybertool360',
    script: 'server.js',
    cwd: '/home/cycodene/public_html/cybertool360',
    instances: 1,
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_file: './logs/combined.log',
    time: true
  }]
};
```

---

### Passo 4: Criar Diretório de Logs

```bash
mkdir logs
```

---

### Passo 5: Iniciar com PM2

```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

---

### Passo 6: Verificar Status

```bash
pm2 status
pm2 logs cybertool360
```

---

## 🔧 Comandos Úteis

### Reiniciar Aplicação

**Via cPanel:**
- Setup Node.js App → Restart

**Via PM2:**
```bash
pm2 restart cybertool360
```

---

### Ver Logs

**Via cPanel:**
- Setup Node.js App → Application Logs

**Via PM2:**
```bash
pm2 logs cybertool360
pm2 logs cybertool360 --lines 100
```

---

### Atualizar Código

```bash
cd ~/public_html/cybertool360
git pull
npm install
npm run build
pm2 restart cybertool360
```

---

### Rodar Migrations

```bash
cd ~/public_html/cybertool360
npx prisma migrate deploy
```

---

### Limpar Cache do Next.js

```bash
rm -rf .next
npm run build
```

---

## 🐛 Troubleshooting

### Aplicação não inicia

**Verificar logs:**
```bash
cd ~/public_html/cybertool360
cat logs/err.log
```

**Ou via cPanel:**
- Setup Node.js App → View Logs

---

### Erro "EADDRINUSE" (Porta em uso)

**Encontrar processo:**
```bash
lsof -i :3000
```

**Matar processo:**
```bash
kill -9 [PID]
```

**Ou via PM2:**
```bash
pm2 delete cybertool360
pm2 start ecosystem.config.js
```

---

### Erro de conexão com MySQL

**Testar conexão:**
```bash
mysql -h localhost -u cycodene_ctuser -p cycodene_cybertool360
```

**Verificar DATABASE_URL no `.env`:**
```bash
cat .env | grep DATABASE_URL
```

---

### Build falha por falta de memória

**Aumentar limite de memória:**
```bash
NODE_OPTIONS="--max-old-space-size=2048" npm run build
```

**Ou fazer build localmente e enviar `.next`:**
```bash
# No seu PC
npm run build
zip -r next-build.zip .next

# Enviar via cPanel File Manager
# Extrair no servidor
```

---

### 502 Bad Gateway

**Verificar se app está rodando:**
```bash
pm2 status
curl http://localhost:3000
```

**Verificar .htaccess:**
- Deve ter `RewriteRule` apontando para porta correta

---

### Permissões negadas

**Ajustar permissões:**
```bash
cd ~/public_html
chmod -R 755 cybertool360
chown -R cycodene:cycodene cybertool360
```

---

## 📊 Checklist de Deploy

### Pré-Deploy

- [ ] Hosting tem Node.js 18+
- [ ] SSH access disponível
- [ ] MySQL database criado
- [ ] Git instalado (ou projeto em ZIP)

### Deploy

- [ ] Projeto clonado/enviado
- [ ] `server.js` criado
- [ ] `.env` configurado com credenciais corretas
- [ ] `npm install` executado
- [ ] Migrations rodadas
- [ ] Build concluído (`npm run build`)
- [ ] App iniciado (cPanel ou PM2)
- [ ] `.htaccess` configurado
- [ ] SSL instalado

### Pós-Deploy

- [ ] Aplicação acessível via HTTPS
- [ ] Login funciona
- [ ] Apps carregam
- [ ] Admin panel acessível
- [ ] Logs sem erros críticos

---

## 💰 Custos

### cPanel com Node.js

**Geralmente incluído no hosting:**
- ✅ MySQL database
- ✅ SSL (Let's Encrypt grátis)
- ✅ Node.js support
- ✅ SSH access

**Custo adicional:** R$ 0,00 (já incluído)

---

## 🔄 CI/CD Automático (Opcional)

### Webhook do GitHub

1. **No servidor, criar script:**

```bash
nano ~/webhook-deploy.sh
```

**Conteúdo:**
```bash
#!/bin/bash
cd ~/public_html/cybertool360
git pull
npm install
npm run build
pm2 restart cybertool360
```

**Tornar executável:**
```bash
chmod +x ~/webhook-deploy.sh
```

2. **GitHub → Settings → Webhooks**
3. **Add webhook** apontando para script

---

## 📈 Monitoramento

### PM2 Monitoring

```bash
pm2 install pm2-logrotate
pm2 set pm2-logrotate:max_size 10M
pm2 set pm2-logrotate:retain 7
```

### cPanel Metrics

- **cPanel → Metrics**
- CPU Usage
- Memory Usage
- Bandwidth

---

## ⚠️ Limitações do cPanel

### vs. Vercel/Railway

| Feature | cPanel | Vercel |
|---------|--------|--------|
| Deploy automático | ❌ Manual | ✅ Automático |
| CDN global | ❌ Não | ✅ Sim |
| Edge Functions | ❌ Não | ✅ Sim |
| Serverless | ❌ Não | ✅ Sim |
| Custo | $ Hosting | ✅ Grátis |
| Manutenção | 🔧 Manual | ✅ Automática |

---

## ✅ Conclusão

### cPanel é viável SE:

✅ Hosting suporta Node.js 18+  
✅ Tem SSH access  
✅ Disposto a fazer manutenção manual  
✅ Já paga pelo hosting

### Vercel é melhor SE:

✅ Quer deploy automático  
✅ Quer zero manutenção  
✅ Não quer custo extra  
✅ Quer CDN global

---

## 📞 Suporte

**Problemas com cPanel:**
- Contactar suporte do hosting
- Verificar documentação do provedor

**Problemas com o projeto:**
- Ver logs: `pm2 logs` ou cPanel logs
- Consultar: `TROUBLESHOOTING-EDIT.md`

---

**Boa sorte com o deploy! 🚀**

---

**Desenvolvido com ❤️ pela CyberCode360**
