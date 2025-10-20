#!/usr/bin/env node

/**
 * Gera um JWT Secret seguro para produção
 * 
 * Uso:
 *   node generate-jwt-secret.js
 */

const crypto = require('crypto');

// Gera uma chave aleatória de 32 bytes (256 bits)
const secret = crypto.randomBytes(32).toString('hex');

console.log('\n🔐 JWT Secret gerado com sucesso!\n');
console.log('Copie o valor abaixo para o seu .env em produção:\n');
console.log(`JWT_SECRET="${secret}"`);
console.log('\n⚠️  ATENÇÃO: Guarde este valor em local seguro!');
console.log('Não compartilhe ou commite este secret no git.\n');
