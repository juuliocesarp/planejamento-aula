"""
Teste de fumaça no WebKit (o mesmo motor do Safari), via WebKitGTK.

Não substitui testar num iPhone de verdade: o WebKitGTK compartilha o motor de
renderização e de JavaScript com o Safari, mas não a interface do iOS.

Requisitos (Debian/Ubuntu): gir1.2-webkit2-4.1, python3-gi, python3-gi-cairo, xvfb.
Rodar com o Python do sistema que tem o módulo gi (aqui, python3.12):
    xvfb-run -a /usr/bin/python3.12 -I tests/e2e/webkit_fumaca.py
Usa o build de demonstração em http://localhost:4173/planejamento-aula/ (ver util.py).
Capturas em /tmp/regressao/webkit-*.png. Sai com código 1 se algo falhar.
"""
import json
import os
import sys

import gi

gi.require_version('Gtk', '3.0')
gi.require_version('WebKit2', '4.1')
from gi.repository import GLib, Gtk, WebKit2  # noqa: E402

BASE = os.environ.get('BASE_URL', 'http://localhost:4173/planejamento-aula/')
SAIDA = '/tmp/regressao/'
os.makedirs(SAIDA, exist_ok=True)

# Guarda erros de JavaScript da página, para conferir depois.
CAPTURA_ERROS = """
window.__erros = [];
addEventListener('error', e => window.__erros.push(String(e.message)));
addEventListener('unhandledrejection', e => window.__erros.push('promessa: ' + String(e.reason)));
"""

# Entra como Julio, escolhe o calendário recomendado (o React precisa do setter nativo para ver o valor).
ENTRAR = """
(async () => {
  const espera = ms => new Promise(r => setTimeout(r, ms));
  localStorage.clear(); sessionStorage.clear();
  [...document.querySelectorAll('.perfil-card')].find(c => c.textContent.includes('Julio')).click();
  await espera(200);
  const campo = document.querySelector('input[type=password]');
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(campo, '123456');
  campo.dispatchEvent(new Event('input', { bubbles: true }));
  await espera(100);
  [...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'Entrar').click();
  await espera(600);
  location.hash = 'recorte'; await espera(300);
  [...document.querySelectorAll('.perfil-card')].find(c => c.textContent.includes('Recomendação para o projeto')).click();
  await espera(300);
  return 'ok';
})()
"""

MEDIR = """
JSON.stringify({
  largura: document.documentElement.scrollWidth, tela: innerWidth,
  etapas: document.querySelectorAll('.etapa').length,
  fichas: document.querySelectorAll('.cx').length,
  aulas: document.querySelectorAll('.aula-card').length,
  janelas: document.querySelectorAll('.janela').length,
  titulo: (document.querySelector('h1') || {}).textContent || '',
  tema: document.documentElement.dataset.theme,
  erros: window.__erros || []
})
"""

ABRIR_AULA = "document.querySelector('.aula-card').click(); 'ok'"
FECHAR_ESC = "document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); 'ok'"


