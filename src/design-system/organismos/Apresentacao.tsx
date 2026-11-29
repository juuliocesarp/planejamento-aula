/**
 * Apresentação em tela cheia, para projetar em sala.
 *
 * No tema Escolar é um grande quadro negro; nos outros, uma tela escura.
 * Os slides chegam prontos (cada um com título e conteúdo) e o organismo
 * cuida só da navegação: setas na tela, ← → / espaço / Início / Fim no
 * teclado, deslizar o dedo, pontos de progresso clicáveis e Esc para sair.
 */
import { createPortal } from 'react-dom';
import { useEffect, useRef, useState, type PointerEvent as RPointerEvent, type ReactNode } from 'react';
import { useCamada } from '../comportamentos/camadas';
import { useFocoPreso } from '../comportamentos/foco';

export interface Slide {
  id: string;
  /** Texto curto para os pontos de progresso e para leitores de tela. */
  rotulo: string;
  conteudo: ReactNode;
}

export function Apresentacao({ titulo, slides, inicio = 0, onFechar }: { titulo: string; slides: Slide[]; inicio?: number; onFechar: () => void }) {
  const [i, setI] = useState(Math.min(Math.max(0, inicio), slides.length - 1));
  const [direcao, setDirecao] = useState<'prox' | 'ant'>('prox');
  const ref = useRef<HTMLDivElement>(null);
  const toque = useRef<{ x: number; y: number } | null>(null);
  useCamada(true, onFechar);
  useFocoPreso(ref);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
      if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    };
  }, []);

  const ir = (alvo: number) => {
    if (alvo < 0 || alvo >= slides.length || alvo === i) return;
    setDirecao(alvo > i ? 'prox' : 'ant');
    setI(alvo);
  };

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (['ArrowRight', 'PageDown', ' '].includes(e.key)) (e.preventDefault(), ir(i + 1));
      if (['ArrowLeft', 'PageUp'].includes(e.key)) (e.preventDefault(), ir(i - 1));
      if (e.key === 'Home') (e.preventDefault(), ir(0));
      if (e.key === 'End') (e.preventDefault(), ir(slides.length - 1));
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  });

  const telaCheia = () => {
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    else ref.current?.requestFullscreen?.().catch(() => {});
  };

  const inicioToque = (e: RPointerEvent) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    toque.current = { x: e.clientX, y: e.clientY };
  };
  const fimToque = (e: RPointerEvent) => {
    const t = toque.current;
    toque.current = null;
    if (!t) return;
    const dx = e.clientX - t.x;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - t.y) * 1.3) ir(dx < 0 ? i + 1 : i - 1);
  };

  const atual = slides[i];
  return createPortal(
    <div ref={ref} className="apresentacao" role="dialog" aria-modal="true" aria-label={titulo} tabIndex={-1}>
      <div className="apresentacao__moldura">
        <div className="apresentacao__lousa superficie-lousa" onPointerDown={inicioToque} onPointerUp={fimToque}>
          <div className="apresentacao__topo">
            <span className="apresentacao__titulo">{titulo}</span>
            <span className="spacer" />
            {typeof document !== 'undefined' && document.fullscreenEnabled && (
              <button type="button" className="janela__botao" onClick={telaCheia} title="Tela cheia">
                <span aria-hidden>⛶</span>
                <span className="sr">Tela cheia</span>
              </button>
            )}
            <button type="button" className="janela__botao" onClick={onFechar} aria-label="Sair da apresentação">
              <span aria-hidden>✕</span>
            </button>
          </div>
          <section key={atual.id} className={`apresentacao__slide apresentacao__slide--${direcao}`} aria-roledescription="slide" aria-label={`${i + 1} de ${slides.length}: ${atual.rotulo}`}>
            {atual.conteudo}
          </section>
          <nav className="apresentacao__nav" aria-label="Slides">
            <button type="button" className="btn" onClick={() => ir(i - 1)} disabled={i === 0}>
              ‹ Anterior
            </button>
            <ol className="apresentacao__pontos">
              {slides.map((s, k) => (
                <li key={s.id}>
                  <button type="button" aria-current={k === i || undefined} onClick={() => ir(k)} title={s.rotulo}>
                    <span className="sr">{s.rotulo}</span>
                  </button>
                </li>
              ))}
            </ol>
            <span className="apresentacao__contador" aria-hidden>
              {i + 1} / {slides.length}
            </span>
            <button type="button" className="btn primary" onClick={() => ir(i + 1)} disabled={i === slides.length - 1}>
              Próximo ›
            </button>
          </nav>
        </div>
        <div className="janela__bandeja" aria-hidden />
      </div>
    </div>,
    document.body,
  );
}
