# 📖 CyberTool360 - Índice de Navegação

Bem-vindo ao CyberTool360! Este índice ajuda a navegar pela documentação.

## 🚀 Começar Rapidamente

**Nunca usou o projeto?** Comece aqui:

1. **[QUICKSTART.md](./QUICKSTART.md)** ⚡ - Setup em 5 minutos
2. **[SETUP.md](./SETUP.md)** 📋 - Instruções detalhadas de instalação

## 📚 Documentação Principal

### Para Usuários
- **[README.md](./README.md)** 📘 - Documentação completa do projeto
- **[CHANGELOG.md](./CHANGELOG.md)** 📝 - Histórico de versões e mudanças

### Para Desenvolvedores
- **[CONTRIBUTING.md](./CONTRIBUTING.md)** 🤝 - Como contribuir
- **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** 📊 - Resumo técnico do projeto

### Para DevOps
- **[DEPLOY.md](./DEPLOY.md)** 🚢 - Deploy em produção
- **[CHECKLIST.md](./CHECKLIST.md)** ✅ - Checklist de verificação

### Para Segurança
- **[SECURITY.md](./SECURITY.md)** 🔐 - Sistema de CSP e Segurança

## 🗂️ Estrutura do Projeto

```
CyberTool360/
│
├── 📚 Documentação (você está aqui!)
│   ├── INDEX.md ...................... Este arquivo
│   ├── README.md ..................... Documentação principal
│   ├── QUICKSTART.md ................. Início rápido (5 min)
│   ├── SETUP.md ...................... Setup detalhado
│   ├── DEPLOY.md ..................... Deploy produção
│   ├── SECURITY.md ................... Sistema CSP e Segurança
│   ├── CONTRIBUTING.md ............... Guia contribuição
│   ├── PROJECT_SUMMARY.md ............ Resumo técnico
│   ├── CHECKLIST.md .................. Checklist verificação
│   └── CHANGELOG.md .................. Notas de versão
│
├── 🗄️ Database
│   └── prisma/
│       ├── schema.prisma ............. Schema do database
│       └── seed.ts ................... Dados demo
│
├── 🌐 Frontend
│   └── src/
│       ├── app/ ...................... Páginas Next.js
│       │   ├── page.tsx .............. Launcher (home)
│       │   ├── (auth)/ ............... Login/Signup
│       │   ├── app/[slug]/ ........... Janela interna
│       │   ├── profile/ .............. Perfil usuário
│       │   └── admin/ ................ Painel admin
│       │
│       ├── components/ ............... Componentes React
│       │   ├── ui/ ................... shadcn/ui
│       │   ├── app-card.tsx .......... Card de app
│       │   ├── theme-toggle.tsx ...... Toggle dark/light
│       │   └── ...
│       │
│       └── lib/ ...................... Bibliotecas
│           ├── auth.ts ............... Autenticação
│           ├── prisma.ts ............. Cliente Prisma
│           ├── utils.ts .............. Utilitários
│           └── validations.ts ........ Validações Zod
│
├── 🔌 API
│   └── src/app/api/
│       ├── auth/ ..................... Rotas autenticação
│       ├── apps/ ..................... CRUD apps
│       ├── categories/ ............... CRUD categorias
│       ├── pins/ ..................... Favoritos
│       ├── metrics/ .................. Métricas
│       └── me/ ....................... Usuário atual
│
├── 📱 PWA
│   └── public/
│       ├── manifest.json ............. Web App Manifest
│       ├── sw.js ..................... Service Worker
│       └── icons/ .................... Ícones PWA
│
└── ⚙️ Configuração
    ├── package.json .................. Dependências
    ├── tsconfig.json ................. TypeScript
    ├── tailwind.config.ts ............ Tailwind
    ├── next.config.js ................ Next.js
    ├── .env.example .................. Template variáveis
    └── .eslintrc.json ................ ESLint
```

## 🎯 Guias por Objetivo

### Quero instalar e rodar localmente
1. [QUICKSTART.md](./QUICKSTART.md) - Passo a passo rápido
2. [SETUP.md](./SETUP.md) - Se tiver problemas

### Quero fazer deploy em produção
1. [DEPLOY.md](./DEPLOY.md) - Guia completo de deploy
2. [CHECKLIST.md](./CHECKLIST.md) - Verificar antes do deploy

### Quero contribuir com código
1. [CONTRIBUTING.md](./CONTRIBUTING.md) - Convenções e workflow
2. [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) - Entender arquitetura

