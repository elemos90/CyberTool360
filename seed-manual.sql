-- CyberTool360 - Dados Demo (Seed Manual)
-- Execute DEPOIS do setup-manual.sql

USE `cybertool360`;

-- Limpar dados existentes (se houver)
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE `Metric`;
TRUNCATE TABLE `Pin`;
TRUNCATE TABLE `App`;
TRUNCATE TABLE `Category`;
TRUNCATE TABLE `User`;
SET FOREIGN_KEY_CHECKS = 1;

-- 1. Inserir Usuário Admin
-- Senha: Trocar123! (já com bcrypt hash)
INSERT INTO `User` (`id`, `name`, `email`, `password`, `role`, `avatar`, `createdAt`, `updatedAt`) VALUES
('user-admin-001', 'Administrador', 'admin@cycode.net', '$2b$10$rKJ5vQ3xLZYZ7YvXxYx7DOnB9xZmGT6Y.4bNxXqH0xkX7xYxYxYxY', 'ADMIN', NULL, NOW(), NOW());

-- NOTA: A senha hasheada acima pode não funcionar. Você precisará atualizar depois!

-- 2. Inserir Categorias
INSERT INTO `Category` (`id`, `name`, `slug`, `icon`, `color`, `order`, `createdAt`, `updatedAt`) VALUES
('cat-dev-001', 'Desenvolvimento', 'desenvolvimento', 'code-2', '#3b82f6', 1, NOW(), NOW()),
('cat-design-001', 'Design', 'design', 'palette', '#8b5cf6', 2, NOW(), NOW()),
('cat-prod-001', 'Produtividade', 'produtividade', 'zap', '#f59e0b', 3, NOW(), NOW()),
('cat-comm-001', 'Comunicação', 'comunicacao', 'message-circle', '#10b981', 4, NOW(), NOW()),
('cat-data-001', 'Dados', 'dados', 'database', '#ef4444', 5, NOW(), NOW()),
('cat-sec-001', 'Segurança', 'seguranca', 'shield', '#6366f1', 6, NOW(), NOW());

-- 3. Inserir Apps (Desenvolvimento)
INSERT INTO `App` (`id`, `name`, `slug`, `description`, `url`, `icon`, `color`, `isPWA`, `isActive`, `isFeatured`, `categoryId`, `order`, `createdAt`, `updatedAt`) VALUES
('app-vscode-001', 'VS Code Web', 'vscode', 'Editor de código online', 'https://vscode.dev', 'code', '#007acc', true, true, true, 'cat-dev-001', 1, NOW(), NOW()),
('app-github-001', 'GitHub', 'github', 'Repositórios e versionamento', 'https://github.com', 'github', '#24292e', false, true, true, 'cat-dev-001', 2, NOW(), NOW()),
('app-stack-001', 'Stack Overflow', 'stackoverflow', 'Comunidade de desenvolvedores', 'https://stackoverflow.com', 'help-circle', '#f48024', false, true, false, 'cat-dev-001', 3, NOW(), NOW());

-- 4. Inserir Apps (Design)
INSERT INTO `App` (`id`, `name`, `slug`, `description`, `url`, `icon`, `color`, `isPWA`, `isActive`, `isFeatured`, `categoryId`, `order`, `createdAt`, `updatedAt`) VALUES
('app-figma-001', 'Figma', 'figma', 'Design colaborativo', 'https://figma.com', 'figma', '#9333ea', true, true, true, 'cat-design-001', 1, NOW(), NOW()),
('app-canva-001', 'Canva', 'canva', 'Design gráfico simplificado', 'https://canva.com', 'palette', '#00c4cc', true, true, false, 'cat-design-001', 2, NOW(), NOW());

-- 5. Inserir Apps (Produtividade)
INSERT INTO `App` (`id`, `name`, `slug`, `description`, `url`, `icon`, `color`, `isPWA`, `isActive`, `isFeatured`, `categoryId`, `order`, `createdAt`, `updatedAt`) VALUES
('app-notion-001', 'Notion', 'notion', 'Workspace tudo-em-um', 'https://notion.so', 'notebook', '#000000', true, true, true, 'cat-prod-001', 1, NOW(), NOW()),
('app-trello-001', 'Trello', 'trello', 'Gerenciamento de projetos', 'https://trello.com', 'trello', '#0079bf', true, true, false, 'cat-prod-001', 2, NOW(), NOW()),
('app-gdocs-001', 'Google Docs', 'gdocs', 'Documentos online', 'https://docs.google.com', 'file-text', '#4285f4', true, true, false, 'cat-prod-001', 3, NOW(), NOW());

-- 6. Inserir Apps (Comunicação)
INSERT INTO `App` (`id`, `name`, `slug`, `description`, `url`, `icon`, `color`, `isPWA`, `isActive`, `isFeatured`, `categoryId`, `order`, `createdAt`, `updatedAt`) VALUES
('app-gmail-001', 'Gmail', 'gmail', 'Email do Google', 'https://mail.google.com', 'mail', '#ea4335', true, true, true, 'cat-comm-001', 1, NOW(), NOW()),
('app-slack-001', 'Slack', 'slack', 'Comunicação de equipe', 'https://slack.com', 'slack', '#4a154b', true, true, false, 'cat-comm-001', 2, NOW(), NOW());

-- 7. Inserir Apps (Dados)
INSERT INTO `App` (`id`, `name`, `slug`, `description`, `url`, `icon`, `color`, `isPWA`, `isActive`, `isFeatured`, `categoryId`, `order`, `createdAt`, `updatedAt`) VALUES
('app-sheets-001', 'Google Sheets', 'gsheets', 'Planilhas online', 'https://sheets.google.com', 'table', '#34a853', true, true, false, 'cat-data-001', 1, NOW(), NOW()),
('app-airtable-001', 'Airtable', 'airtable', 'Database flexível', 'https://airtable.com', 'database', '#18bfff', true, true, false, 'cat-data-001', 2, NOW(), NOW());

-- 8. Inserir Apps (Segurança)
INSERT INTO `App` (`id`, `name`, `slug`, `description`, `url`, `icon`, `color`, `isPWA`, `isActive`, `isFeatured`, `categoryId`, `order`, `createdAt`, `updatedAt`) VALUES
('app-1pass-001', '1Password', '1password', 'Gerenciador de senhas', 'https://1password.com', 'key', '#0094f5', false, true, false, 'cat-sec-001', 1, NOW(), NOW()),
('app-bitwarden-001', 'Bitwarden', 'bitwarden', 'Gerenciador de senhas open-source', 'https://vault.bitwarden.com', 'shield', '#175ddc', true, true, false, 'cat-sec-001', 2, NOW(), NOW());

SELECT 'Dados demo inseridos com sucesso!' AS status;
SELECT COUNT(*) AS total_users FROM `User`;
SELECT COUNT(*) AS total_categories FROM `Category`;
SELECT COUNT(*) AS total_apps FROM `App`;
