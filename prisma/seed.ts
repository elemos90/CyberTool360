// prisma/seed.ts
/* eslint-disable no-console */
import { PrismaClient, Role, OpenMode } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // =========
  // ADMIN DEMO
  // =========
  const adminEmail = 'admin@cycode.net';
  const adminPassword = 'Trocar123!'; // troque após o primeiro login
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      password: passwordHash,
      name: 'Admin Demo',
      role: Role.ADMIN,
      avatarUrl: 'https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp',
    },
  });

  console.log('✅ Admin:', admin.email);

  // =========
  // CATEGORIAS
  // =========
  const categoriesData = [
    { name: 'Dev',            slug: 'dev',            icon: 'Code',      order: 1 },
    { name: 'Dados & IA',     slug: 'dados-ia',       icon: 'Brain',     order: 2 },
    { name: 'Cibersegurança', slug: 'ciberseguranca', icon: 'Shield',    order: 3 },
    { name: 'Educação',       slug: 'educacao',       icon: 'BookOpen',  order: 4 },
  ];

  const categories = await Promise.all(
    categoriesData.map((c) =>
      prisma.category.upsert({
        where: { slug: c.slug },
        update: { name: c.name, icon: c.icon, order: c.order },
        create: c,
      })
    )
  );

  const bySlug = Object.fromEntries(categories.map((c) => [c.slug, c]));
  console.log('✅ Categorias:', categories.map((c) => c.slug).join(', '));

  // =========
  // APPS (EXEMPLOS)
  // =========
  const appsData = [
    {
      name: 'CodePen',
      slug: 'codepen',
      description: 'Playground online para HTML, CSS e JavaScript.',
      url: 'https://codepen.io',
      openMode: OpenMode.INTERNAL,
      allowlistDomains: 'codepen.io,cdpn.io,s.codepen.io',
      icon: 'Code',
      tags: 'dev,code,playground',
      active: true,
      order: 1,
      categoryId: bySlug['dev'].id,
    },
    {
      name: 'StackBlitz',
      slug: 'stackblitz',
      description: 'IDE online para desenvolvimento web.',
      url: 'https://stackblitz.com',
      openMode: OpenMode.INTERNAL,
      allowlistDomains: 'stackblitz.com',
      icon: 'Box',
      tags: 'dev,ide,typescript',
      active: true,
      order: 2,
      categoryId: bySlug['dev'].id,
    },
    {
      name: 'Lovable',
      slug: 'lovable',
      description: 'IDE low-code assistida por IA.',
      url: 'https://lovable.dev',
      openMode: OpenMode.EXTERNAL,
      allowlistDomains: '',
      icon: 'Sparkles',
      tags: 'dev,ide',
      active: true,
      order: 3,
      categoryId: bySlug['dev'].id,
    },
    {
      name: 'Supabase',
      slug: 'supabase',
      description: 'DB, Auth, Storage e Functions.',
      url: 'https://supabase.com/dashboard',
      openMode: OpenMode.EXTERNAL,
      allowlistDomains: '',
      icon: 'Database',
      tags: 'dev,cloud',
      active: true,
      order: 4,
      categoryId: bySlug['dev'].id,
    },
    {
      name: 'Dashboards Power BI',
      slug: 'powerbi',
      description: 'Relatórios e análises para negócio.',
      url: 'https://app.powerbi.com',
      openMode: OpenMode.EXTERNAL,
      allowlistDomains: '',
      icon: 'BarChart3',
      tags: 'dados,bi',
      active: true,
      order: 5,
      categoryId: bySlug['dados-ia'].id,
    },
  ];

  const apps = await Promise.all(
    appsData.map((a) =>
      prisma.app.upsert({
        where: { slug: a.slug },
        update: {
          name: a.name,
          description: a.description,
          url: a.url,
          openMode: a.openMode,
          allowlistDomains: a.allowlistDomains,
          icon: a.icon,
          tags: a.tags,
          active: a.active,
          order: a.order,
          categoryId: a.categoryId,
        },
        create: a,
      })
    )
  );

  console.log('✅ Apps:', apps.map((a) => a.slug).join(', '));

  // =========
  // PINS (favoritos do admin demo)
  // =========
  const pinsData = [apps[0], apps[1]].map((app, i) => ({
    userId: admin.id,
    appId: app.id,
    order: i,
  }));

  await Promise.all(
    pinsData.map((p) =>
      prisma.pin.upsert({
        where: { userId_appId: { userId: p.userId, appId: p.appId } },
        update: { order: p.order },
        create: p,
      })
    )
  );

  console.log('✅ Pins criados para', admin.email);
  console.log('🎉 Seed finalizado com sucesso.');
}

main()
  .catch((e) => {
    console.error('❌ Seed falhou:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
