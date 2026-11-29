"""
Contraste dos tokens de cor em cada tema e modo (fórmula da WCAG 2).

Lê os valores calculados pelo navegador (não os do CSS cru) e imprime uma tabela
em Markdown para a página docs/design-system/fundamentos/cores.md.
    python3 tests/e2e/contraste.py
Sai com código 1 se algum par de texto ficar abaixo de 4,5:1.
"""
import asyncio
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from playwright.async_api import async_playwright  # noqa: E402
from util import BASE  # noqa: E402

TEMAS = [(t, m) for t in ('escolar', 'revista', 'sobrio') for m in ('light', 'dark')]
PARES = [
    ('--ink', '--surface'), ('--ink-2', '--surface'), ('--focus', '--surface'),
    ('--btn-primario-fg', '--btn-primario-bg'), ('--ia', '--ia-bg'), ('--warn', '--warn-bg'),
    ('--ok', '--surface'), ('--hot', '--surface'),
    ('--c-fis', '--surface'), ('--c-geo', '--surface'), ('--c-his', '--surface'), ('--c-red', '--surface'), ('--c-gl', '--surface'),
]
# Converte qualquer cor CSS em rgb() usando o próprio navegador.
LER = """([tema, modo, nomes]) => {
  const h = document.documentElement; h.dataset.theme = tema; h.dataset.mode = modo; h.dataset.disc = '';
  const s = getComputedStyle(h), el = document.createElement('i'); document.body.append(el);
  const out = {};
  for (const n of nomes) { el.style.color = s.getPropertyValue(n).trim(); out[n] = getComputedStyle(el).color; }
  el.remove(); return out;
}"""


def luminancia(rgb):
    r, g, b = [int(x) / 255 for x in rgb.replace('rgba', '').replace('rgb', '').strip('()').split(',')[:3]]
    f = lambda c: c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4  # noqa: E731
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)


def razao(a, b):
    la, lb = luminancia(a), luminancia(b)
    return (max(la, lb) + 0.05) / (min(la, lb) + 0.05)


async def main():
    nomes = sorted({n for p in PARES for n in p})
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page()
        await pg.goto(BASE)
        valores = {f'{t}/{m}': await pg.evaluate(LER, [t, m, nomes]) for t, m in TEMAS}
        await b.close()
    baixos = []
    print('| Par | ' + ' | '.join(valores) + ' |')
    print('|---|' + '---|' * len(valores))
    for a, c in PARES:
        linha = []
        for k, v in valores.items():
            r = razao(v[a], v[c])
            if r < 4.5:
                baixos.append(f'{a} sobre {c} em {k}: {r:.2f}:1')
            linha.append(f'{r:.1f}'.replace('.', ','))
        print(f'| `{a}` sobre `{c}` | ' + ' | '.join(linha) + ' |')
    if baixos:
        print('\nAbaixo de 4,5:1:\n  ' + '\n  '.join(baixos))
    sys.exit(1 if baixos else 0)


if __name__ == '__main__':
    asyncio.run(main())
