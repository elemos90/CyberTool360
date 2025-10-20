-- ====================================================
-- Correção: Atualizar apps com URLs que funcionam
-- ====================================================

-- 1. Atualizar Portal de Cibersegurança para Google Sheets
UPDATE App 
SET 
  name = 'Google Sheets',
  slug = 'google-sheets',
  description = 'Planilhas online do Google.',
  url = 'https://docs.google.com/spreadsheets',
  openMode = 'INTERNAL',
  allowlistDomains = 'docs.google.com,accounts.google.com',
  icon = 'Sheet',
  tags = 'produtividade,planilhas'
WHERE slug = 'portal-ciberseguranca';

-- 2. Atualizar Gestor de Exames para Notion
UPDATE App 
SET 
  name = 'Notion',
  slug = 'notion',
  description = 'Workspace all-in-one para notas e projetos.',
  url = 'https://notion.so',
  openMode = 'INTERNAL',
  allowlistDomains = 'notion.so,www.notion.so',
  icon = 'BookOpen',
  tags = 'produtividade,notas'
WHERE slug = 'gestor-exames';

-- 3. Verificar resultado
SELECT slug, name, url, openMode, allowlistDomains 
FROM App 
WHERE slug IN ('google-sheets', 'notion', 'lovable');

-- ====================================================
-- Ou crie novos apps manualmente via Admin
-- ====================================================

-- Opção: Deletar apps antigos e criar novos via /admin
-- DELETE FROM App WHERE slug IN ('portal-ciberseguranca', 'gestor-exames');

-- Depois vá em http://localhost:3001/admin e clique "+ Nova App"
