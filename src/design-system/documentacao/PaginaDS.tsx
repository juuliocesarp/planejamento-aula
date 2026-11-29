/**
 * Página do design system (#ds).
 *
 * Navegação pensada para ser mais direta que a documentação do Material Design:
 *  - Índice lateral fixo, com a página atual marcada e grupos sempre visíveis.
 *  - Busca instantânea em títulos e no texto das seções ("/" ou Ctrl+K).
 *  - "Nesta página" com a seção atual acompanhando a rolagem.
 *  - Anterior/próxima no fim de cada página e, no celular, numa barra de vidro
 *    ao alcance do polegar, com o índice a um toque.
 *  - Tema, modo e cor de destaque trocam ao vivo; todos os exemplos são os
 *    componentes reais, não imagens.
 *  - Cada seção tem endereço próprio (#ds/pagina/secao) para mandar no grupo.
 */
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent as KE } from 'react';
import { MODOS, TEMAS } from '../temas';
import { useCamada, movimentoReduzido } from '../comportamentos/camadas';
import { useFocoPreso } from '../comportamentos/foco';
import type { PreferenciasVisuais } from '../comportamentos/preferencias';
import { Blocos } from './markdown';
import { GRUPOS, PAGINAS, REPO, buscar, destinoDoLink, type PaginaDoc } from './paginas';
import { Exemplo } from './exemplos';
import { DSContexto } from './contexto';
import './documentacao.css';

const DESTAQUES = [
  { id: '', nome: 'Nenhuma' },
  { id: 'fis', nome: 'Física' },
  { id: 'geo', nome: 'Geografia' },
  { id: 'his', nome: 'História' },
  { id: 'red', nome: 'Redação' },
  { id: 'gl', nome: 'Gramática e Literatura' },
];

function useTelaLarga(px: number) {
  const [larga, setLarga] = useState(() => matchMedia(`(min-width: ${px}px)`).matches);
  useEffect(() => {
    const mq = matchMedia(`(min-width: ${px}px)`);
    const f = () => setLarga(mq.matches);
    mq.addEventListener('change', f);
    return () => mq.removeEventListener('change', f);
  }, [px]);
  return larga;
}

