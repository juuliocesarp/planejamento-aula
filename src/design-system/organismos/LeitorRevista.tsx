/**
 * Leitor em revista.
 *
 * Mostra uma edição da "Revista do Professor" (metodologias ou formas de
 * avaliação). Cada matéria ocupa quatro páginas (duas páginas duplas):
 *   1. Abertura: ilustração, título e o parágrafo de entrada.
 *   2. Como funciona, quando usar, a frase em destaque e (avaliações) prós e contras.
 *   3. Na prática: a aula minuto a minuto (e dicas) ou como aplicar e o instrumento pronto.
 *   4. Na sala de aula: a cena, o exemplo no projeto (e, nas avaliações, dicas).
 *
 * Interação:
 *  - Telas largas: página dupla, a folha vira em 3D ao avançar ou voltar.
 *  - Celular: uma página por vez; a folha vira para o lado.
 *  - Setas na tela, ← → no teclado, deslizar o dedo, Início/Fim.
 *  - Sumário para pular direto a uma matéria.
 *  - Fecha por ✕, Esc, botão voltar do celular ou clique fora. Ler não escolhe nada.
 */
import { createPortal } from 'react-dom';
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type PointerEvent as RPointerEvent, type ReactNode } from 'react';
import { EDICOES, type Edicao, type EdicaoId, type Materia } from '../../data/revistaPedagogica';
import { useCamada } from '../comportamentos/camadas';
import { useFocoPreso } from '../comportamentos/foco';
import { limparSelecao } from '../comportamentos/selecao';
import { Fontes } from '../moleculas/Informacao';
import { Ilustracao } from './Ilustracao';

type Virada = { dir: 'prox' | 'ant'; alvo: number } | null;
const DURACAO = 680;
/** Páginas por matéria (duas páginas duplas). */
const PPM = 4;
const doisDigitos = (n: number) => String(n).padStart(2, '0');

