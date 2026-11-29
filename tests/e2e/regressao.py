"""
Suíte de regressão (Playwright, Chromium).

Roda contra o build de demonstração servido localmente (ver util.py):
    npx vite build --mode demo --outDir /tmp/demo
    npx vite preview --outDir /tmp/demo --port 4173
    python3 tests/e2e/regressao.py            # tudo
    python3 tests/e2e/regressao.py telas      # só um grupo

Grupos: telas, arrastar, camadas, revista, apresentacao, documento, ds, temas, movimento.
Sai com código 1 se algum passo falhar. Capturas de tela vão para /tmp/regressao/.
"""
import asyncio
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from playwright.async_api import async_playwright  # noqa: E402
from util import BASE, CHECAR_LAYOUT, TELAS, entrar, preparar  # noqa: E402

SAIDA = '/tmp/regressao/'
os.makedirs(SAIDA, exist_ok=True)
ETAPAS = ['recorte', 'objetivos', 'conteudos', 'avaliacao', 'justificativa', 'documento', 'visao']


class Relatorio:
    def __init__(self):
        self.linhas, self.falhas = [], 0

    async def passo(self, nome, fn, pagina=None):
        try:
            r = await fn()
            ok = r is None or r is True or (isinstance(r, str) and not r.startswith('FALHA'))
            if r is False:
                ok = False
            self.linhas.append(('OK    ' if ok else 'FALHA ') + nome + ('' if r in (None, True, False) else f' — {r}'))
        except Exception as e:  # noqa: BLE001
            ok = False
            self.linhas.append(f'ERRO  {nome} — {str(e).splitlines()[0][:180]}')
        if not ok:
            self.falhas += 1
            if pagina:
                await pagina.screenshot(path=f'{SAIDA}falha-{self.falhas}.jpg', type='jpeg', quality=60)


def vigiar(pagina, erros, tag):
    pagina.on('pageerror', lambda e: erros.append(f'{tag}: {e}'))
    pagina.on('console', lambda m: m.type == 'error' and erros.append(f'{tag} console: {m.text}'))


async def toque_arrastar(cdp, pagina, x, y, x2, y2, segurar=450):
    await cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x, 'y': y}]})
    await pagina.wait_for_timeout(segurar)
    for i in range(1, 15):
        await cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': x + (x2 - x) * i / 14, 'y': y + (y2 - y) * i / 14}]})
        await pagina.wait_for_timeout(25)
    await cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
    await pagina.wait_for_timeout(450)


# ---------------------------------------------------------------------------

async def telas(b, R, erros):
    for nome, (w, h, movel) in TELAS.items():
        pg = await b.new_page(viewport={'width': w, 'height': h}, is_mobile=movel, has_touch=movel)
        vigiar(pg, erros, nome)

        async def login():
            await preparar(pg)
            r = await pg.evaluate(CHECAR_LAYOUT)
            await entrar(pg)
            ok = await pg.locator('.etapas').count() > 0
            return ok and r['larguraPagina'] <= w or f"FALHA login ok={ok}, largura {r['larguraPagina']}"

        await R.passo(f'{nome} {w}px: login sem estouro', login, pg)
        for t in ETAPAS:
            async def tela(t=t):
                await pg.goto(BASE + '#' + t)
                await pg.wait_for_timeout(350)
                r = await pg.evaluate(CHECAR_LAYOUT)
                if r['larguraPagina'] > w + 1:
                    return f"FALHA estouro {r['larguraPagina']}px: {r['fora'][:3]}"
                return None

            await R.passo(f'{nome} {w}px: tela {t}', tela, pg)
        await pg.screenshot(path=f'{SAIDA}{nome}-visao.jpg', type='jpeg', quality=60)
        await pg.close()


