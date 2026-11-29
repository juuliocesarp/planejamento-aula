import { useState } from 'react';
import { ALUNOS_POR_TURMA, PROJETO, TURMAS, disc } from '../data/base';
import { BIMESTRES, fmt } from '../data/calendario';
import { placementsDoModo, useStore } from '../store/store';
import type { Modo } from '../store/tipos';
import type { Tela } from '../App';
import { DiscTag } from '../design-system';

const MODOS: { id: Modo; nome: string; resumo: string; acontece: string[]; voce: string; paraQuem: string }[] = [
  {
    id: 'projeto',
    nome: 'Recomendação para o projeto',
    resumo: 'Calendário montado para a revista, com as aulas do 3º bimestre prontas para revisar.',
    acontece: [
      '3º bimestre (27/07 a 05/10) em 5 fases: problematização, teoria, escrita e revisão, fechamento e Mostra de Editoras.',
      'Cada aula vem com tema, metodologia, momentos, tempo, espaço e recursos, sugeridos pela IA com fonte.',
      'O que não cabe no 3º bimestre vai para o 4º.',
    ],
    voce: 'ler as aulas, ajustar o que quiser e seguir para a avaliação.',
    paraQuem: 'Recomendado: é o caminho mais rápido.',
  },
  {
    id: 'referencia',
    nome: 'Plano de referência',
    resumo: 'Conteúdos distribuídos no ano na ordem de currículos de referência (organizadores de Pernambuco, Sergipe e IFPB, alinhados à BNCC).',
    acontece: [
      'Cada caixinha de conteúdo fica na semana sugerida por esses currículos, com as datas da SEEDF 2026.',
      'Sem o projeto: o 3º bimestre segue a ordem dos currículos (ex.: Óptica em Física).',
      'Aulas vazias.',
    ],
    voce: 'escolher a metodologia e preencher cada aula.',
    paraQuem: 'Para planejar o ano todo sem o projeto.',
  },
  {
    id: 'vazio',
    nome: 'Começar do zero',
    resumo: 'Calendário em branco; todos os conteúdos ficam na estante.',
    acontece: ['Nenhum conteúdo no calendário.', 'Aulas vazias.'],
    voce: 'arrastar cada conteúdo da estante para uma semana e planejar as aulas.',
    paraQuem: 'Para montar tudo à mão.',
  },
];

