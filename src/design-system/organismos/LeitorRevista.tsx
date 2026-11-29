/**
 * Leitor em revista.
 *
 * Mostra uma edição da "Revista do Professor" (metodologias ou formas de
 * avaliação). Cada matéria ocupa sempre duas páginas: a da esquerda apresenta
 * (ilustração, título, como funciona) e a da direita aplica (quando usar,
 * passo a passo ou prós e contras, exemplo no projeto e fontes).
 *
 * Interação:
 *  - Telas largas: página dupla, a folha vira em 3D ao avançar ou voltar.
 *  - Celular: uma página por vez; a folha vira para o lado.
 *  - Setas na tela, ← → no teclado, deslizar o dedo, Início/Fim.
 *  - Sumário para pular direto a uma matéria.
 *  - Fecha por ✕, Esc, botão voltar do celular ou clique fora. Ler não escolhe nada.
 */
import { createPortal } from 'react-dom';
import { useEffect, useMemo, useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import { EDICOES, type Edicao, type EdicaoId, type Materia } from '../../data/revistaPedagogica';
import { useCamada } from '../comportamentos/camadas';
import { useFocoPreso } from '../comportamentos/foco';
import { Fontes } from '../moleculas/Informacao';
import { Ilustracao } from './Ilustracao';

type Virada = { dir: 'prox' | 'ant'; alvo: number } | null;
const DURACAO = 680;
const doisDigitos = (n: number) => String(n).padStart(2, '0');

export function LeitorRevista({ edicao: edicaoId, inicio, onFechar }: { edicao: EdicaoId; inicio?: string; onFechar: () => void }) {
  const edicao = EDICOES[edicaoId];
  const n = edicao.materias.length;
  const idxInicial = Math.max(0, edicao.materias.findIndex((m) => m.id === inicio));
  const dupla = useTelaLarga();
  // Na página dupla a posição é a matéria; na simples, a página (2 por matéria).
  const [pos, setPos] = useState(() => (dupla ? idxInicial : idxInicial * 2));
  const [virada, setVirada] = useState<Virada>(null);
  const [sumario, setSumario] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const toque = useRef<{ x: number; y: number } | null>(null);
  const total = dupla ? n : n * 2;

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

  const materiaAtual = dupla ? pos : Math.floor(pos / 2);
  const pagina = (idxPagina: number) => {
    const m = edicao.materias[Math.floor(idxPagina / 2)];
    return idxPagina % 2 === 0 ? <PaginaEsquerda edicao={edicao} m={m} i={Math.floor(idxPagina / 2)} /> : <PaginaDireita edicao={edicao} m={m} i={Math.floor(idxPagina / 2)} />;
  };
  const anuncio = `${edicao.materias[materiaAtual].titulo}. Matéria ${materiaAtual + 1} de ${n}.`;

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
                        ir(dupla ? i : i * 2, false);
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

function PaginaEsquerda({ edicao, m, i }: { edicao: Edicao; m: Materia; i: number }) {
  return (
    <article className="pg pg--esq">
      <header className="pg__cab">
        <span className="pg__marca">Revista do Professor</span>
        <span>{edicao.nome}</span>
      </header>
      <div className="pg__corpo">
        <figure className="pg__figura">
          <Ilustracao motivo={m.motivo} rotulo={`Ilustração: ${m.titulo}`} />
        </figure>
        <p className="pg__chapeu">
          <span className="pg__numero">{doisDigitos(i + 1)}</span> {m.chapeu}
        </p>
        <h2 className="pg__titulo">{m.titulo}</h2>
        <p className="pg__linha-fina">{m.linhaFina}</p>
        <h3 className="pg__entretitulo">Como funciona</h3>
        <p className="pg__texto pg__capitular">{m.comoFunciona}</p>
      </div>
      <footer className="pg__rodape">
        <span className="num">{i * 2 + 2}</span>
      </footer>
    </article>
  );
}

function PaginaDireita({ edicao, m, i }: { edicao: Edicao; m: Materia; i: number }) {
  const totalMin = useMemo(() => (m.passos ?? []).reduce((t, p) => t + p.min, 0) || 1, [m.passos]);
  const cores = ['#2b3fbf', '#6c3fc9', '#e8452c', '#ffb000', '#14213a'];
  return (
    <article className="pg pg--dir">
      <header className="pg__cab">
        <span>{edicao.secao}</span>
        <span className="pg__marca">{m.titulo}</span>
      </header>
      <div className="pg__corpo">
        {m.quandoUsar && (
          <blockquote className="pg__destaque">
            <span>Quando usar</span>
            {m.quandoUsar}
          </blockquote>
        )}
        {m.passos && m.passos.length > 0 && (
          <section className="pg__passos">
            <h3 className="pg__entretitulo">Uma aula de {totalMin} minutos</h3>
            <div className="pg__tempo" aria-hidden>
              {m.passos.map((p, k) => (
                <i key={k} style={{ flex: p.min, background: cores[k % cores.length] }} />
              ))}
            </div>
            <ol>
              {m.passos.map((p, k) => (
                <li key={k}>
                  <b style={{ ['--c' as string]: cores[k % cores.length] }}>
                    {p.titulo} <span className="num">{p.min} min</span>
                  </b>
                  {p.desc}
                </li>
              ))}
            </ol>
          </section>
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
        {m.exemplo && (
          <aside className="pg__exemplo">
            <span className="pg__ia">✦ Exemplo criado pela IA</span>
            <h3>No projeto da revista</h3>
            <p>{m.exemplo}</p>
          </aside>
        )}
      </div>
      <footer className="pg__rodape">
        <Fontes ids={m.fontes} />
        <span className="num">{i * 2 + 3}</span>
      </footer>
    </article>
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