async def arrastar(b, R, erros):
    # Mouse
    pg = await b.new_page(viewport={'width': 1440, 'height': 900})
    vigiar(pg, erros, 'arrastar-mouse')
    await preparar(pg)
    await entrar(pg)
    await pg.goto(BASE + '#conteudos')
    await pg.wait_for_timeout(400)
    await pg.locator('button:has-text("Limpar…")').click()
    await pg.locator('button:has-text("Limpar só o 3º bimestre")').click()
    await pg.wait_for_timeout(300)

    async def mouse():
        c = pg.locator('.estante .cx.clicavel').first
        nome = (await c.locator('strong').inner_text())[:20]
        alvo = pg.locator('#semana-3-2')
        await alvo.scroll_into_view_if_needed()
        cb, ab = await c.bounding_box(), await alvo.bounding_box()
        await pg.mouse.move(cb['x'] + 40, cb['y'] + 15)
        await pg.mouse.down()
        await pg.mouse.move(cb['x'] + 60, cb['y'] + 30, steps=4)
        sombra = await pg.locator('.arraste-sombra').count()
        await pg.mouse.move(ab['x'] + ab['width'] / 2, ab['y'] + ab['height'] / 2, steps=15)
        await pg.mouse.up()
        await pg.wait_for_timeout(400)
        colocado = await pg.locator('#semana-3-2 .cx', has_text=nome).count() > 0
        return colocado and sombra == 1 or f'FALHA colocado={colocado}, sombra ao pegar={sombra}'

    await R.passo('arrastar com mouse: ficha levanta e cai na semana', mouse, pg)

    async def clique_abre():
        await pg.locator('.estante .cx.clicavel').first.click()
        await pg.wait_for_timeout(300)
        n = await pg.locator('.janela').count()
        await pg.keyboard.press('Escape')
        await pg.wait_for_timeout(300)
        return n == 1 and await pg.locator('.janela').count() == 0

    await R.passo('clique simples na ficha abre detalhes; Esc fecha', clique_abre, pg)
    await pg.close()

    # Toque
    ctx = await b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)
    pg = await ctx.new_page()
    vigiar(pg, erros, 'arrastar-toque')
    cdp = await ctx.new_cdp_session(pg)
    await preparar(pg)
    await entrar(pg)
    await pg.goto(BASE + '#conteudos')
    await pg.wait_for_timeout(400)
    await pg.locator('button:has-text("Limpar…")').tap()
    await pg.locator('button:has-text("Limpar só o 3º bimestre")').tap()
    await pg.wait_for_timeout(300)

    async def toque():
        await pg.locator('.drawer-btn').tap()
        await pg.wait_for_timeout(350)
        c = pg.locator('.estante .cx.clicavel').first
        nome = (await c.locator('strong').inner_text())[:20]
        bb = await c.bounding_box()
        x, y = bb['x'] + bb['width'] / 2, bb['y'] + 20
        await toque_arrastar(cdp, pg, x, y, x, 844 * 0.55)
        colocado = await pg.locator('.semana .cx', has_text=nome).count() > 0
        return colocado or 'FALHA a ficha não chegou a uma semana'

    await R.passo('segurar e arrastar com o dedo até uma semana', toque, pg)

    async def colocar_sem_arrastar():
        if not await pg.locator('.estante.aberta').count():
            await pg.locator('.drawer-btn').tap()
            await pg.wait_for_timeout(300)
        nome = await pg.locator('.estante .cx.clicavel strong').first.inner_text()
        await pg.locator('.estante .cx.clicavel button:has-text("Colocar no calendário")').first.tap()
        await pg.wait_for_timeout(300)
        await pg.locator('.janela select').nth(1).select_option('3')
        await pg.locator('.janela button:has-text("Colocar nesta semana")').tap()
        await pg.wait_for_timeout(700)
        return await pg.locator('#semana-3-3 .cx', has_text=nome[:20]).count() > 0

    await R.passo('colocar no calendário sem arrastar (alternativa acessível)', colocar_sem_arrastar, pg)
    await ctx.close()


