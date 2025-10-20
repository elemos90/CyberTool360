import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { userAgent } from 'next/server';

/**
 * Constrói o frame-src dinâmico baseado na allowlist de domínios do app
 */
function buildFrameSrc(allowlist?: string | null): string {
  const list = (allowlist ?? '')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);

  // Sempre permitir self (o host da própria app)
  const sources = new Set<string>(["'self'"]);

  // Normaliza domínios (adiciona https:// prefix se vier só o host)
  for (const d of list) {
    if (d.startsWith('http://') || d.startsWith('https://')) {
      sources.add(d);
    } else {
      sources.add(`https://${d}`);
    }
  }
  
  return [...sources].join(' ');
}

/**
 * Constrói a Content-Security-Policy completa
 */
function buildCSP(frameSrc: string): string {
  const directives = [
    `default-src 'self'`,
    `base-uri 'self'`,
    `frame-ancestors 'none'`,
    `object-src 'none'`,
    `img-src 'self' data: https:`,
    `style-src 'self' 'unsafe-inline'`,
    `script-src 'self'`,
    `connect-src 'self' https:`,
    `frame-src ${frameSrc}`,
  ];
  return directives.join('; ');
}

/**
 * Route Handler: /internal/[slug]
 * Renderiza uma página HTML com CSP dinâmico e iframe sandbox para o app
 */
