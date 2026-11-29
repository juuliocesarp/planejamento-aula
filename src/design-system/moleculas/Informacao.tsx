/** Moléculas de informação: fontes, selo de origem, avisos da IA e barra de progresso. */
import { useEffect, useRef, useState } from 'react';
import { FONTES, expandirFontes } from '../../data/base';
import type { DiscId } from '../../data/tipos';
import type { Origem } from '../../store/tipos';

export function Fontes({ ids, disc: d }: { ids: string[]; disc?: DiscId }) {
  const lista = expandirFontes(ids, d);
  if (!lista.length) return null;
  return (
    <span className="row small" style={{ gap: '0.5rem' }}>
      <span className="muted">{lista.length > 1 ? 'Fontes:' : 'Fonte:'}</span>
      {lista.map((id) => (
        <Fonte key={id} id={id} />
      ))}
    </span>
  );
}

/** Nome da fonte com uma dica ao passar o mouse ou tocar (referência completa e link). */
export function Fonte({ id }: { id: string }) {
  const f = FONTES[id];
  const [aberto, setAberto] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!aberto) return;
    const fechar = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setAberto(false);
    document.addEventListener('click', fechar);
    return () => document.removeEventListener('click', fechar);
  }, [aberto]);
  if (!f) return null;
  return (
    <span className="fonte" ref={ref} onMouseEnter={() => setAberto(true)} onMouseLeave={() => setAberto(false)}>
      <button type="button" onClick={() => setAberto((a) => !a)} aria-expanded={aberto}>
        {f.titulo}
      </button>
      {aberto && (
        <span className="fonte-tip" role="tooltip">
          {f.detalhe}
          {f.url ? (
            <>
              {' '}
              <a href={f.url} target="_blank" rel="noreferrer">
                Abrir a fonte ↗
              </a>
            </>
          ) : null}
        </span>
      )}
    </span>
  );
}

export function SeloOrigem({ origem }: { origem: Origem }) {
  if (origem === 'ia') return <span className="ia-badge">Sugestão da IA</span>;
  if (origem === 'editado') return <span className="edit-badge">Editada por você</span>;
  return null;
}

/** Aviso fixo no topo das aulas sugeridas pela IA. */
export function AvisoIA() {
  return (
    <div className="aviso-ia" role="note">
      <span aria-hidden style={{ fontSize: '1.3rem', color: 'var(--ia)' }}>
        ✦
      </span>
      <div>
        <strong>Estas aulas foram sugeridas pela IA.</strong>
        <p className="small" style={{ margin: '0.2rem 0 0' }}>
          Tudo é editável. Cada sugestão mostra a fonte de onde saiu.
        </p>
      </div>
    </div>
  );
}

/** Mostra uma sugestão da IA só quando a pessoa pede, com a opção de usar. */
export function VerSugestao({ texto, fontes, onUsar, rotulo = 'Ver sugestão da IA', disc: d }: { texto: string; fontes: string[]; onUsar: (t: string) => void; rotulo?: string; disc?: DiscId }) {
  const [aberto, setAberto] = useState(false);
  if (!aberto)
    return (
      <button type="button" className="btn sm ia" onClick={() => setAberto(true)}>
        ✦ {rotulo}
      </button>
    );
  return (
    <div className="ia-box stack">
      <div className="row">
        <span className="ia-badge">Sugestão da IA</span>
        <span className="spacer" />
        <button type="button" className="btn sm ghost" onClick={() => setAberto(false)}>
          Fechar
        </button>
      </div>
      <div style={{ whiteSpace: 'pre-wrap' }}>{texto}</div>
      <div className="row">
        <Fontes ids={fontes} disc={d} />
        <span className="spacer" />
        <button
          type="button"
          className="btn sm primary"
          onClick={() => {
            onUsar(texto);
            setAberto(false);
          }}
        >
          Usar esta sugestão
        </button>
      </div>
    </div>
  );
}

export const fmtN = (n: number) => (Math.round(n * 100) / 100).toString().replace('.', ',');

/** Barra de progresso com legenda "x / máx" e quanto falta. */
export function Barra({ valor, max, rotulo }: { valor: number; max: number; rotulo: string }) {
  const pct = Math.min(100, (valor / max) * 100);
  const passou = valor > max;
  return (
    <div>
      <div className={'barra' + (passou ? ' estourou' : '')} role="meter" aria-valuemin={0} aria-valuemax={max} aria-valuenow={valor} aria-label={rotulo}>
        <i style={{ width: pct + '%' }} />
      </div>
      <div className="barra-legenda">
        <span className="num">
          {fmtN(valor)} / {max}
        </span>
        <span className={passou ? '' : 'muted'} style={passou ? { color: 'var(--hot)', fontWeight: 600 } : undefined}>
          {passou ? `Passou ${fmtN(valor - max)}` : valor === max ? 'Completo' : `Faltam ${fmtN(max - valor)}`}
        </span>
      </div>
    </div>
  );
}