async def camadas(b, R, erros):
    pg = await b.new_page(viewport={'width': 1366, 'height': 768})
    vigiar(pg, erros, 'camadas')
    await preparar(pg)
    await entrar(pg)
    await pg.goto(BASE + '#conteudos')
    await pg.wait_for_timeout(400)

    async def ajuda_nao_seleciona():
        await pg.locator('.aula-card').first.click()
        await pg.wait_for_timeout(400)
        antes = await pg.locator('.janela .escolha-botao').first.inner_text()
        await pg.locator('.janela .escolha-botao').first.click()
        await pg.wait_for_timeout(250)
        await pg.locator('.escolha-ajuda').nth(2).click()
        await pg.wait_for_timeout(700)
        revista = await pg.locator('.leitor').count()
        await pg.keyboard.press('Escape')
        await pg.wait_for_timeout(400)
        lista = await pg.locator('.escolha-lista').count()
        await pg.keyboard.press('Escape')
        await pg.wait_for_timeout(250)
        depois = await pg.locator('.janela .escolha-botao').first.inner_text()
        return (revista == 1 and lista == 1 and antes == depois) or f'FALHA revista={revista}, lista continuou={lista}, mudou={antes != depois}'

    await R.passo('"?" abre a revista sem selecionar; Esc fecha uma camada por vez', ajuda_nao_seleciona, pg)

    async def voltar_fecha():
        n = await pg.locator('.janela').count()
        await pg.go_back()
        await pg.wait_for_timeout(450)
        return n == 1 and await pg.locator('.janela').count() == 0 and pg.url.endswith('#conteudos')

    await R.passo('botão voltar fecha o quadro e fica na tela', voltar_fecha, pg)

    async def rolagem_interna_e_ampliar():
        await pg.locator('.aula-card').first.click()
        await pg.wait_for_timeout(500)
        rol = pg.locator('.janela__rolagem')
        topo_moldura = (await pg.locator('.janela__moldura').bounding_box())['y']
        await rol.evaluate('e => e.scrollTo(0, e.scrollHeight)')
        await pg.wait_for_timeout(200)
        rolou = await rol.evaluate('e => e.scrollTop') > 0
        parada = abs((await pg.locator('.janela__moldura').bounding_box())['y'] - topo_moldura) < 1
        await pg.locator('.janela__botao[aria-pressed]').click()
        await pg.wait_for_timeout(300)
        ampliado = await pg.locator('.janela--ampliada').count() == 1
        await pg.keyboard.press('Escape')
        await pg.wait_for_timeout(400)
        return (rolou and parada and ampliado) or f'FALHA rolou={rolou}, moldura parada={parada}, ampliou={ampliado}'

    await R.passo('quadro rola por dentro, moldura parada, ampliar funciona', rolagem_interna_e_ampliar, pg)

    async def foco_volta():
        card = pg.locator('.aula-card').first
        await card.focus()
        await pg.keyboard.press('Enter')
        await pg.wait_for_timeout(450)
        dentro = await pg.evaluate("!!document.activeElement.closest('.janela')")
        await pg.keyboard.press('Escape')
        await pg.wait_for_timeout(450)
        voltou = await pg.evaluate("document.activeElement.classList.contains('aula-card')")
        return (dentro and voltou) or f'FALHA foco dentro={dentro}, voltou={voltou}'

    await R.passo('foco entra no quadro e volta ao cartão ao fechar', foco_volta, pg)
    await pg.close()


async def revista(b, R, erros):
    for w, h, movel in [(1440, 900, False), (390, 844, True)]:
        pg = await b.new_page(viewport={'width': w, 'height': h}, is_mobile=movel, has_touch=movel)
        vigiar(pg, erros, f'revista-{w}')
        await preparar(pg)
        await pg.goto(BASE + '#ds/leitor-revista')
        await pg.wait_for_timeout(500)

        async def navegar():
            await pg.locator('button:has-text("Revista das metodologias")').click()
            await pg.wait_for_timeout(800)
            dupla = await pg.locator('.livro--dupla').count()
            await pg.keyboard.press('ArrowRight')
            await pg.wait_for_timeout(900)
            a1 = await pg.locator('.leitor p.sr[aria-live]').inner_text()
            await pg.locator('.leitor__seta--prox').click()
            await pg.wait_for_timeout(900)
            a2 = await pg.locator('.leitor p.sr[aria-live]').inner_text()
            r = await pg.evaluate(CHECAR_LAYOUT)
            await pg.screenshot(path=f'{SAIDA}revista-{w}.jpg', type='jpeg', quality=60)
            await pg.keyboard.press('Escape')
            await pg.wait_for_timeout(400)
            fechou = await pg.locator('.leitor').count() == 0
            esperado_dupla = 1 if not movel else 0
            ok = dupla == esperado_dupla and a1 != a2 and fechou and r['larguraPagina'] <= w
            return ok or f'FALHA dupla={dupla}, anúncios "{a1}" → "{a2}", fechou={fechou}, largura={r["larguraPagina"]}'

        await R.passo(f'revista {w}px: layout, setas, teclado e Esc', navegar, pg)
        await pg.close()