export async function GET(
  req: Request,
  { params }: { params: { slug: string } }
) {
  const { slug } = params;

  // 1) Busca o app no database
  const app = await prisma.app.findUnique({ 
    where: { slug },
    include: { category: true }
  });

  if (!app || !app.active) {
    return NextResponse.json({ error: 'APP_NOT_FOUND' }, { status: 404 });
  }

  // 2) Decide se pode abrir internamente
  // openMode: INTERNAL | EXTERNAL | SMART
  // - INTERNAL: sempre interno
  // - EXTERNAL: nunca interno -> redireciona para nova aba
  // - SMART: se allowlist definido, abre interno; senão, externo
  const isInternal =
    app.openMode === 'INTERNAL' ||
    (app.openMode === 'SMART' && !!app.allowlistDomains);

  if (!isInternal) {
    // fallback: redireciona para abrir em nova aba (seguro)
    return NextResponse.redirect(app.url, { status: 302 });
  }

  // 3) Monta frame-src dinâmico a partir do allowlist
  const frameSrc = buildFrameSrc(app.allowlistDomains);
  const csp = buildCSP(frameSrc);

  // 4) HTML com Topbar e IFrame sandbox
  const html = /* html */ `
<!doctype html>
<html lang="pt">
<head>
  <meta charset="utf-8" />
  <meta http-equiv="Content-Security-Policy" content="${csp}">
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${app.name} — CyberTool360</title>
  <style>
    :root { color-scheme: light dark; }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      margin: 0; 
      font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; 
      background: #0b1220; 
      color: #e5e7eb; 
      overflow: hidden;
    }
    .topbar { 
      display: flex; 
      align-items: center; 
      gap: .5rem; 
      padding: .5rem .75rem; 
      background: #0f172a; 
      border-bottom: 1px solid #1f2937; 
      position: sticky; 
      top: 0; 
      z-index: 10;
      box-shadow: 0 1px 3px rgba(0,0,0,.3);
    }
    .btn { 
      border: 1px solid #334155; 
      background: #0b1220; 
      color: #e2e8f0; 
      padding: .35rem .6rem; 
      border-radius: .5rem; 
      cursor: pointer;
      font-size: .875rem;
      font-family: inherit;
      transition: all .2s;
      text-decoration: none;
      display: inline-block;
    }
    .btn:hover { 
      background: #1e293b; 
      border-color: #475569;
    }
    .title { 
      font-weight: 600; 
      margin-left: .25rem; 
      flex: 1;
      font-size: .875rem;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .viewport { 
      margin-left: auto;
      min-width: 120px;
    }
    .frame-container {
      width: 100%;
      height: calc(100dvh - 48px);
      display: flex;
      justify-content: center;
      align-items: flex-start;
      background: #000;
      overflow: auto;
    }
    .frame { 
      width: 100%; 
      height: 100%; 
      border: 0; 
      display: block;
      background: #fff;
    }
    .frame.viewport-limited {
      max-width: var(--viewport-width);
      height: calc(100dvh - 48px);
      box-shadow: 0 0 20px rgba(0,0,0,.5);
    }
    @media (max-width: 640px) { 
      .title { display: none; }
      .btn { padding: .3rem .5rem; font-size: .813rem; }
      .viewport { min-width: 100px; }
    }
  </style>
</head>
<body>
  <div class="topbar">
    <button class="btn" onclick="history.back()" title="Voltar">◀ Voltar</button>
    <button class="btn" onclick="location.href='/'" title="Ir para Home">⌂ Home</button>
    <button class="btn" onclick="reloadFrame()" title="Recarregar app">⟳ Recarregar</button>
    <a class="btn" href="${app.url}" target="_blank" rel="noopener noreferrer" title="Abrir em nova aba">↗ Nova aba</a>
    <span class="title">${app.name}</span>
    <select class="btn viewport" onchange="resizeViewport(this.value)">
      <option value="full">Desktop</option>
      <option value="414">iPhone (414px)</option>
      <option value="768">Tablet (768px)</option>
      <option value="1024">Laptop (1024px)</option>
      <option value="1440">Desktop (1440px)</option>
    </select>
    <button class="btn" onclick="toggleFullscreen()" title="Tela cheia">⛶ Tela cheia</button>
  </div>
  <div class="frame-container" id="frame-container">
    <iframe
      id="ct-iframe"
      class="frame"
      referrerpolicy="no-referrer"
      sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
      src="${app.url}">
    </iframe>
  </div>

  <script>
    function reloadFrame() {
      const iframe = document.getElementById('ct-iframe');
      try {
        iframe.contentWindow.location.reload();
      } catch(e) {
        // Se cross-origin, recarrega mudando src
        iframe.src = iframe.src;
      }
    }

    function resizeViewport(value) {
      const frame = document.getElementById('ct-iframe');
      const container = document.getElementById('frame-container');
      
      if (value === 'full') {
        frame.classList.remove('viewport-limited');
        frame.style.removeProperty('--viewport-width');
        container.style.background = '#000';
      } else {
        frame.classList.add('viewport-limited');
        frame.style.setProperty('--viewport-width', value + 'px');
        container.style.background = '#1e293b';
      }
    }

    function toggleFullscreen() {
      const el = document.documentElement;
      if (!document.fullscreenElement) {
        el.requestFullscreen?.();
      } else {
        document.exitFullscreen?.();
      }
    }

    // Atalhos de teclado
    document.addEventListener('keydown', (e) => {
      // F5 ou Ctrl+R: recarregar frame
      if (e.key === 'F5' || (e.ctrlKey && e.key === 'r')) {
        e.preventDefault();
        reloadFrame();
      }
      // Esc: voltar
      if (e.key === 'Escape' && !document.fullscreenElement) {
        history.back();
      }
      // F11: fullscreen
      if (e.key === 'F11') {
        e.preventDefault();
        toggleFullscreen();
      }
    });
  </script>
</body>
</html>
  `.trim();

  const res = new NextResponse(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Security-Policy': csp,
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'no-referrer',
      'X-Content-Type-Options': 'nosniff',
      'X-XSS-Protection': '0',
    }
  });

  // Registrar métrica de forma assíncrona (não bloqueante)
  try {
    const ua = userAgent(req as any);
    const referer = req.headers.get('referer') || '';
    
    await prisma.metric.create({
      data: { 
        appId: app.id, 
        userAgent: ua.ua || 'Unknown',
        referrer: referer,
      }
    });
  } catch (error) {
    // Ignora erro de métrica para não afetar o carregamento do app
    console.error('Error saving metric:', error);
  }

  return res;
}
