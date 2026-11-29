/**
 * Quadro (janela).
 *
 * No tema Escolar é um quadro negro: moldura de madeira, lousa com pó de giz e
 * bandeja com giz e apagador. Nos outros temas é um painel de vidro. A função é
 * a mesma em todos: mostrar um conteúdo por cima da tela sem perder o contexto.
 *
 * Comportamento:
 *  - Fecha pelo ✕, por Esc, pelo botão voltar do celular ou clicando fora.
 *  - "Ampliar" ocupa a tela inteira com letra maior, para projetar em sala.
 *  - O foco do teclado fica dentro do quadro e volta para a origem ao fechar.
 *  - A rolagem acontece por dentro da moldura; a moldura não se move.
 */
import { createPortal } from 'react-dom';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { movimentoReduzido, useCamada } from '../comportamentos/camadas';
import { useFocoPreso } from '../comportamentos/foco';
import { limparSelecao } from '../comportamentos/selecao';

export type TamanhoQuadro = 'p' | 'm' | 'g';

export interface QuadroProps {
  /** Nome da janela, lido por leitores de tela. */
  titulo: string;
  onFechar: () => void;
  children: ReactNode;
  /** p: confirmações curtas · m: detalhes · g: edição (padrão). */
  tamanho?: TamanhoQuadro;
  /** Classe extra para o conteúdo (ex.: "stack"). */
  classe?: string;
  /** Mostra o botão "Ampliar" para apresentar. Padrão: verdadeiro nos tamanhos m e g. */
  ampliavel?: boolean;
  semX?: boolean;
}

const SAIDA_MS = 170;

export function Quadro({ titulo, onFechar, children, tamanho = 'g', classe, ampliavel, semX }: QuadroProps) {
  const [saindo, setSaindo] = useState(false);
  const [ampliado, setAmpliado] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const fecharRef = useRef(onFechar);
  fecharRef.current = onFechar;

  const fechar = () => {
    if (movimentoReduzido()) return fecharRef.current();
    setSaindo(true);
    window.setTimeout(() => fecharRef.current(), SAIDA_MS);
  };

  useCamada(true, fechar);
  useFocoPreso(ref);
  useEffect(() => {
    limparSelecao();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const podeAmpliar = ampliavel ?? tamanho !== 'p';

  return createPortal(
    <div className="janela-fundo" data-saindo={saindo || undefined} onMouseDown={(e) => e.target === e.currentTarget && fechar()}>
      <div
        ref={ref}
        tabIndex={-1}
        className={`janela janela--${tamanho}` + (ampliado ? ' janela--ampliada' : '')}
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
      >
        <div className="janela__moldura">
          <div className="janela__lousa superficie-lousa">
            {(!semX || podeAmpliar) && (
              <div className="janela__acoes">
                {podeAmpliar && (
                  <button type="button" className="janela__botao" onClick={() => setAmpliado((v) => !v)} aria-pressed={ampliado} title={ampliado ? 'Voltar ao tamanho normal' : 'Ampliar para apresentar'}>
                    <span aria-hidden>{ampliado ? '⤡' : '⤢'}</span>
                    <span className="sr">{ampliado ? 'Reduzir' : 'Ampliar'}</span>
                  </button>
                )}
                {!semX && (
                  <button type="button" className="janela__botao" onClick={fechar} aria-label="Fechar">
                    <span aria-hidden>✕</span>
                  </button>
                )}
              </div>
            )}
            <div className={'janela__rolagem' + (classe ? ' ' + classe : '')}>{children}</div>
          </div>
          <div className="janela__bandeja" aria-hidden />
        </div>
      </div>
    </div>,
    document.body,
  );
}

/** Nome antigo, mantido para compatibilidade. Prefira `Quadro`. */
export function Modal({ classe, ...p }: QuadroProps) {
  const estreito = classe?.includes('modal-estreito');
  return <Quadro {...p} tamanho={p.tamanho ?? (estreito ? 'p' : 'g')} classe={classe?.replace('modal-estreito', '').trim() || undefined} />;
}