export default function PaginaDS({ rota, vis, logado }: { rota: string; vis: PreferenciasVisuais; logado: boolean }) {
  const [, slugRota, secaoRota] = rota.split('/');
  const pagina = PAGINAS.find((p) => p.slug === slugRota) ?? PAGINAS[0];
  const i = PAGINAS.indexOf(pagina);
  const anterior = PAGINAS[i - 1];
  const proxima = PAGINAS[i + 1];
  const [indiceAberto, setIndiceAberto] = useState(false);
  const [destaque, setDestaque] = useState(() => document.documentElement.dataset.disc ?? '');
  const largo = useTelaLarga(1100);
  const artigo = useRef<HTMLElement>(null);

  // Título da aba
  useEffect(() => {
    const antes = document.title;
    document.title = `${pagina.titulo} · Design system · Revista`;
    return () => {
      document.title = antes;
    };
  }, [pagina]);

  // A cor de destaque vale só enquanto a documentação estiver aberta.
  useEffect(() => {
    const antes = document.documentElement.dataset.disc ?? '';
    return () => {
      document.documentElement.dataset.disc = antes;
    };
  }, []);
  useEffect(() => {
    document.documentElement.dataset.disc = destaque;
  }, [destaque]);

  // Ao trocar de página: topo (ou a seção pedida) e foco no título.
  const ultimaPagina = useRef('');
  useEffect(() => {
    setIndiceAberto(false);
    const mudouPagina = ultimaPagina.current !== pagina.slug;
    ultimaPagina.current = pagina.slug;
    requestAnimationFrame(() => {
      const alvo = secaoRota ? document.getElementById(secaoRota) : null;
      if (alvo) alvo.scrollIntoView({ behavior: mudouPagina || movimentoReduzido() ? 'auto' : 'smooth', block: 'start' });
      else if (mudouPagina) window.scrollTo({ top: 0 });
      if (mudouPagina) artigo.current?.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
    });
  }, [pagina.slug, secaoRota]);

  const op = useMemo(() => ({ link: (d: string) => destinoDoLink(d, pagina.slug), exemplo: (id: string) => <Exemplo key={id} id={id} /> }), [pagina.slug]);

  return (
    <DSContexto.Provider value={{ tema: vis.tema, modo: vis.modo, destaque }}>
      <div className="ds">
        <button type="button" className="ds-pular" onClick={() => artigo.current?.querySelector<HTMLElement>('h1')?.focus()}>
          Pular para o conteúdo
        </button>
        <header className="ds-topo vidro-atras">
          <button type="button" className="btn sm ds-botao-indice" aria-expanded={indiceAberto} aria-controls="ds-indice" onClick={() => setIndiceAberto((v) => !v)}>
            ☰ Índice
          </button>
          <a className="ds-marca" href="#ds">
            Revista <span>design system</span>
          </a>
          <Busca />
          <Aparencia vis={vis} destaque={destaque} setDestaque={setDestaque} />
          <a className="btn sm ds-voltar" href={logado ? '#conteudos' : '#'}>
            {logado ? 'Voltar ao planejamento' : 'Ir para o login'}
          </a>
        </header>

        <div className="ds-corpo">
          <Indice pagina={pagina} aberto={indiceAberto} gaveta={!largo} onFechar={() => setIndiceAberto(false)} />

          <main className="ds-conteudo">
            <p className="ds-trilha">
              <a href="#ds">Design system</a> <span aria-hidden>›</span> {pagina.grupo}
            </p>
            <article ref={artigo} className="ds-folha">
              <Blocos blocos={pagina.blocos} op={op} />
            </article>
            <nav className="ds-vizinhas" aria-label="Página anterior e próxima">
              {anterior ? (
                <a className="ds-vizinha" href={`#ds/${anterior.slug}`} rel="prev">
                  <small>← Anterior · {anterior.grupo}</small>
                  <strong>{anterior.titulo}</strong>
                </a>
              ) : (
                <span />
              )}
              {proxima && (
                <a className="ds-vizinha ds-vizinha--prox" href={`#ds/${proxima.slug}`} rel="next">
                  <small>Próxima · {proxima.grupo} →</small>
                  <strong>{proxima.titulo}</strong>
                </a>
              )}
            </nav>
            <p className="ds-origem small muted">
              Este texto vem de <code>{pagina.arquivo}</code>.{' '}
              <a href={REPO + pagina.arquivo} target="_blank" rel="noreferrer">
                Ver no GitHub ↗
              </a>
            </p>
          </main>

          <NestaPagina pagina={pagina} secaoAtual={secaoRota} />
        </div>

        <nav className="ds-barra-movel vidro" aria-label="Navegação da documentação">
          {anterior ? (
            <a className="btn sm" href={`#ds/${anterior.slug}`} aria-label={`Anterior: ${anterior.titulo}`}>
              ‹ Anterior
            </a>
          ) : (
            <span />
          )}
          <button type="button" className="btn sm primary" aria-expanded={indiceAberto} aria-controls="ds-indice" onClick={() => setIndiceAberto((v) => !v)}>
            Índice
          </button>
          {proxima ? (
            <a className="btn sm" href={`#ds/${proxima.slug}`} aria-label={`Próxima: ${proxima.titulo}`}>
              Próxima ›
            </a>
          ) : (
            <span />
          )}
        </nav>
      </div>
    </DSContexto.Provider>
  );
}

