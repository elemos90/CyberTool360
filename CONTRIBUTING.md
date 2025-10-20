# Guia de Contribuição - CyberTool360

Obrigado pelo interesse em contribuir para o CyberTool360! 🎉

## 📋 Antes de Começar

1. **Familiarize-se com o projeto**
   - Leia o `README.md`
   - Siga o `SETUP.md` para rodar localmente
   - Explore a aplicação

2. **Verifique issues existentes**
   - Procure por issues relacionadas
   - Comente na issue se quiser trabalhar nela

3. **Crie uma issue (se necessário)**
   - Descreva o bug ou feature
   - Aguarde feedback antes de implementar

## 🔧 Setup para Desenvolvimento

```bash
# Fork e clone o repositório
git clone https://github.com/seu-usuario/cybertool360.git
cd cybertool360

# Instalar dependências
npm install

# Configurar .env
cp .env.example .env
# Edite .env com suas configurações

# Setup do banco
npm run db:setup

# Rodar em dev
npm run dev
```

## 🌿 Workflow Git

### Branches

- `main` - Produção estável
- `develop` - Desenvolvimento ativo
- `feature/nome-da-feature` - Novas features
- `fix/nome-do-bug` - Correções de bugs
- `docs/descricao` - Documentação

### Processo

```bash
# Criar branch a partir de develop
git checkout develop
git pull origin develop
git checkout -b feature/minha-feature

# Fazer commits
git add .
git commit -m "feat: adiciona funcionalidade X"

# Push
git push origin feature/minha-feature

# Criar Pull Request no GitHub
```

## 📝 Convenções de Commit

Seguimos [Conventional Commits](https://www.conventionalcommits.org/):

```
tipo(escopo): descrição curta

[corpo opcional]

[rodapé opcional]
```

### Tipos

- `feat` - Nova funcionalidade
- `fix` - Correção de bug
- `docs` - Documentação
- `style` - Formatação (não afeta código)
- `refactor` - Refatoração
- `perf` - Melhoria de performance
- `test` - Testes
- `chore` - Tarefas de build/CI

### Exemplos

```bash
feat(launcher): adiciona drag & drop para apps
fix(auth): corrige logout em mobile
docs(readme): atualiza instruções de setup
refactor(api): simplifica validação de apps
```

## 🎨 Padrões de Código

### TypeScript

- Use TypeScript estrito
- Tipagem explícita quando necessário
- Evite `any` (use `unknown` se necessário)

```typescript
// ✅ Bom
interface User {
  id: string;
  email: string;
}

const getUser = async (id: string): Promise<User> => {
  // ...
}

// ❌ Evitar
const getUser = async (id: any): Promise<any> => {
  // ...
}
```

### React/Next.js

- Use Server Components por padrão
- Client Components apenas quando necessário (`"use client"`)
- Prefira named exports para componentes
- Use hooks do React corretamente

```tsx
// ✅ Bom
"use client"

import { useState } from "react"

export function MyComponent() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>
}
```

### Tailwind CSS

- Use classes do Tailwind
- Agrupe classes com `cn()` de `@/lib/utils`
- Responsividade mobile-first

```tsx
// ✅ Bom
<div className={cn(
  "flex items-center gap-2",
  "md:gap-4 lg:gap-6",
  isActive && "bg-primary"
)}>
```

### Prisma

- Nomeie models no singular (User, App, Category)
- Use camelCase para campos
- Sempre adicione índices necessários

```prisma
model App {
  id        String   @id @default(cuid())
  name      String
  slug      String   @unique
  createdAt DateTime @default(now())
  
  @@index([slug])
}
```

## 🧪 Testes

```bash
# Rodar testes (quando implementados)
npm test

# Testes específicos
npm test -- --grep "App Card"

# Coverage
npm run test:coverage
```

## 📚 Estrutura de Arquivos

Ao adicionar novos arquivos:

```
src/
├── app/
│   ├── (auth)/          # Rotas de autenticação
│   ├── api/             # API routes
│   └── [feature]/       # Feature pages
├── components/
│   ├── ui/              # Componentes shadcn/ui
│   └── [feature]/       # Componentes específicos
└── lib/
    └── [utility].ts     # Utilitários e helpers
```

## 🔒 Segurança

- **Nunca** commite `.env` ou credenciais
- Use variáveis de ambiente para secrets
- Valide inputs com Zod
- Sanitize URLs e dados do usuário
- Siga práticas OWASP

## 📦 Pull Requests

### Checklist

- [ ] Código segue os padrões do projeto
- [ ] Commits seguem Conventional Commits
- [ ] Código foi testado localmente
- [ ] Documentação foi atualizada (se necessário)
- [ ] Sem console.logs desnecessários
- [ ] Build passa sem erros (`npm run build`)
- [ ] Lighthouse score mantém >= 90

### Descrição do PR

```markdown
## Descrição
Breve descrição do que foi feito

## Tipo de Mudança
- [ ] Bug fix
- [ ] Nova feature
- [ ] Breaking change
- [ ] Documentação

## Como Testar
1. Passo 1
2. Passo 2
3. ...

## Screenshots (se aplicável)
[Cole screenshots aqui]

## Checklist
- [ ] Código testado localmente
- [ ] Documentação atualizada
- [ ] Sem erros no build
```

## 🐛 Reportar Bugs

Use o template de issue:

```markdown
**Descrição do Bug**
Descrição clara e concisa do bug.

**Como Reproduzir**
1. Vá para '...'
2. Clique em '....'
3. Veja o erro

**Comportamento Esperado**
O que deveria acontecer

**Screenshots**
Se aplicável, adicione screenshots

**Ambiente:**
 - OS: [e.g. Windows 11]
 - Browser: [e.g. Chrome 120]
 - Versão: [e.g. 1.0.0]

**Contexto Adicional**
Qualquer outra informação relevante
```

## 💡 Sugerir Features

```markdown
**A feature resolve um problema? Descreva.**
Descrição clara do problema.

**Solução Desejada**
Como você gostaria que funcionasse.

**Alternativas Consideradas**
Outras soluções que você pensou.

**Contexto Adicional**
Screenshots, mockups, etc.
```

## 📞 Dúvidas?

- Abra uma issue com label `question`
- Contacte a equipe CyberCode360
- Veja a documentação no `README.md`

---

**Obrigado por contribuir! 🙏**