export function LeitorRevista({ edicao: edicaoId, inicio, onFechar }: { edicao: EdicaoId; inicio?: string; onFechar: () => void }) {
  const edicao = EDICOES[edicaoId];
  const n = edicao.materias.length;
  const idxInicial = Math.max(0, edicao.materias.findIndex((m) => m.id === inicio));
  const dupla = useTelaLarga();
  // Na página dupla a posição é a página dupla; na simples, a página.
  const [pos, setPos] = useState(() => (dupla ? (idxInicial * PPM) / 2 : idxInicial * PPM));
  const [virada, setVirada] = useState<Virada>(null);
  const [sumario, setSumario] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const toque = useRef<{ x: number; y: number } | null>(null);
  const total = dupla ? (n * PPM) / 2 : n * PPM;

  // Ao trocar entre página dupla e simples, mantém a mesma matéria aberta.
  const anterior = useRef(dupla);
  useEffect(() => {
    if (anterior.current === dupla) return;
    setPos((p) => (dupla ? Math.floor(p / 2) : p * 2));
    setVirada(null);
    anterior.current = dupla;
  }, [dupla]);

  useCamada(true, onFechar);
  useCamada(sumario, () => setSumario(false));
  useFocoPreso(ref);
  useEffect(() => {
    limparSelecao();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const ir = (alvo: number, animar = true) => {
    if (virada || alvo < 0 || alvo >= total || alvo === pos) return;
    if (!animar || Math.abs(alvo - pos) > 1 || matchMedia('(prefers-reduced-motion: reduce)').matches) return setPos(alvo);
    setVirada({ dir: alvo > pos ? 'prox' : 'ant', alvo });
  };
  const terminar = () => {
    if (!virada) return;
    setPos(virada.alvo);
    setVirada(null);
  };
  // Garantia caso o navegador não dispare o fim da animação.
  useEffect(() => {
    if (!virada) return;
    const t = window.setTimeout(terminar, DURACAO + 80);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [virada]);

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (sumario) return;
      // Home e End saltam direto, sem a animação de virar página.
      const destino: Record<string, [number, boolean?]> = { ArrowRight: [pos + 1], PageDown: [pos + 1], ArrowLeft: [pos - 1], PageUp: [pos - 1], Home: [0, false], End: [total - 1, false] };
      if (!(e.key in destino)) return;
      e.preventDefault();
      ir(...destino[e.key]);
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  });

  const inicioToque = (e: RPointerEvent) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    toque.current = { x: e.clientX, y: e.clientY };
  };
  const fimToque = (e: RPointerEvent) => {
    const t = toque.current;
    toque.current = null;
    if (!t) return;
    const dx = e.clientX - t.x;
    const dy = e.clientY - t.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) ir(dx < 0 ? pos + 1 : pos - 1);
  };

  const paginaAtual = dupla ? pos * 2 : pos;
  const materiaAtual = Math.floor(paginaAtual / PPM);
  const pagina = (idxPagina: number) => {
    const i = Math.floor(idxPagina / PPM);
    const props = { edicao, m: edicao.materias[i], i, numero: idxPagina + 2 };
    return [<PaginaAbertura key="a" {...props} />, <PaginaExplica key="b" {...props} />, <PaginaPratica key="c" {...props} />, <PaginaSala key="d" {...props} />][idxPagina % PPM];
  };
  const anuncio = `${edicao.materias[materiaAtual].titulo}. Matéria ${materiaAtual + 1} de ${n}, ${dupla ? `páginas ${paginaAtual + 2} e ${paginaAtual + 3}` : `página ${paginaAtual + 2}`}.`;

  return createPortal(
    <div className="leitor-fundo" onMouseDown={(e) => e.target === e.currentTarget && onFechar()}>
      <div ref={ref} className="leitor" role="dialog" aria-modal="true" aria-label={`Revista do Professor: ${edicao.nome}`} tabIndex={-1}>
        <header className="leitor__barra vidro">
          <div className="leitor__titulo">
            <strong>Revista do Professor</strong>
            <span>
              {edicao.nome} · {materiaAtual + 1} de {n}
            </span>
          </div>
          <span className="spacer" />
          <div className="leitor__sumario">
            <button type="button" className="btn sm" aria-expanded={sumario} onClick={() => setSumario((v) => !v)}>
              Sumário
            </button>
            {sumario && (
              <ol className="leitor__lista vidro">
                {edicao.materias.map((m, i) => (
                  <li key={m.id}>
                    <button
                      type="button"
                      aria-current={i === materiaAtual || undefined}
                      onClick={() => {
                        setSumario(false);
                        ir(dupla ? (i * PPM) / 2 : i * PPM, false);
                      }}
                    >
                      <span className="num">{doisDigitos(i + 1)}</span> {m.titulo}
                    </button>
                  </li>
                ))}
              </ol>
            )}
          </div>
          <button type="button" className="janela__botao" onClick={onFechar} aria-label="Fechar a revista">
            <span aria-hidden>✕</span>
          </button>
        </header>

        <div className="leitor__palco" onPointerDown={inicioToque} onPointerUp={fimToque} onPointerCancel={() => (toque.current = null)}>
          <button type="button" className="leitor__seta leitor__seta--ant" onClick={() => ir(pos - 1)} disabled={pos === 0} aria-label="Página anterior">
            ‹
          </button>

          {dupla ? (
            <div className="livro livro--dupla">
              {/* Páginas fixas: o que fica visível por baixo da folha que vira. */}
              <div className="livro__slot">{pagina((virada?.dir === 'ant' ? virada.alvo : pos) * 2)}</div>
              <div className="livro__slot">{pagina((virada?.dir === 'prox' ? virada.alvo : pos) * 2 + 1)}</div>
              {virada && (
                <div className={`folha folha--${virada.dir}`} onAnimationEnd={terminar}>
                  <div className="folha__face">{virada.dir === 'prox' ? pagina(pos * 2 + 1) : pagina(pos * 2)}</div>
                  <div className="folha__face folha__verso">{virada.dir === 'prox' ? pagina(virada.alvo * 2) : pagina(virada.alvo * 2 + 1)}</div>
                </div>
              )}
            </div>
          ) : (
            <div className="livro livro--simples">
              <div className="livro__slot">{pagina(virada?.dir === 'prox' ? virada.alvo : pos)}</div>
              {virada && (
                <div className={`folha folha--simples-${virada.dir}`} onAnimationEnd={terminar}>
                  <div className="folha__face">{pagina(virada.dir === 'prox' ? pos : virada.alvo)}</div>
                </div>
              )}
            </div>
          )}

          <button type="button" className="leitor__seta leitor__seta--prox" onClick={() => ir(pos + 1)} disabled={pos >= total - 1} aria-label="Próxima página">
            ›
          </button>
        </div>
        <p className="leitor__dica">
          <span className="esconde-mobile">Use as setas do teclado para virar a página.</span>
          <span className="so-mobile">Deslize para o lado para virar a página.</span>
        </p>
        <p className="sr" aria-live="polite">
          {anuncio}
        </p>
      </div>
    </div>,
    document.body,
  );
}

