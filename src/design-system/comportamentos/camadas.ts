/**
 * Pilha de camadas (janelas, listas flutuantes, gavetas, leitor em revista).
 *
 * Regras de interação:
 *  - Só a camada do topo responde ao Esc.
 *  - O botão "voltar" do celular ou do navegador fecha a camada do topo,
 *    em vez de sair da tela (uma entrada no histórico é criada enquanto
 *    houver alguma camada aberta).
 */
import { useEffect, useRef } from 'react';

type Camada = { id: number; fechar: () => void };
const camadas: Camada[] = [];
let proxCamada = 1;
let entradaNoHistorico = false;
let ignorarPop = 0;

function sincronizarHistorico() {
  window.setTimeout(() => {
    if (camadas.length && !entradaNoHistorico) {
      history.pushState({ revistaCamada: true }, '');
      entradaNoHistorico = true;
    } else if (!camadas.length && entradaNoHistorico) {
      entradaNoHistorico = false;
      ignorarPop++;
      history.back();
    }
  }, 0);
}

if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => {
    if (ignorarPop) {
      ignorarPop--;
      return;
    }
    if (!entradaNoHistorico) return;
    entradaNoHistorico = false;
    camadas.pop()?.fechar();
    sincronizarHistorico();
  });
  document.addEventListener(
    'keydown',
    (e) => {
      if (e.key !== 'Escape' || !camadas.length) return;
      e.stopPropagation();
      e.preventDefault();
      camadas.pop()!.fechar();
      sincronizarHistorico();
    },
    true,
  );
}

/** Registra uma camada aberta enquanto `ativa` for verdadeiro. */
export function useCamada(ativa: boolean, fechar: () => void) {
  const fecharRef = useRef(fechar);
  fecharRef.current = fechar;
  useEffect(() => {
    if (!ativa) return;
    const c: Camada = { id: proxCamada++, fechar: () => fecharRef.current() };
    camadas.push(c);
    sincronizarHistorico();
    return () => {
      const i = camadas.indexOf(c);
      if (i >= 0) camadas.splice(i, 1);
      sincronizarHistorico();
    };
  }, [ativa]);
}

/** Verdadeiro quando o sistema pede menos movimento. */
export const movimentoReduzido = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