async def apresentacao(b, R, erros):
    pg = await b.new_page(viewport={'width': 1440, 'height': 900})
    vigiar(pg, erros, 'apresentacao')
    await preparar(pg)
    await entrar(pg)
    await pg.goto(BASE + '#visao')
    await pg.wait_for_timeout(500)

    async def slides():
        await pg.locator('button:has-text("Apresentar no quadro")').click()
        await pg.wait_for_timeout(600)
        n = await pg.locator('.apresentacao__pontos li').count()
        await pg.keyboard.press('End')
        await pg.wait_for_timeout(400)
        ultimo = await pg.locator('.apresentacao__pontos [aria-current]').count()
        await pg.keyboard.press('Home')
        await pg.keyboard.press('ArrowRight')
        await pg.wait_for_timeout(500)
        cortes = await pg.evaluate("[...document.querySelectorAll('.slide-fases li strong, .slide-fases li h3')].filter(e => e.scrollWidth > e.clientWidth + 1).length")
        await pg.keyboard.press('Escape')
        await pg.wait_for_timeout(400)
        return (n >= 5 and await pg.locator('.apresentacao').count() == 0 and cortes == 0) or f'FALHA slides={n}, marcou último={ultimo}, nomes cortados={cortes}'

    await R.passo('apresentação: slides, Home/End, fases sem corte, Esc', slides, pg)
    await pg.close()


async def documento(b, R, erros):
    pg = await b.new_page(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)
    vigiar(pg, erros, 'documento')
    await preparar(pg)
    await entrar(pg)
    await pg.goto(BASE + '#documento')
    await pg.wait_for_timeout(400)

    async def gerar():
        await pg.locator('button:has-text("Exportar documento")').tap()
        await pg.wait_for_timeout(900)
        visivel = await pg.locator('button:has-text("Voltar ao sistema")').is_visible()
        await pg.go_back()
        await pg.wait_for_timeout(500)
        saiu = await pg.locator('button:has-text("Voltar ao sistema")').count() == 0
        return (visivel and saiu and pg.url.endswith('#documento')) or f'FALHA abriu={visivel}, voltar saiu={saiu}'

    await R.passo('documento para imprimir abre e o voltar do celular retorna', gerar, pg)
    await pg.close()


async def ds(b, R, erros):
    pg = await b.new_page(viewport={'width': 1440, 'height': 900})
    vigiar(pg, erros, 'ds')
    await preparar(pg)
    await pg.goto(BASE + '#ds')
    await pg.wait_for_timeout(700)
    links = await pg.evaluate("[...document.querySelectorAll('.ds-lateral a')].map(a => a.getAttribute('href'))")

    async def paginas():
        problemas = []
        for h in links:
            await pg.goto(BASE + h)
            await pg.wait_for_timeout(200)
            f = await pg.evaluate("[...document.querySelectorAll('[data-exemplo-faltando]')].map(e => e.dataset.exemploFaltando)")
            h1 = await pg.locator('.ds-folha > h1').count()
            if f or h1 != 1:
                problemas.append((h, f, h1))
        return (len(links) >= 30 and not problemas) or f'FALHA páginas={len(links)}, problemas={problemas[:5]}'

    await R.passo('documentação: todas as páginas com título e exemplos existentes', paginas, pg)

    async def busca():
        await pg.goto(BASE + '#ds/botao')
        await pg.wait_for_timeout(300)
        await pg.keyboard.press('/')
        await pg.keyboard.type('contraste')
        await pg.wait_for_timeout(250)
        n = await pg.locator('.ds-resultado').count()
        await pg.keyboard.press('Enter')
        await pg.wait_for_timeout(500)
        return (n > 0 and '#ds/cores' in pg.url) or f'FALHA resultados={n}, url={pg.url}'

    await R.passo('documentação: "/" busca e Enter leva à seção', busca, pg)

    async def links_internos():
        quebrados = []
        for h in links:
            await pg.goto(BASE + h)
            await pg.wait_for_timeout(120)
            alvos = await pg.evaluate("[...document.querySelectorAll('.ds-folha a[href^=\"#ds/\"]')].map(a => a.getAttribute('href'))")
            for a in alvos:
                slug = a.split('/')[1]
                if f'#ds/{slug}' not in links:
                    quebrados.append((h, a))
        return not quebrados or f'FALHA {quebrados[:5]}'

    await R.passo('documentação: links entre páginas apontam para páginas que existem', links_internos, pg)
    await pg.close()

    m = await b.new_page(viewport={'width': 360, 'height': 740}, is_mobile=True, has_touch=True)
    vigiar(m, erros, 'ds-celular')
    await preparar(m)

    async def celular():
        estouros = []
        for h in links:
            await m.goto(BASE + h)
            await m.wait_for_timeout(150)
            if await m.evaluate('document.documentElement.scrollWidth') > 360:
                estouros.append(h)
        await m.goto(BASE + '#ds/botao')
        await m.wait_for_timeout(300)
        await m.locator('.ds-barra-movel button').tap()
        await m.wait_for_timeout(400)
        abriu = await m.locator('.ds-lateral.aberta').count()
        await m.go_back()
        await m.wait_for_timeout(400)
        fechou = await m.locator('.ds-lateral.aberta').count() == 0
        return (not estouros and abriu and fechou and m.url.endswith('#ds/botao')) or f'FALHA estouros={estouros[:4]}, gaveta abriu={abriu}, voltar fechou={fechou}'

    await R.passo('documentação no celular: sem estouro, índice abre e fecha com voltar', celular, m)
    await m.close()


