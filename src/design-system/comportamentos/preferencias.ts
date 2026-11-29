/**
 * Preferências visuais (tema e modo) guardadas neste navegador.
 *
 * O tema e o modo ficam em atributos do <html> (data-theme, data-mode); todo o
 * CSS de tema lê esses atributos. A disciplina (data-disc) é definida pelo app.
 */
import { useEffect, useState } from 'react';
import { TEMAS, type ModoId, type TemaId } from '../temas';

/**
 * O tema Escolar passou a ser o padrão. Antes dele, o padrão era Revista e ficava
 * salvo mesmo sem escolha; por isso só "Sóbrio" é tratado como escolha explícita.
 */
function temaInicial(prefixo: string): TemaId {
  try {
    const salvo = localStorage.getItem(prefixo + 'tema-v2');
    if (salvo && TEMAS.some((t) => t.id === salvo)) return salvo as TemaId;
    return localStorage.getItem(prefixo + 'revista-tema') === 'sobrio' ? 'sobrio' : 'escolar';
  } catch {
    return 'escolar';
  }
}

function modoInicial(prefixo: string): ModoId {
  try {
    const salvo = localStorage.getItem(prefixo + 'revista-modo');
    if (salvo === 'light' || salvo === 'dark') return salvo;
  } catch {
    /* sem armazenamento */
  }
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/** @param prefixo prefixo das chaves no armazenamento (o stage usa "stage:"). */
export function usePreferenciasVisuais(prefixo = '') {
  const [tema, setTema] = useState<TemaId>(() => temaInicial(prefixo));
  const [modo, setModo] = useState<ModoId>(() => modoInicial(prefixo));
  useEffect(() => {
    document.documentElement.dataset.theme = tema;
    document.documentElement.dataset.mode = modo;
    try {
      localStorage.setItem(prefixo + 'tema-v2', tema);
      localStorage.setItem(prefixo + 'revista-modo', modo);
    } catch {
      /* sem armazenamento */
    }
  }, [tema, modo, prefixo]);
  return { tema, setTema, modo, setModo };
}

export type PreferenciasVisuais = ReturnType<typeof usePreferenciasVisuais>;
