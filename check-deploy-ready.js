#!/usr/bin/env node

/**
 * Script de verificação pré-deploy
 * Verifica se o projeto está pronto para deploy em produção
 * 
 * Uso: node check-deploy-ready.js
 */

const fs = require('fs');
const path = require('path');

console.log('\n🔍 Verificando prontidão para deploy...\n');

let issues = 0;
let warnings = 0;

// Verificar arquivos essenciais
const requiredFiles = [
  'package.json',
  'next.config.js',
  'tsconfig.json',
  'prisma/schema.prisma',
  '.env.example',
];

console.log('📁 Verificando arquivos essenciais...');
requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`  ✅ ${file}`);
  } else {
    console.log(`  ❌ ${file} - FALTANDO`);
    issues++;
  }
});

// Verificar .env (não deve existir no repo)
console.log('\n🔒 Verificando segurança...');
if (fs.existsSync('.env')) {
  console.log('  ⚠️  .env existe - CERTIFIQUE-SE que está no .gitignore');
  warnings++;
} else {
  console.log('  ✅ .env não existe no repo');
}

// Verificar .gitignore
if (fs.existsSync('.gitignore')) {
  const gitignore = fs.readFileSync('.gitignore', 'utf8');
  if (gitignore.includes('.env')) {
    console.log('  ✅ .env está no .gitignore');
  } else {
    console.log('  ❌ .env NÃO está no .gitignore');
    issues++;
  }
  if (gitignore.includes('node_modules')) {
    console.log('  ✅ node_modules está no .gitignore');
  } else {
    console.log('  ❌ node_modules NÃO está no .gitignore');
    issues++;
  }
} else {
  console.log('  ❌ .gitignore não existe');
  issues++;
}

// Verificar package.json
console.log('\n📦 Verificando package.json...');
try {
  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  
  if (pkg.scripts.build) {
    console.log('  ✅ Script "build" existe');
  } else {
    console.log('  ❌ Script "build" não encontrado');
    issues++;
  }
  
  if (pkg.scripts.start) {
    console.log('  ✅ Script "start" existe');
  } else {
    console.log('  ❌ Script "start" não encontrado');
    issues++;
  }
  
  if (pkg.dependencies.next) {
    console.log(`  ✅ Next.js ${pkg.dependencies.next}`);
  } else {
    console.log('  ❌ Next.js não encontrado nas dependências');
    issues++;
  }
  
  if (pkg.dependencies['@prisma/client']) {
    console.log(`  ✅ Prisma Client ${pkg.dependencies['@prisma/client']}`);
  } else {
    console.log('  ❌ Prisma Client não encontrado');
    issues++;
  }
} catch (err) {
  console.log('  ❌ Erro ao ler package.json');
  issues++;
}

// Verificar Prisma
console.log('\n🗄️  Verificando Prisma...');
if (fs.existsSync('prisma/schema.prisma')) {
  const schema = fs.readFileSync('prisma/schema.prisma', 'utf8');
  
  if (schema.includes('datasource db')) {
    console.log('  ✅ Datasource configurado');
  } else {
    console.log('  ❌ Datasource não encontrado');
    issues++;
  }
  
  if (schema.includes('generator client')) {
    console.log('  ✅ Generator configurado');
  } else {
    console.log('  ❌ Generator não encontrado');
    issues++;
  }
} else {
  console.log('  ❌ schema.prisma não encontrado');
  issues++;
}

// Verificar migrations
if (fs.existsSync('prisma/migrations')) {
  const migrations = fs.readdirSync('prisma/migrations');
  if (migrations.length > 0) {
    console.log(`  ✅ ${migrations.length} migration(s) encontrada(s)`);
  } else {
    console.log('  ⚠️  Nenhuma migration encontrada');
    warnings++;
  }
} else {
  console.log('  ⚠️  Diretório de migrations não existe');
  warnings++;
}

// Verificar build (se existe)
console.log('\n🏗️  Verificando build...');
if (fs.existsSync('.next')) {
  console.log('  ✅ Pasta .next existe (build foi feito)');
  
  if (fs.existsSync('.next/BUILD_ID')) {
    const buildId = fs.readFileSync('.next/BUILD_ID', 'utf8').trim();
    console.log(`  ℹ️  Build ID: ${buildId}`);
  }
} else {
  console.log('  ⚠️  Pasta .next não existe (rode npm run build)');
  warnings++;
}

// Verificar documentação
console.log('\n📚 Verificando documentação...');
const docs = [
  'README.md',
  'DEPLOY.md',
  'DEPLOY-VERCEL-QUICKSTART.md',
  'DEPLOY-FTP-CHECKLIST.md',
];

docs.forEach(doc => {
  if (fs.existsSync(doc)) {
    console.log(`  ✅ ${doc}`);
  } else {
    console.log(`  ⚠️  ${doc} não encontrado`);
    warnings++;
  }
});

// Verificar Node version
console.log('\n🟢 Verificando Node.js...');
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.split('.')[0].substring(1));

if (majorVersion >= 18) {
  console.log(`  ✅ Node.js ${nodeVersion} (>= 18 requerido)`);
} else {
  console.log(`  ❌ Node.js ${nodeVersion} - VERSÃO MUITO ANTIGA (>= 18 requerido)`);
  issues++;
}

// Resumo
console.log('\n' + '='.repeat(50));
console.log('\n📊 RESUMO:\n');

if (issues === 0 && warnings === 0) {
  console.log('  🎉 TUDO OK! Projeto pronto para deploy!\n');
  console.log('  Próximo passo:');
  console.log('  1. Escolher plataforma (Vercel recomendado)');
  console.log('  2. Ler DEPLOY-VERCEL-QUICKSTART.md');
  console.log('  3. Fazer deploy!\n');
  process.exit(0);
} else {
  console.log(`  ⚠️  ${issues} problema(s) crítico(s)`);
  console.log(`  ⚠️  ${warnings} aviso(s)\n`);
  
  if (issues > 0) {
    console.log('  ❌ Corrija os problemas críticos antes do deploy.\n');
    process.exit(1);
  } else {
    console.log('  ⚠️  Projeto pode ser deployado, mas recomenda-se revisar os avisos.\n');
    process.exit(0);
  }
}
