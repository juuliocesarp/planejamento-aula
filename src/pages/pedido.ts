/** Pedido de documento: qual disciplina (ou o projeto) e qual período imprimir. */
import { BIMESTRES, SEMANAS, mesDe, type Semana } from '../data/calendario';
import type { DiscId } from '../data/tipos';

export interface PedidoDoc {
  tipo: 'disciplina' | 'projeto';
  disc: DiscId;
  modo: 'bimestres' | 'meses' | 'semanas';
  bims: number[];
  meses: number[];
  bim: number;
  de: number;
  ate: number;
}

/** Semanas do calendário que entram no documento. */
export function semanasDoPedido(p: PedidoDoc): Semana[] {
  const todas = BIMESTRES.flatMap((b) => SEMANAS[b.n]);
  if (p.modo === 'bimestres') return todas.filter((w) => p.bims.includes(w.bim));
  if (p.modo === 'meses') return todas.filter((w) => p.meses.includes(mesDe(w.inicio)) || p.meses.includes(mesDe(w.fim)));
  return SEMANAS[p.bim].filter((w) => w.n >= p.de && w.n <= p.ate);
}
