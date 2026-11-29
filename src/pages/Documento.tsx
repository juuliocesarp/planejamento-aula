import { useState } from 'react';
import { disc } from '../data/base';
import { BIMESTRES, MESES, SEMANAS, fmt } from '../data/calendario';
import { useStore } from '../store/store';
import { DiscTag } from '../design-system';
import { itensDisciplina, percentual } from '../store/progresso';
import { semanasDoPedido, type PedidoDoc } from './pedido';

export function Documento({ onGerar }: { onGerar: (p: PedidoDoc) => void }) {
  const s = useStore();
  const d = s.minhaDisc!;
  const doc = s.discs[d];
  const [p, setP] = useState<PedidoDoc>({ tipo: 'disciplina', disc: d, modo: 'bimestres', bims: [3], meses: [7, 8], bim: 3, de: 1, ate: SEMANAS[3].length });
  const set = (m: Partial<PedidoDoc>) => setP((x) => ({ ...x, ...m }));
  const itens = itensDisciplina(d, doc);
  const pend = itens.filter((i) => i.feito < 1);
  const pct = percentual(itens);

  return (
    <>
      <div className="page-head">
        <h1>Revisar e gerar documento</h1>
        <p>Veja o que falta e exporte o documento da sua disciplina, pronto para imprimir ou salvar em PDF.</p>
      </div>

      <section className="card">
        <div className="row">
          <h2 style={{ margin: 0 }}>Antes de finalizar</h2>
          <span className="spacer" />
          <span className="num">{pct}% do plano de {disc(d).curto}</span>
        </div>
        <div style={{ margin: '0.7rem 0 0.9rem' }}>
          <div className="barra" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Progresso do plano">
            <i style={{ width: pct + '%' }} />
          </div>
        </div>
        <p className="nota-ok small">
          ℹ Pendências <strong>não impedem</strong> exportar nem continuar trabalhando. No documento, o que estiver vazio aparece como "não preenchido".
        </p>
        <ul className="checklist">
          {itens.map((x) => (
            <li key={x.texto} className={x.feito >= 1 ? 'ok' : 'falta'}>
              <span aria-hidden className="check-ico">
                {x.feito >= 1 ? '✓' : '○'}
              </span>
              <span>{x.texto}</span>
              {x.feito < 1 && (
                <a className="small resolver" href={'#' + x.etapa}>
                  Resolver
                </a>
              )}
            </li>
          ))}
        </ul>
        {!pend.length && <p className="small" style={{ color: 'var(--ok)', margin: 0 }}>Tudo pronto na sua disciplina. 🎉</p>}
        <p className="small muted" style={{ margin: '0.6rem 0 0' }}>
          O documento do projeto inteiro (as 5 disciplinas e o roteiro de apresentação) fica na <a href="#visao">Visão geral do projeto</a> e é liberado quando todos completarem os planos.
        </p>
      </section>

      <section className="card stack">
        <h2>
          Exportar seu documento de <DiscTag d={d} />
        </h2>
        <h3 style={{ margin: 0 }}>Período</h3>
        <div className="seg">
          {(
            [
              ['bimestres', 'Bimestres'],
              ['meses', 'Meses'],
              ['semanas', 'Semanas'],
            ] as const
          ).map(([id, nome]) => (
            <button key={id} aria-pressed={p.modo === id} onClick={() => set({ modo: id })}>
              {nome}
            </button>
          ))}
        </div>
        {p.modo === 'bimestres' && (
          <div className="row">
            {BIMESTRES.map((b) => (
              <label key={b.n} className="row">
                <input type="checkbox" checked={p.bims.includes(b.n)} onChange={() => set({ bims: p.bims.includes(b.n) ? p.bims.filter((x) => x !== b.n) : [...p.bims, b.n].sort() })} />
                {b.n}º bimestre{b.n === 3 ? ' (projeto)' : ''}
              </label>
            ))}
          </div>
        )}
        {p.modo === 'meses' && (
          <div className="row">
            {MESES.map((m, i) =>
              i < 1 ? null : (
                <label key={m} className="row">
                  <input type="checkbox" checked={p.meses.includes(i)} onChange={() => set({ meses: p.meses.includes(i) ? p.meses.filter((x) => x !== i) : [...p.meses, i].sort((a, b) => a - b) })} />
                  {m}
                </label>
              ),
            )}
          </div>
        )}
        {p.modo === 'semanas' && (
          <div className="row">
            <select className="select" style={{ width: 'auto' }} value={p.bim} onChange={(e) => set({ bim: Number(e.target.value), de: 1, ate: SEMANAS[Number(e.target.value)].length })}>
              {BIMESTRES.map((b) => (
                <option key={b.n} value={b.n}>
                  {b.n}º bimestre
                </option>
              ))}
            </select>
            da semana
            <select className="select" style={{ width: 'auto' }} value={p.de} onChange={(e) => set({ de: Number(e.target.value) })}>
              {SEMANAS[p.bim].map((w) => (
                <option key={w.n} value={w.n}>
                  {w.n} ({fmt(w.inicio)})
                </option>
              ))}
            </select>
            até a semana
            <select className="select" style={{ width: 'auto' }} value={p.ate} onChange={(e) => set({ ate: Number(e.target.value) })}>
              {SEMANAS[p.bim]
                .filter((w) => w.n >= p.de)
                .map((w) => (
                  <option key={w.n} value={w.n}>
                    {w.n} ({fmt(w.fim)})
                  </option>
                ))}
            </select>
          </div>
        )}
        <div>
          <button className="btn primary" onClick={() => onGerar({ ...p, tipo: 'disciplina', disc: d })} disabled={!semanasDoPedido(p).length}>
            Exportar documento de {disc(d).curto}
          </button>
        </div>
      </section>
    </>
  );
}