async def temas(b, R, erros):
    pg = await b.new_page(viewport={'width': 1366, 'height': 768})
    vigiar(pg, erros, 'temas')
    for tema in ['escolar', 'revista', 'sobrio']:
        for modo in ['light', 'dark']:
            async def combinar(tema=tema, modo=modo):
                await preparar(pg, tema, modo)
                await entrar(pg)
                for t in ['conteudos', 'avaliacao', 'visao']:
                    await pg.goto(BASE + '#' + t)
                    await pg.wait_for_timeout(250)
                await pg.screenshot(path=f'{SAIDA}tema-{tema}-{modo}.jpg', type='jpeg', quality=55)
                return await pg.evaluate('document.documentElement.dataset.theme') == tema

            await R.passo(f'tema {tema} / {modo}', combinar, pg)
    await pg.close()


async def movimento(b, R, erros):
    ctx = await b.new_context(viewport={'width': 1366, 'height': 768}, reduced_motion='reduce')
    pg = await ctx.new_page()
    vigiar(pg, erros, 'movimento')
    await preparar(pg)
    await entrar(pg)
    await pg.goto(BASE + '#conteudos')
    await pg.wait_for_timeout(400)

    async def reduzido():
        await pg.locator('.aula-card').first.click()
        await pg.wait_for_timeout(120)
        dur = await pg.evaluate("getComputedStyle(document.querySelector('.janela')).animationDuration")
        await pg.keyboard.press('Escape')
        await pg.wait_for_timeout(80)
        fechou = await pg.locator('.janela').count() == 0
        return (fechou and dur in ('0.001s', '1e-03s', '0s')) or f'FALHA duração={dur}, fechou na hora={fechou}'

    await R.passo('reduzir movimento: quadro abre e fecha sem animação', reduzido, pg)
    await ctx.close()


GRUPOS = {'telas': telas, 'arrastar': arrastar, 'camadas': camadas, 'revista': revista, 'apresentacao': apresentacao, 'documento': documento, 'ds': ds, 'temas': temas, 'movimento': movimento}


async def main():
    escolhidos = sys.argv[1:] or list(GRUPOS)
    R, erros = Relatorio(), []
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for g in escolhidos:
            R.linhas.append(f'\n== {g}')
            await GRUPOS[g](b, R, erros)
        await b.close()
    if erros:
        R.falhas += 1
        R.linhas.append('\nFALHA erros de JavaScript:\n  ' + '\n  '.join(erros[:15]))
    print('\n'.join(R.linhas))
    print(f'\n{R.falhas} falha(s).')
    sys.exit(1 if R.falhas else 0)


if __name__ == '__main__':
    asyncio.run(main())