class Fumaca:
    def __init__(self, largura, altura):
        self.largura = largura
        self.resultados, self.falhas = [], 0
        conteudo = WebKit2.UserContentManager()
        conteudo.add_script(WebKit2.UserScript.new(CAPTURA_ERROS, WebKit2.UserContentInjectedFrames.TOP_FRAME, WebKit2.UserScriptInjectionTime.START, None, None))
        self.web = WebKit2.WebView.new_with_user_content_manager(conteudo)
        self.janela = Gtk.OffscreenWindow()
        self.janela.set_default_size(largura, altura)
        self.janela.add(self.web)
        self.janela.show_all()
        self.passos = []

    # -- utilidades assíncronas encadeadas pelo laço do GLib --
    def js(self, codigo, depois):
        def pronto(web, res):
            try:
                v = web.evaluate_javascript_finish(res)
                depois(v.to_string() if v and not v.is_undefined() else '')
            except GLib.Error as e:
                depois('ERRO ' + e.message)

        self.web.evaluate_javascript(codigo, -1, None, None, None, pronto)

    def abrir(self, url, depois):
        def carregou(web, evento):
            if evento == WebKit2.LoadEvent.FINISHED:
                web.disconnect(self._id)
                GLib.timeout_add(900, lambda: (depois(), False)[1])

        self._id = self.web.connect('load-changed', carregou)
        self.web.load_uri(url)

    def foto(self, nome, depois):
        def pronta(web, res):
            try:
                web.get_snapshot_finish(res).write_to_png(f'{SAIDA}webkit-{nome}.png')
            except (GLib.Error, TypeError) as e:  # TypeError: falta python3-gi-cairo
                print('sem captura de tela:', e)
            depois()

        self.web.get_snapshot(WebKit2.SnapshotRegion.VISIBLE, WebKit2.SnapshotOptions.NONE, None, pronta)

    def anotar(self, nome, ok, detalhe=''):
        self.resultados.append(('OK    ' if ok else 'FALHA ') + nome + (f' — {detalhe}' if detalhe else ''))
        if not ok:
            self.falhas += 1

    # -- roteiro --
    def rodar(self):
        w = self.largura
        hash_ = lambda h: f"location.hash = '{h}'; 'ok'"  # noqa: E731

        def medir(nome, condicao):
            def f(seguir):
                def r(txt):
                    try:
                        m = json.loads(txt)
                    except ValueError:
                        self.anotar(nome, False, txt[:120])
                        return seguir()
                    ok, det = condicao(m)
                    self.anotar(nome, ok and not m['erros'] and m['largura'] <= w + 1, f"{det}; largura {m['largura']}px; erros {m['erros'][:2]}")
                    seguir()

                self.js(MEDIR, r)

            return f

        def esperar(ms):
            return lambda seguir: GLib.timeout_add(ms, lambda: (seguir(), False)[1])

        def executar(codigo):
            return lambda seguir: self.js(codigo, lambda _r: seguir())

        def foto(nome):
            return lambda seguir: self.foto(nome, seguir)

        self.passos = [
            lambda s: self.abrir(BASE, s),
            medir(f'{w}px login abre', lambda m: (m['tema'] == 'escolar', f"tema {m['tema']}")),
            foto(f'{w}-login'),
            executar(ENTRAR), esperar(1900),
            executar(hash_('conteudos')), esperar(700),
            medir(f'{w}px conteúdos e aulas', lambda m: (m['etapas'] >= 6 and m['fichas'] > 0 and m['aulas'] > 0, f"{m['fichas']} fichas, {m['aulas']} aulas")),
            foto(f'{w}-conteudos'),
            executar(ABRIR_AULA), esperar(800),
            medir(f'{w}px quadro da aula abre', lambda m: (m['janelas'] == 1, f"{m['janelas']} quadro(s)")),
            foto(f'{w}-quadro'),
            executar(FECHAR_ESC), esperar(500),
            medir(f'{w}px Esc fecha o quadro', lambda m: (m['janelas'] == 0, f"{m['janelas']} quadro(s)")),
            executar(hash_('visao')), esperar(700),
            medir(f'{w}px visão geral', lambda m: ('Visão' in m['titulo'], m['titulo'][:40])),
            foto(f'{w}-visao'),
            executar(hash_('ds/quadro')), esperar(1200),
            medir(f'{w}px documentação (#ds)', lambda m: ('Quadro' in m['titulo'], m['titulo'][:40])),
            foto(f'{w}-ds'),
        ]
        self.proximo()

    def proximo(self):
        if not self.passos:
            Gtk.main_quit()
            return
        self.passos.pop(0)(self.proximo)


def main():
    falhas = 0
    for largura, altura in [(1280, 800), (390, 844)]:
        f = Fumaca(largura, altura)
        GLib.idle_add(lambda: (f.rodar(), False)[1])
        GLib.timeout_add_seconds(90, Gtk.main_quit)  # limite de segurança
        Gtk.main()
        print('\n'.join(f.resultados))
        falhas += f.falhas
        f.janela.destroy()
    print(f'\nWebKit {WebKit2.get_major_version()}.{WebKit2.get_minor_version()}.{WebKit2.get_micro_version()}: {falhas} falha(s).')
    sys.exit(1 if falhas else 0)


if __name__ == '__main__':
    main()
