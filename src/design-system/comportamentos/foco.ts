/**
 * Mantém o foco do teclado dentro de uma camada aberta (janela, leitor) e
 * devolve o foco ao elemento de origem quando ela fecha.
 */
import { useEffect, type RefObject } from 'react';

const FOCAVEIS = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function useFocoPreso(ref: RefObject<HTMLElement | null>, ativo = true) {
  useEffect(() => {
    if (!ativo) return;
    const origem = document.activeElement as HTMLElement | null;
    const el = ref.current;
    // Foca o primeiro campo, ou a própria camada, para leitores de tela anunciarem o título.
    requestAnimationFrame(() => {
      const primeiro = el?.querySelector<HTMLElement>('[data-foco-inicial]') ?? el;
      primeiro?.focus({ preventScroll: true });
    });
    const prender = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !el) return;
      const itens = [...el.querySelectorAll<HTMLElement>(FOCAVEIS)].filter((x) => x.offsetParent !== null);
      if (!itens.length) return;
      const [a, z] = [itens[0], itens[itens.length - 1]];
      if (e.shiftKey && (document.activeElement === a || document.activeElement === el)) {
        e.preventDefault();
        z.focus();
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault();
        a.focus();
      }
    };
    el?.addEventListener('keydown', prender);
    return () => {
      el?.removeEventListener('keydown', prender);
      if (origem && document.contains(origem)) origem.focus({ preventScroll: true });
    };
  }, [ref, ativo]);
}
