/**
 * Visão geral do projeto: andamento das cinco disciplinas, calendário integrado
 * (em tabela ou semana a semana) e o modo apresentação para projetar em sala.
 */
import { useMemo, useState } from 'react';
import { DISCIPLINAS, PERFIS, PROJETO, disc } from '../data/base';
import { BIMESTRES, SEMANAS, fmt } from '../data/calendario';
import { caixinha } from '../data/caixinhas';
import { FASES } from '../data/aulas3bim';
import type { DiscId } from '../data/tipos';
import { aulaAtual, caixinhasNaSemana, useStore, type Store } from '../store/store';
import { Apresentacao, DiscTag, Modal, fmtN, type Slide } from '../design-system';
import { formaAvaliacao, metodologia } from '../data/metodologias';
import { AulaEditor } from '../components/AulaEditor';
import { ListaSemanas } from './Conteudos';
import type { PedidoDoc } from './Documento';
import { itensDisciplina, itensProjeto, percentual } from '../store/progresso';

type Vista = 'tabela' | 'semana';

export function VisaoGeral({ onGerar }: { onGerar: (p: PedidoDoc) => void }) {
  const s = useStore();
  const [bim, setBim] = useState(3);
  const [vista, setVista] = useState<Vista>('tabela');
  const [semSel, setSemSel] = useState(1);
  const [entrar, setEntrar] = useState<DiscId | null>(null);
  const [aula, setAula] = useState<{ d: DiscId; bim: number; sem: number; n: number } | null>(null);
  const [semana, setSemana] = useState<{ d: DiscId; sem: number } | null>(null);
  const [apresentar, setApresentar] = useState<number | null>(null);
  const semanas = SEMANAS[bim];
  const dono = (d: DiscId) => {
    const p = PERFIS.find((x) => x.disc === d) ?? PERFIS.find((x) => s.frentes[d as 'red' | 'gl'] === x.id);
    return p?.nome ?? 'a definir';
  };
  const slides = useMemo(() => montarSlides(s), [s]);
  const slideDaSemana = (n: number) => Math.max(0, slides.findIndex((x) => x.id === `semana-${n}`));

  return (
    <>
      <div className="page-head row" style={{ alignItems: 'flex-end' }}>
        <div style={{ flex: '1 1 24rem' }}>
          <h1>Visão geral do projeto</h1>
          <p>As cinco disciplinas lado a lado, semana a semana.</p>
        </div>
        <button className="btn primary" onClick={() => setApresentar(0)}>
          ▶ Apresentar no quadro
        </button>
      </div>

      <ProgressoProjeto onGerar={onGerar} dono={dono} />

      <div className="row visao-cab">
        <h2 style={{ margin: 0 }}>Calendário das cinco disciplinas</h2>
        <span className="spacer" />
        <div className="seg" role="group" aria-label="Forma de ver">
          <button aria-pressed={vista === 'tabela'} onClick={() => setVista('tabela')}>
            Tabela
          </button>
          <button aria-pressed={vista === 'semana'} onClick={() => setVista('semana')}>
            Semana a semana
          </button>
        </div>
      </div>
      <div className="bim-tabs">
        {BIMESTRES.map((b) => (
          <button key={b.n} className={'bim-tab' + (b.n === 3 ? ' bim-projeto' : ' bim-fora')} aria-pressed={bim === b.n} onClick={() => (setBim(b.n), setSemSel(1))}>
            <span className="row" style={{ gap: '0.4rem' }}>
              {b.n}º bimestre {b.n === 3 && <span className="selo-bim">Projeto</span>}
            </span>
            <small>
              {fmt(b.inicio)} a {fmt(b.fim)}
            </small>
          </button>
        ))}
      </div>

      {vista === 'tabela' ? (
        <div className="card grade">
          <table>
            <thead>
              {bim === 3 && (
                <tr className="fases-linha">
                  <th />
                  {FASES.map((f) => (
                    <th key={f.nome} colSpan={f.semanas[1] - f.semanas[0] + 1}>
                      <span className={'fase ' + f.cor}>{f.nome}</span>
                    </th>
                  ))}
                  {semanas.length > 10 && <th colSpan={semanas.length - 10} />}
                </tr>
              )}
              <tr>
                <th className="grade__canto">Disciplina</th>
                {semanas.map((w) => (
                  <th key={w.n}>
                    Sem. {w.n}
                    <span className="grade__data">{fmt(w.inicio)}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DISCIPLINAS.map((x) => {
                const doc = s.discs[x.id];
                return (
                  <tr key={x.id}>
                    <th className="grade__disc">
                      <DiscTag d={x.id} curto />
                      <span className="small muted">{dono(x.id)}</span>
                      <button className="btn sm" onClick={() => setEntrar(x.id)}>
                        Ver calendário
                      </button>
                    </th>
                    {semanas.map((w) => {
                      const cxs = caixinhasNaSemana(doc, bim, w.n);
                      const aulas = doc.modo ? Array.from({ length: doc.aulasSemana }, (_, i) => aulaAtual(x.id, doc, bim, w.n, i + 1)) : [];
                      return (
                        <td key={w.n}>
                          {!doc.modo && <span className="small muted">—</span>}
                          {cxs.map(({ id, inicio }) => (
                            <button
                              key={id}
                              className={'cx' + (inicio ? '' : ' continua')}
                              style={{ ['--c' as string]: `var(${disc(x.id).cor})` }}
                              onClick={() => setSemana({ d: x.id, sem: w.n })}
                              title="Ver as aulas desta semana"
                            >
                              {!inicio && <span className="meta continua-rotulo">↳ continuação</span>}
                              <strong>{caixinha(id)!.titulo}</strong>
                            </button>
                          ))}
                          {aulas.map((a, i) => (
                            <button key={i} className={'mini-aula' + (a.titulo ? '' : ' vazia')} onClick={() => setAula({ d: x.id, bim, sem: w.n, n: i + 1 })} title={a.titulo || 'Aula não planejada'}>
                              <span className="num">A{i + 1}</span> {a.titulo || 'não planejada'}
                            </button>
                          ))}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <section className="por-semana">
          <div className="por-semana__trilha" role="group" aria-label="Semana">
            {semanas.map((w) => {
              const fase = bim === 3 ? FASES.find((f) => w.n >= f.semanas[0] && w.n <= f.semanas[1]) : undefined;
              return (
                <button key={w.n} className={'por-semana__sem' + (fase ? ' ' + fase.cor : '')} aria-pressed={semSel === w.n} onClick={() => setSemSel(w.n)}>
                  <b>{w.n}</b>
                  <small>{fmt(w.inicio)}</small>
                </button>
              );
            })}
          </div>
          <div className="row" style={{ margin: '0.9rem 0 0.6rem' }}>
            <h3 style={{ margin: 0 }}>
              Semana {semSel} · {fmt(semanas[semSel - 1].inicio)} a {fmt(semanas[semSel - 1].fim)}
            </h3>
            <span className="spacer" />
            {bim === 3 && (
              <button className="btn sm" onClick={() => setApresentar(slideDaSemana(semSel))}>
                ▶ Apresentar esta semana
              </button>
            )}
          </div>
          <div className="por-semana__grade">
            {DISCIPLINAS.map((x) => {
              const doc = s.discs[x.id];
              const cxs = caixinhasNaSemana(doc, bim, semSel);
              return (
                <article key={x.id} className="card por-semana__disc" style={{ ['--c' as string]: `var(${x.cor})` }}>
                  <DiscTag d={x.id} />
                  {!doc.modo ? (
                    <p className="muted small">Calendário ainda não começou.</p>
                  ) : (
                    <>
                      <p className="por-semana__cx">{cxs.map((c) => caixinha(c.id)!.titulo).join(' + ') || 'Sem conteúdo nesta semana'}</p>
                      <ol className="por-semana__aulas">
                        {Array.from({ length: doc.aulasSemana }, (_, i) => aulaAtual(x.id, doc, bim, semSel, i + 1)).map((a, i) => (
                          <li key={i}>
                            <button className="mini-aula" onClick={() => setAula({ d: x.id, bim, sem: semSel, n: i + 1 })}>
                              <span className="num">Aula {i + 1}</span> {a.titulo || <em>não planejada</em>}
                              {metodologia(a.metodologia) && <span className="por-semana__met">{metodologia(a.metodologia)!.nome}</span>}
                            </button>
                          </li>
                        ))}
                      </ol>
                    </>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {entrar && (
        <section style={{ marginTop: '1.5rem' }}>
          <div className="row">
            <h2 style={{ margin: 0 }}>
              <DiscTag d={entrar} /> · {bim}º bimestre (só leitura)
            </h2>
            <span className="spacer" />
            <button className="btn sm" onClick={() => setEntrar(null)}>
              Fechar
            </button>
          </div>
          {s.discs[entrar].modo ? (
            <ListaSemanas d={entrar} doc={s.discs[entrar]} bim={bim} sobrepor={[]} onAula={(sem, n) => setAula({ d: entrar, bim, sem, n })} />
          ) : (
            <p className="muted">{disc(entrar).nome} ainda não começou o calendário.</p>
          )}
        </section>
      )}
      {semana && !aula && <SemanaModal d={semana.d} bim={bim} sem={semana.sem} onFechar={() => setSemana(null)} onAbrir={(n) => setAula({ d: semana.d, bim, sem: semana.sem, n })} />}
      {aula && <AulaEditor {...aula} somenteLeitura={aula.d !== s.minhaDisc} onFechar={() => setAula(null)} />}
      {apresentar !== null && <Apresentacao titulo="Revista · 3º bimestre" slides={slides} inicio={apresentar} onFechar={() => setApresentar(null)} />}
    </>
  );
}

/** Slides do modo apresentação: capa, fases, uma página por semana e avaliação. */
function montarSlides(s: Store): Slide[] {
  const b3 = BIMESTRES.find((b) => b.n === 3)!;
  const semanas = SEMANAS[3];
  const DESCRICAO_FASE: Record<string, string> = {
    Problematização: 'Leitura de mundo: a conta de luz, o calor e a seca no DF.',
    Teoria: 'Cada disciplina trabalha o próprio conteúdo ligado ao tema.',
    'Escrita e revisão': 'Os núcleos escrevem, revisam e reescrevem os textos da revista.',
    Fechamento: 'Curadoria, diagramação e checagem final das fontes.',
    Mostra: 'Feira científica: as quatro editoras lançam as revistas.',
  };
  const slides: Slide[] = [
    {
      id: 'capa',
      rotulo: 'Capa',
      conteudo: (
        <div className="slide-capa">
          <p className="slide-chapeu">Projeto interdisciplinar · {PROJETO.serie}</p>
          <h2>{PROJETO.tema}</h2>
          <ul className="slide-fatos">
            <li>
              <b>4</b> turmas, <b>4</b> revistas
            </li>
            <li>
              <b>5</b> disciplinas
            </li>
            <li>
              3º bimestre: {fmt(b3.inicio)} a {fmt(b3.fim)}
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: 'fases',
      rotulo: 'As cinco fases',
      conteudo: (
        <div className="slide-fases">
          <h2>O bimestre em cinco fases</h2>
          <ol>
            {FASES.map((f) => (
              <li key={f.nome} className={f.cor} style={{ ['--n' as string]: f.semanas[1] - f.semanas[0] + 1 }}>
                <b>{f.nome}</b>
                <span className="slide-semanas">{f.semanas[0] === f.semanas[1] ? `Semana ${f.semanas[0]}` : `Semanas ${f.semanas[0]} a ${f.semanas[1]}`}</span>
                <span>{DESCRICAO_FASE[f.nome]}</span>
              </li>
            ))}
          </ol>
        </div>
      ),
    },
  ];
  for (const w of semanas) {
    const fase = FASES.find((f) => w.n >= f.semanas[0] && w.n <= f.semanas[1]);
    const linhas = DISCIPLINAS.map((x) => {
      const doc = s.discs[x.id];
      if (!doc.modo) return null;
      const cxs = caixinhasNaSemana(doc, 3, w.n);
      const aulas = Array.from({ length: doc.aulasSemana }, (_, i) => aulaAtual(x.id, doc, 3, w.n, i + 1));
      if (!cxs.length && aulas.every((a) => !a.titulo)) return null;
      return { x, cxs, aulas };
    }).filter(Boolean) as { x: (typeof DISCIPLINAS)[number]; cxs: ReturnType<typeof caixinhasNaSemana>; aulas: ReturnType<typeof aulaAtual>[] }[];
    if (!linhas.length) continue;
    slides.push({
      id: `semana-${w.n}`,
      rotulo: `Semana ${w.n}`,
      conteudo: (
        <div className="slide-semana">
          <p className="slide-chapeu">
            {fase ? fase.nome + ' · ' : ''}
            {fmt(w.inicio)} a {fmt(w.fim)}
          </p>
          <h2>Semana {w.n}</h2>
          <div className="slide-semana__grade">
            {linhas.map(({ x, cxs, aulas }) => (
              <section key={x.id} style={{ ['--c' as string]: `var(${x.cor})` }}>
                <DiscTag d={x.id} curto />
                <p className="slide-semana__cx">{cxs.map((c) => caixinha(c.id)!.titulo).join(' + ') || '—'}</p>
                <ol>
                  {aulas.map((a, i) => (
                    <li key={i}>{a.titulo || <em>não planejada</em>}</li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
          {w.datas.length > 0 && <p className="slide-nota">📅 {w.datas.join(' · ')}</p>}
        </div>
      ),
    });
  }
  slides.push({
    id: 'avaliacao',
    rotulo: 'Avaliação',
    conteudo: (
      <div className="slide-semana">
        <h2>Como cada disciplina avalia</h2>
        <div className="slide-semana__grade">
          {DISCIPLINAS.map((x) => {
            const itens = s.discs[x.id].avaliacao[3] ?? [];
            return (
              <section key={x.id} style={{ ['--c' as string]: `var(${x.cor})` }}>
                <DiscTag d={x.id} curto />
                {itens.length ? (
                  <ol>
                    {itens.map((it) => (
                      <li key={it.id}>
                        {it.nome || formaAvaliacao(it.forma)?.nome} <span className="num">({fmtN(it.pontos)} pt)</span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="slide-semana__cx">
                    <em>ainda sem avaliação</em>
                  </p>
                )}
              </section>
            );
          })}
        </div>
      </div>
    ),
  });
  return slides;
}

function ProgressoProjeto({ onGerar, dono }: { onGerar: (p: PedidoDoc) => void; dono: (d: DiscId) => string }) {
  const s = useStore();
  const [aberto, setAberto] = useState<DiscId | 'projeto' | null>(null);
  const linhas = DISCIPLINAS.map((x) => ({ id: x.id as DiscId | 'projeto', nome: x.nome, quem: dono(x.id), itens: itensDisciplina(x.id, s.discs[x.id]) }));
  linhas.push({ id: 'projeto', nome: 'Textos do projeto (votação)', quem: 'todos', itens: itensProjeto(s.projeto) });
  const total = Math.round(linhas.reduce((t, l) => t + percentual(l.itens), 0) / linhas.length);
  const pronto = linhas.every((l) => percentual(l.itens) === 100);
  const pedido: PedidoDoc = { tipo: 'projeto', disc: s.minhaDisc!, modo: 'bimestres', bims: [3], meses: [], bim: 3, de: 1, ate: SEMANAS[3].length };
  return (
    <section className="card">
      <div className="row">
        <h2 style={{ margin: 0 }}>Documento do projeto</h2>
        <span className="spacer" />
        <span className="num">{total}% pronto</span>
      </div>
      <p className="small muted" style={{ maxWidth: '70ch' }}>
        Reúne as cinco disciplinas, a linha do tempo e o roteiro de apresentação. Libera quando todas as barras chegarem a 100%. Toque numa linha para ver o que falta.
      </p>
      <div className="progresso-lista">
        {linhas.map((l) => {
          const pct = percentual(l.itens);
          return (
            <div key={l.id} className="progresso-linha">
              <button className="progresso-cab" onClick={() => setAberto(aberto === l.id ? null : l.id)} aria-expanded={aberto === l.id}>
                <span className="progresso-nome">{l.id === 'projeto' ? <strong>{l.nome}</strong> : <DiscTag d={l.id} />}</span>
                <span className="small muted">{l.quem}</span>
                <span className="barra progresso-barra" aria-hidden>
                  <i style={{ width: pct + '%' }} />
                </span>
                <span className="num small">{pct}%</span>
              </button>
              {aberto === l.id && (
                <ul className="checklist">
                  {l.itens.map((x) => (
                    <li key={x.texto} className={x.feito >= 1 ? 'ok' : 'falta'}>
                      <span aria-hidden className="check-ico">
                        {x.feito >= 1 ? '✓' : '○'}
                      </span>
                      <span>{x.texto}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
      <div className="row" style={{ marginTop: '0.9rem' }}>
        <button className="btn primary" disabled={!pronto} onClick={() => onGerar(pedido)}>
          {pronto ? 'Baixar documento do projeto' : 'Libera quando todos chegarem a 100%'}
        </button>
        {!pronto && (
          <button className="btn sm ghost" onClick={() => onGerar(pedido)} title="Abre o documento com as partes que faltam marcadas">
            Ver prévia com pendências
          </button>
        )}
      </div>
    </section>
  );
}

function SemanaModal({ d, bim, sem, onFechar, onAbrir }: { d: DiscId; bim: number; sem: number; onFechar: () => void; onAbrir: (n: number) => void }) {
  const s = useStore();
  const doc = s.discs[d];
  const w = SEMANAS[bim][sem - 1];
  const cxs = caixinhasNaSemana(doc, bim, sem);
  return (
    <Modal titulo={`Semana ${sem}`} onFechar={onFechar}>
      <div className="modal-cab">
        <DiscTag d={d} />
        <p className="small muted" style={{ margin: 0 }}>
          {bim}º bimestre · Semana {sem} ({fmt(w.inicio)} a {fmt(w.fim)})
        </p>
      </div>
      <h2 style={{ marginTop: '0.6rem' }}>{cxs.map((c) => caixinha(c.id)!.titulo).join(' + ') || 'Sem conteúdo nesta semana'}</h2>
      <div className="stack">
        {Array.from({ length: doc.aulasSemana }, (_, i) => i + 1).map((n) => {
          const a = aulaAtual(d, doc, bim, sem, n);
          const met = metodologia(a.metodologia);
          return (
            <div key={n} className={'momento' + (a.origem === 'ia' ? ' ia' : '')}>
              <div className="row">
                <strong>
                  Aula {n}: {a.titulo || <span className="muted">não planejada</span>}
                </strong>
                <span className="spacer" />
                <button className="btn sm" onClick={() => onAbrir(n)}>
                  {d === s.minhaDisc ? 'Abrir e editar' : 'Ver aula completa'}
                </button>
              </div>
              {met && (
                <span className="small muted">
                  {met.nome} · {a.duracao} min
                </span>
              )}
              {a.momentos.length > 0 && (
                <ol className="small" style={{ margin: 0, paddingLeft: '1.2rem' }}>
                  {a.momentos.map((m, i) => (
                    <li key={i}>
                      <strong>{m.titulo}</strong> ({m.min} min{m.espaco ? `, ${m.espaco}` : ''}): {m.desc}
                    </li>
                  ))}
                </ol>
              )}
            </div>
          );
        })}
      </div>
    </Modal>
  );
}