### Quero customizar o projeto
1. [README.md](./README.md) - Seção "Customização"
2. `prisma/seed.ts` - Editar apps e categorias
3. `src/app/globals.css` - Customizar cores

### Quero entender o código
1. [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) - Visão geral
2. [README.md](./README.md) - Documentação técnica
3. Código fonte (bem comentado!)

## 📋 Fluxos Principais

### Setup Inicial
```
QUICKSTART.md → Instalar deps → Configurar .env → db:setup → npm run dev
```

### Desenvolvimento
```
Ler CONTRIBUTING.md → Criar branch → Desenvolver → Testar → PR
```

### Deploy
```
Ler DEPLOY.md → Escolher plataforma → Configurar → Rodar migrations → Deploy
```

### Verificação
```
CHECKLIST.md → Testar funcionalidades → Lighthouse → Aprovado!
```

## 🔍 Busca Rápida

### Comandos
- **Desenvolvimento**: `npm run dev`
- **Build**: `npm run build`
- **Setup DB**: `npm run db:setup`
- **Seed**: `npm run db:seed`
- Ver mais: [README.md](./README.md#scripts)

### Credenciais Demo
- **Email**: admin@cycode.net
- **Senha**: Trocar123!
- Ver: [QUICKSTART.md](./QUICKSTART.md)

### Configuração
- **Database**: `.env` → DATABASE_URL
- **JWT**: `.env` → JWT_SECRET
- Ver: [SETUP.md](./SETUP.md#configurar-variáveis)

### Rotas
- **Home**: `/`
- **Login**: `/signin`
- **Admin**: `/admin`
- **App**: `/app/:slug`
- Ver: [README.md](./README.md#estrutura)

## 🆘 Resolução de Problemas

### Erro de instalação
→ [SETUP.md](./SETUP.md#troubleshooting)

### Erro de database
→ [SETUP.md](./SETUP.md#configurar-mysql)

### Erro no build
→ [DEPLOY.md](./DEPLOY.md#troubleshooting)

### Erro no deploy
→ [DEPLOY.md](./DEPLOY.md#troubleshooting-produção)

### Dúvidas gerais
→ [README.md](./README.md) ou abra uma issue

## 📊 Recursos por Skill Level

### 🌱 Iniciante
Comece com:
1. [QUICKSTART.md](./QUICKSTART.md)
2. [README.md](./README.md) - Seção "O que é"
3. Rodar localmente
4. Explorar a aplicação

### 🌿 Intermediário
Explore:
1. [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)
2. Código fonte
3. [CONTRIBUTING.md](./CONTRIBUTING.md)
4. Fazer pequenas contribuições

### 🌳 Avançado
Aprofunde-se em:
1. Arquitetura completa
2. [DEPLOY.md](./DEPLOY.md) - Deploy produção
3. Otimizações de performance
4. Extensões e integrações

## 🔗 Links Úteis

### Tecnologias Usadas
- [Next.js 14 Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/)

### Ferramentas
- [Vercel](https://vercel.com) - Deploy
- [PlanetScale](https://planetscale.com) - MySQL
- [Railway](https://railway.app) - Alternativa

### Comunidade
- GitHub Issues
- Equipe CyberCode360

## 📞 Suporte

**Tem dúvidas?**

1. Verifique a documentação relevante acima
2. Procure em [CHECKLIST.md](./CHECKLIST.md)
3. Veja [README.md](./README.md) FAQ
4. Abra uma issue no GitHub
5. Contacte a equipe CyberCode360

## ✅ Próximos Passos

**Novo no projeto?**

- [ ] Ler [QUICKSTART.md](./QUICKSTART.md)
- [ ] Instalar e rodar localmente
- [ ] Explorar a aplicação
- [ ] Ler [README.md](./README.md) completo

**Pronto para desenvolver?**

- [ ] Ler [CONTRIBUTING.md](./CONTRIBUTING.md)
- [ ] Ler [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)
- [ ] Setup ambiente de dev
- [ ] Fazer primeiro PR

**Pronto para produção?**

- [ ] Ler [DEPLOY.md](./DEPLOY.md)
- [ ] Escolher plataforma
- [ ] Seguir [CHECKLIST.md](./CHECKLIST.md)
- [ ] Deploy!

---

**Última atualização**: v1.0.0 - 2024

**Desenvolvido com ❤️ pela CyberCode360**