export function Recorte({ ir }: { ir: (t: Tela) => void }) {
  const s = useStore();
  const d = s.minhaDisc!;
  const doc = s.discs[d];
  const [confirmar, setConfirmar] = useState<Modo | null>(null);

  const aplicar = (m: Modo) => {
    s.atualizarDisc(d, (x) => ({ ...x, modo: m, placements: placementsDoModo(d, m), aulas: {} }));
    setConfirmar(null);
  };

  return (
    <>
      <div className="page-head">
        <h1>Recorte do plano</h1>
        <p>Escolha como o calendário começa e quais bimestres entram. Dá para mudar tudo depois.</p>
      </div>

      <section className="card">
        <h2>Dados de identificação</h2>
        <div className="grid2">
          <dl style={{ margin: 0 }}>
            <dt className="muted small">Projeto</dt>
            <dd style={{ margin: '0 0 0.5rem' }}>{PROJETO.nome}</dd>
            <dt className="muted small">Tema gerador</dt>
            <dd style={{ margin: '0 0 0.5rem' }}>{PROJETO.tema}</dd>
          </dl>
          <dl style={{ margin: 0 }}>
            <dt className="muted small">Série e turmas</dt>
            <dd style={{ margin: '0 0 0.5rem' }}>
              {PROJETO.serie} · {TURMAS.join(', ')} · {ALUNOS_POR_TURMA} estudantes por turma ({ALUNOS_POR_TURMA * TURMAS.length} no total)
            </dd>
            <dt className="muted small">Sua disciplina</dt>
            <dd style={{ margin: 0 }}>
              <DiscTag d={d} /> <span className="small muted">· {disc(d).area}</span>
            </dd>
          </dl>
        </div>
      </section>

      <section className="card">
        <h2>Ponto de partida do calendário</h2>
        <p className="small muted">No calendário você distribui os conteúdos pelas semanas e planeja cada aula.</p>
        {doc.modo && (
          <p className="small muted">
            Atual: <strong>{MODOS.find((m) => m.id === doc.modo)!.nome}</strong>. Trocar reorganiza o calendário e apaga as aulas editadas.
          </p>
        )}
        <div className="grid3">
          {MODOS.map((m) => (
            <button
              key={m.id}
              className="perfil-card"
              aria-pressed={doc.modo === m.id}
              onClick={() => (doc.modo && doc.modo !== m.id ? setConfirmar(m.id) : aplicar(m.id))}
            >
              <span className="row" style={{ width: '100%' }}>
                <strong style={{ fontSize: '1.05rem' }}>{m.nome}</strong>
                {doc.modo === m.id && <span className="chip">Escolhido</span>}
              </span>
              <span>{m.resumo}</span>
              <span className="small" style={{ fontWeight: 600 }}>Ao escolher</span>
              <ul className="small" style={{ margin: 0, paddingLeft: '1.1rem' }}>
                {m.acontece.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <span className="small">
                <strong>Depois:</strong> {m.voce}
              </span>
              <span className={m.id === 'projeto' ? 'ia-badge' : 'small muted'}>{m.paraQuem}</span>
            </button>
          ))}
        </div>
        {confirmar && (
          <div className="alerta row" style={{ marginTop: '0.8rem' }} role="alert">
            <span>Trocar para "{MODOS.find((m) => m.id === confirmar)!.nome}" reorganiza o calendário e apaga as aulas editadas.</span>
            <button className="btn sm perigo" onClick={() => aplicar(confirmar)}>
              Trocar e apagar aulas
            </button>
            <button className="btn sm" onClick={() => setConfirmar(null)}>
              Manter como está
            </button>
          </div>
        )}
      </section>

      <section className="card">
        <h2>Bimestres do plano</h2>
        <div className="aviso-ia" style={{ borderStyle: 'solid', borderColor: 'var(--line)', background: 'var(--paper)' }}>
          <span aria-hidden style={{ fontSize: '1.2rem' }}>📌</span>
          <div className="small">
            <strong style={{ color: 'var(--ink)' }}>O 3º bimestre é o do projeto e fica sempre marcado</strong>: é o que melhor integra as disciplinas. Os outros são opcionais; para este trabalho,
            foque no 3º.
          </div>
        </div>
        <div className="row">
          {BIMESTRES.map((b) => {
            const fixo = b.n === 3;
            const on = fixo || doc.recorte.includes(b.n);
            return (
              <label key={b.n} className={'bim-tab' + (fixo ? ' fixo' : '')} title={fixo ? 'O 3º bimestre é o do projeto e fica sempre no plano' : `Incluir o ${b.n}º bimestre no plano`} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <input
                  type="checkbox"
                  checked={on}
                  disabled={fixo}
                  onChange={() =>
                    s.atualizarDisc(d, (x) => ({
                      ...x,
                      recorte: on ? x.recorte.filter((n) => n !== b.n) : [...new Set([...x.recorte, b.n, 3])].sort(),
                    }))
                  }
                />
                <span>
                  {b.n}º bimestre {fixo && '· projeto'}
                  <small>
                    {fmt(b.inicio)} a {fmt(b.fim)}
                  </small>
                </span>
              </label>
            );
          })}
        </div>
        <label className="field" style={{ maxWidth: '18rem', marginTop: '1rem' }}>
          <span>Aulas por semana de {disc(d).curto}</span>
          <input
            className="input"
            type="number"
            min={1}
            max={6}
            value={doc.aulasSemana}
            onChange={(e) => s.atualizarDisc(d, (x) => ({ ...x, aulasSemana: Math.max(1, Math.min(6, Number(e.target.value) || 1)) }))}
          />
        </label>
        <p className="small muted" style={{ marginTop: '0.4rem' }}>
          Padrão do grupo: 2 aulas de 50 min. Ajuste se a escola usar outro.
        </p>
      </section>

      <p style={{ marginTop: '1.2rem' }}>
        <button className="btn primary" onClick={() => ir('objetivos')} disabled={!doc.modo}>
          Continuar para objetivos
        </button>
        {!doc.modo && <span className="small muted"> Escolha um ponto de partida para continuar.</span>}
      </p>
    </>
  );
}
