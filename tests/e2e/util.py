"""
Utilitários dos testes de ponta a ponta (Playwright, Python).

Rodam contra o build de demonstração (sem banco), servido localmente:
    npx vite build --mode demo --outDir /tmp/demo
    npx vite preview --outDir /tmp/demo --port 4173
"""
import os
from playwright.async_api import Page

BASE = os.environ.get('BASE_URL', 'http://localhost:4173/planejamento-aula/')

TELAS = {
    'celular-p': (360, 640, True),
    'celular': (390, 844, True),
    'tablet': (768, 1024, True),
    'tablet-h': (1024, 768, True),
    'notebook': (1366, 768, False),
    'desktop': (1440, 900, False),
    'ultrawide': (2560, 1080, False),
}


async def preparar(page: Page, tema='escolar', modo='light'):
    """Abre o sistema limpo, com o tema e o modo escolhidos."""
    await page.goto(BASE)
    await page.evaluate(f"localStorage.clear(); sessionStorage.clear(); localStorage.setItem('tema-v2','{tema}'); localStorage.setItem('revista-modo','{modo}')")
    await page.goto(BASE)
    await page.wait_for_timeout(250)


async def entrar(page: Page, nome='Julio Cesar', projeto=True):
    """Entra com um perfil e, se pedido, escolhe o calendário recomendado para o projeto."""
    await page.locator(f'.perfil-card:has-text("{nome}")').click()
    await page.fill('input[type=password]', '123456')
    await page.locator('button:has-text("Entrar")').click()
    await page.wait_for_timeout(400)
    if projeto:
        await page.goto(BASE + '#recorte')
        await page.locator('text=Recomendação para o projeto').first.click()
        await page.wait_for_timeout(250)


# Verifica estouro horizontal e alvos de toque pequenos na tela atual.
CHECAR_LAYOUT = """() => {
  const W = innerWidth, fora = [], pequenos = [];
  for (const e of document.querySelectorAll('body *')) {
    const r = e.getBoundingClientRect(); if (!r.width || !r.height) continue;
    if (getComputedStyle(e).visibility === 'hidden') continue;
    let p = e.parentElement, cortado = false;
    while (p) { const s = getComputedStyle(p); if (/(auto|scroll|hidden)/.test(s.overflowX) && p !== document.body && p !== document.documentElement) { cortado = true; break } p = p.parentElement }
    if (!cortado && (r.right > W + 1 || r.left < -1)) fora.push((e.className || e.tagName) + '|' + (e.textContent || '').trim().slice(0, 30));
    if (e.matches('button,a[href],summary,select,input:not([type=hidden])') && (r.height < 32 || r.width < 24) && r.top >= 0 && r.top < innerHeight * 3)
      pequenos.push((e.getAttribute('aria-label') || e.textContent || e.tagName).trim().slice(0, 28) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
  }
  return { larguraPagina: document.documentElement.scrollWidth, larguraTela: W, fora: fora.slice(0, 8), pequenos: [...new Set(pequenos)].slice(0, 12) };
}"""
