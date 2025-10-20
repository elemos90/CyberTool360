-- ====================================================
-- Apps que REALMENTE funcionam em modo INTERNAL
-- ====================================================

-- 1. CodePen - Playground de código
UPDATE App 
SET 
  name = 'CodePen',
  slug = 'codepen',
  description = 'Playground online para HTML, CSS e JavaScript.',
  url = 'https://codepen.io',
  openMode = 'INTERNAL',
  allowlistDomains = 'codepen.io,cdpn.io,s.codepen.io',
  icon = 'Code',
  tags = 'dev,code,playground'
WHERE slug = 'google-sheets';

-- 2. StackBlitz - IDE online
UPDATE App 
SET 
  name = 'StackBlitz',
  slug = 'stackblitz',
  description = 'IDE online para desenvolvimento web.',
  url = 'https://stackblitz.com',
  openMode = 'INTERNAL',
  allowlistDomains = 'stackblitz.com',
  icon = 'Box',
  tags = 'dev,ide,code'
WHERE slug = 'notion';

-- 3. Configurar Google Sheets como EXTERNAL
UPDATE App 
SET 
  openMode = 'EXTERNAL',
  allowlistDomains = ''
WHERE name = 'Google Sheets';

-- Verificar
SELECT slug, name, url, openMode, allowlistDomains 
FROM App 
WHERE slug IN ('codepen', 'stackblitz', 'lovable');
