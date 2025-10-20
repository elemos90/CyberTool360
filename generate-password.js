// Script para gerar hash de senha
// Execute: node generate-password.js

const bcrypt = require('bcrypt');

async function generateHash() {
  const password = 'Trocar123!';
  const hash = await bcrypt.hash(password, 10);
  
  console.log('\n===========================================');
  console.log('SENHA ADMIN PARA COPIAR NO SQL');
  console.log('===========================================');
  console.log('Senha original:', password);
  console.log('Hash bcrypt:');
  console.log(hash);
  console.log('===========================================\n');
  console.log('COPIE o hash acima e use no seed-manual.sql');
  console.log('na linha do INSERT INTO User, campo password');
  console.log('\n');
}

generateHash().catch(console.error);