type PropsPagina = { edicao: Edicao; m: Materia; i: number; numero: number };
const CORES = ['#2b3fbf', '#6c3fc9', '#e8452c', '#d98e00', '#14213a'];

/**
 * Ajusta o corpo do texto para a página caber sem rolagem: reduz o fator --k
 * (multiplica os tamanhos de letra em revista.css) até o texto caber, sem
 * passar de 80% do tamanho normal. Abaixo disso, a página rola por dentro.
 */
function useCaberNaPagina() {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const pg = ref.current;
    const corpo = pg?.querySelector<HTMLElement>('.pg__corpo');
    if (!pg || !corpo) return;
    const ajustar = () => {
      let k = 1;
      pg.style.setProperty('--k', '1');
      while (corpo.scrollHeight > corpo.clientHeight + 1 && k > 0.8) {
        k = Math.round((k - 0.04) * 100) / 100;
        pg.style.setProperty('--k', String(k));
      }
    };
    ajustar();
    const obs = new ResizeObserver(ajustar);
    obs.observe(pg);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function Pagina({ lado, cab, numero, rodape, children }: { lado: 'esq' | 'dir'; cab: [string, string]; numero: number; rodape?: ReactNode; children: ReactNode }) {
  const ref = useCaberNaPagina();
  return (
    <article ref={ref} className={`pg pg--${lado}`}>
      <header className="pg__cab">
        <span className={lado === 'esq' ? 'pg__marca' : undefined}>{cab[0]}</span>
        <span className={lado === 'dir' ? 'pg__marca' : undefined}>{cab[1]}</span>
      </header>
      <div className="pg__corpo">{children}</div>
      <footer className="pg__rodape">
        {rodape}
        <span className="num">{numero}</span>
      </footer>
    </article>
  );
}

/** 1. Abertura: ilustração, chapéu, título, linha fina e o parágrafo de entrada. */
function PaginaAbertura({ edicao, m, i, numero }: PropsPagina) {
  return (
    <Pagina lado="esq" cab={['Revista do Professor', edicao.nome]} numero={numero}>
      <figure className="pg__figura">
        <Ilustracao motivo={m.motivo} rotulo={`Ilustração: ${m.titulo}`} />
      </figure>
      <p className="pg__chapeu">
        <span className="pg__numero">{doisDigitos(i + 1)}</span> {m.chapeu}
      </p>
      <h2 className="pg__titulo">{m.titulo}</h2>
      <p className="pg__linha-fina">{m.linhaFina}</p>
      <p className="pg__abertura">{m.abertura}</p>
    </Pagina>
  );
}

/** 2. Como funciona, quando usar, olho e (avaliações) a balança de prós e contras. */
function PaginaExplica({ edicao, m, numero }: PropsPagina) {
  return (
    <Pagina lado="dir" cab={[edicao.secao, m.titulo]} numero={numero}>
      <h3 className="pg__entretitulo">Como funciona</h3>
      <p className="pg__texto pg__capitular">{m.comoFunciona}</p>
      {m.destaque && (
        <p className="pg__olho">
          <span aria-hidden>“</span>
          {m.destaque}
        </p>
      )}
      {m.quandoUsar && (
        <blockquote className="pg__destaque">
          <span>Quando usar</span>
          {m.quandoUsar}
        </blockquote>
      )}
      {(m.pros || m.contras) && (
        <section className="pg__balanca">
          <div>
            <h3 className="pg__entretitulo">A favor</h3>
            <p className="pg__texto">{m.pros}</p>
          </div>
          <div>
            <h3 className="pg__entretitulo">Cuidado</h3>
            <p className="pg__texto">{m.contras}</p>
          </div>
        </section>
      )}
    </Pagina>
  );
}

/** 3. Na prática: a aula minuto a minuto (metodologias) ou como aplicar e o instrumento (avaliações). */
function PaginaPratica({ edicao, m, numero }: PropsPagina) {
  const totalMin = useMemo(() => (m.passos ?? []).reduce((t, p) => t + p.min, 0) || 1, [m.passos]);
  return (
    <Pagina lado="esq" cab={['Revista do Professor', 'Na prática']} numero={numero}>
      <p className="pg__chapeu">{edicao.secao}</p>
      {m.passos && m.passos.length > 0 && (
        <section className="pg__passos">
          <h3 className="pg__subtitulo">Uma aula de {totalMin} minutos</h3>
          <div className="pg__tempo" aria-hidden>
            {m.passos.map((p, k) => (
              <i key={k} style={{ flex: p.min, background: CORES[k % CORES.length] }} />
            ))}
          </div>
          <ol>
            {m.passos.map((p, k) => (
              <li key={k}>
                <b style={{ ['--c' as string]: CORES[k % CORES.length] }}>
                  {p.titulo} <span className="num">{p.min} min</span>
                </b>
                {p.desc}
              </li>
            ))}
          </ol>
        </section>
      )}
      {m.etapas && (
        <section className="pg__passos">
          <h3 className="pg__subtitulo">Como aplicar</h3>
          <ol className="pg__etapas">
            {m.etapas.map((p, k) => (
              <li key={k}>
                <b style={{ ['--c' as string]: CORES[k % CORES.length] }}>
                  <span className="num">{k + 1}</span> {p.titulo}
                </b>
                {p.desc}
              </li>
            ))}
          </ol>
        </section>
      )}
      {m.passos && <DicasArmadilhas m={m} />}
      {m.instrumento && (
        <aside className="pg__ficha">
          <span className="pg__ia">✦ Modelo criado pela IA · recorte e use</span>
          <h3>{m.instrumento.titulo}</h3>
          <ul>
            {m.instrumento.itens.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </aside>
      )}
    </Pagina>
  );
}

/** 4. Na sala de aula: a cena e o exemplo no projeto (nas avaliações, também dicas e armadilhas). */
function PaginaSala({ m, numero }: PropsPagina) {
  return (
    <Pagina lado="dir" cab={['Na sala de aula', m.titulo]} numero={numero} rodape={<Fontes ids={m.fontes} />}>
      {m.cena && m.cena.length > 0 && (
        <section className="pg__cena">
          <span className="pg__ia">✦ Cena ilustrativa criada pela IA</span>
          {m.cena.map((f, k) => (
            <p key={k}>
              <b>{f.quem}</b> {f.fala}
            </p>
          ))}
        </section>
      )}
      {m.exemplo && (
        <aside className="pg__exemplo">
          <span className="pg__ia">✦ Exemplo criado pela IA</span>
          <h3>No projeto da revista</h3>
          <p>{m.exemplo}</p>
        </aside>
      )}
      {!m.passos && <DicasArmadilhas m={m} />}
    </Pagina>
  );
}

/** Dicas e armadilhas, lado a lado. Ficam na página 3 nas metodologias e na 4 nas avaliações (equilíbrio de texto). */
function DicasArmadilhas({ m }: { m: Materia }) {
  if (!m.dicas.length && !m.armadilhas.length) return null;
  return (
    <section className="pg__dicas">
      <div>
        <h3 className="pg__entretitulo">Dicas</h3>
        <ul>
          {m.dicas.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="pg__entretitulo pg__entretitulo--quente">Armadilhas</h3>
        <ul>
          {m.armadilhas.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Página dupla quando há espaço para duas páginas legíveis lado a lado. */
function useTelaLarga() {
  const consulta = '(min-width: 900px) and (min-height: 540px)';
  const [larga, setLarga] = useState(() => matchMedia(consulta).matches);
  useEffect(() => {
    const mq = matchMedia(consulta);
    const f = () => setLarga(mq.matches);
    mq.addEventListener('change', f);
    return () => mq.removeEventListener('change', f);
  }, []);
  return larga;
}