/** Índice lateral; no celular e no tablet vira uma gaveta. */
function Indice({ pagina, aberto, gaveta, onFechar }: { pagina: PaginaDoc; aberto: boolean; gaveta: boolean; onFechar: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const comoGaveta = gaveta && aberto;
  useCamada(comoGaveta, onFechar);
  useFocoPreso(ref, comoGaveta);
  // Mantém o item atual à vista dentro do índice.
  useEffect(() => {
    ref.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'nearest' });
  }, [pagina.slug, aberto]);
  return (
    <>
      {comoGaveta && <div className="ds-veu" onClick={onFechar} aria-hidden />}
      <nav id="ds-indice" ref={ref} className={'ds-lateral' + (aberto ? ' aberta' : '')} aria-label="Índice da documentação" tabIndex={-1}>
        {gaveta && (
          <div className="ds-lateral__cab">
            <strong>Índice</strong>
            <button type="button" className="btn sm ghost" onClick={onFechar}>
              ✕ Fechar
            </button>
          </div>
        )}
        {GRUPOS.map((g) => {
          const lista = PAGINAS.filter((p) => p.grupo === g.nome);
          if (!lista.length) return null;
          return (
            <div key={g.pasta} className="ds-grupo">
              <p className="ds-grupo__nome">{g.nome}</p>
              <ul>
                {lista.map((p) => (
                  <li key={p.slug}>
                    <a href={`#ds/${p.slug}`} aria-current={p === pagina ? 'page' : undefined} onClick={onFechar}>
                      {p.titulo}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </nav>
    </>
  );
}

/** Seções da página atual, marcando a que está na tela. */
function NestaPagina({ pagina, secaoAtual }: { pagina: PaginaDoc; secaoAtual?: string }) {
  const [ativa, setAtiva] = useState(secaoAtual ?? '');
  useEffect(() => {
    const titulos = pagina.secoes.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    if (!titulos.length) return;
    const visiveis = new Map<string, boolean>();
    const obs = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => visiveis.set(e.target.id, e.isIntersecting));
        const primeira = titulos.find((t) => visiveis.get(t.id));
        if (primeira) setAtiva(primeira.id);
      },
      { rootMargin: '-90px 0px -65% 0px' },
    );
    titulos.forEach((t) => obs.observe(t));
    return () => obs.disconnect();
  }, [pagina]);
  if (pagina.secoes.length < 2) return <aside className="ds-nesta" aria-hidden />;
  return (
    <aside className="ds-nesta" aria-label="Nesta página">
      <p className="ds-grupo__nome">Nesta página</p>
      <ul>
        {pagina.secoes.map((s) => (
          <li key={s.id} className={s.nivel === 3 ? 'sub' : ''}>
            <a href={`#ds/${pagina.slug}/${s.id}`} aria-current={ativa === s.id ? 'location' : undefined}>
              {s.titulo}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

/** Busca com lista de resultados navegável pelo teclado (padrão combobox). */
function Busca() {
  const [q, setQ] = useState('');
  const [ativo, setAtivo] = useState(0);
  const [aberta, setAberta] = useState(false);
  const campo = useRef<HTMLInputElement>(null);
  const caixa = useRef<HTMLDivElement>(null);
  const idLista = useId();
  const resultados = useMemo(() => buscar(q), [q]);
  const mostrar = aberta && q.trim().length > 0;
  useCamada(mostrar, () => setAberta(false));

  // "/" ou Ctrl+K levam à busca de qualquer lugar da página.
  useEffect(() => {
    const atalho = (e: KeyboardEvent) => {
      const alvo = e.target as HTMLElement;
      const digitando = alvo.closest('input, textarea, select, [contenteditable="true"]');
      if ((e.key === '/' && !digitando) || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey))) {
        e.preventDefault();
        campo.current?.focus();
        campo.current?.select();
      }
    };
    document.addEventListener('keydown', atalho);
    return () => document.removeEventListener('keydown', atalho);
  }, []);
  useEffect(() => {
    if (!aberta) return;
    const fora = (e: PointerEvent) => !caixa.current?.contains(e.target as Node) && setAberta(false);
    document.addEventListener('pointerdown', fora);
    return () => document.removeEventListener('pointerdown', fora);
  }, [aberta]);

  const ir = (n: number) => {
    const r = resultados[n];
    if (!r) return;
    location.hash = `ds/${r.pagina.slug}${r.secao ? '/' + r.secao.id : ''}`;
    setAberta(false);
    setQ('');
    campo.current?.blur();
  };
  const tecla = (e: KE<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setAberta(true);
      setAtivo((a) => Math.min(resultados.length - 1, a + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setAtivo((a) => Math.max(0, a - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      ir(ativo);
    }
  };
  return (
    <div className="ds-busca" ref={caixa}>
      <label className="sr" htmlFor={idLista + '-campo'}>
        Buscar na documentação
      </label>
      <input
        id={idLista + '-campo'}
        ref={campo}
        className="input"
        type="search"
        placeholder="Buscar"
        autoComplete="off"
        role="combobox"
        aria-expanded={mostrar}
        aria-controls={idLista}
        aria-activedescendant={mostrar && resultados[ativo] ? `${idLista}-${ativo}` : undefined}
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          setAtivo(0);
          setAberta(true);
        }}
        onFocus={() => setAberta(true)}
        onKeyDown={tecla}
      />
      <kbd className="ds-busca__atalho" aria-hidden>
        /
      </kbd>
      {mostrar && (
        <div className="ds-busca__resultados menu-pop" role="listbox" id={idLista} aria-label="Resultados da busca">
          {resultados.length === 0 && <p className="small muted">Nada encontrado para “{q}”. Tente outra palavra, como “botão” ou “contraste”.</p>}
          {resultados.map((r, n) => (
            <div
              key={r.pagina.slug + (r.secao?.id ?? '')}
              id={`${idLista}-${n}`}
              role="option"
              aria-selected={n === ativo}
              className="ds-resultado"
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => ir(n)}
              onPointerEnter={() => setAtivo(n)}
            >
              <strong>
                {r.pagina.titulo}
                {r.secao && <span className="muted"> › {r.secao.titulo}</span>}
              </strong>
              <span className="small muted">{r.trecho}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/** Tema, modo e cor de destaque, ao vivo. */
function Aparencia({ vis, destaque, setDestaque }: { vis: PreferenciasVisuais; destaque: string; setDestaque: (d: string) => void }) {
  const [aberta, setAberta] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useCamada(aberta, () => setAberta(false));
  useEffect(() => {
    if (!aberta) return;
    const fora = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setAberta(false);
    document.addEventListener('pointerdown', fora);
    return () => document.removeEventListener('pointerdown', fora);
  }, [aberta]);
  return (
    <div className="ds-aparencia" ref={ref}>
      <button type="button" className="btn sm" aria-expanded={aberta} onClick={() => setAberta((v) => !v)}>
        Aparência
      </button>
      {aberta && (
        <div className="menu-pop ds-aparencia__pop">
          <div className="field">
            <span>Tema</span>
            <div className="seg">
              {TEMAS.map((t) => (
                <button key={t.id} type="button" aria-pressed={vis.tema === t.id} onClick={() => vis.setTema(t.id)} title={t.descricao}>
                  {t.nome}
                </button>
              ))}
            </div>
          </div>
          <div className="field">
            <span>Modo</span>
            <div className="seg">
              {MODOS.map((m) => (
                <button key={m.id} type="button" aria-pressed={vis.modo === m.id} onClick={() => vis.setModo(m.id)}>
                  {m.nome}
                </button>
              ))}
            </div>
          </div>
          <label className="field">
            <span>Cor de destaque</span>
            <select className="select" value={destaque} onChange={(e) => setDestaque(e.target.value)}>
              {DESTAQUES.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.nome}
                </option>
              ))}
            </select>
            <small className="muted">A cor da disciplina vira destaque no tema Sóbrio.</small>
          </label>
        </div>
      )}
    </div>
  );
}
