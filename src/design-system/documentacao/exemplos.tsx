/**
 * Exemplos vivos da documentação.
 *
 * Cada exemplo usa os componentes reais do sistema. No Markdown, um exemplo
 * entra com o comentário <!-- exemplo: id -->. O id precisa existir aqui;
 * os testes conferem isso em todas as páginas.
 */
import { useContext, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { DndContext, DragOverlay, MouseSensor, TouchSensor, KeyboardSensor, pointerWithin, useDraggable, useDroppable, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { Botao, type VarianteBotao } from '../atomos/Botao';
import { Avatar, DiscTag, Ima } from '../atomos/Identidade';
import { AvisoIA, Barra, Fontes, SeloOrigem, VerSugestao } from '../moleculas/Informacao';
import { Escolha } from '../moleculas/Escolha';
import { Quadro, type TamanhoQuadro } from '../organismos/Quadro';
import { Apresentacao, LeitorRevista } from '../organismos/sobDemanda';
import { PERFIS } from '../../data/base';
import { METODOLOGIAS, FORMAS_AVALIACAO } from '../../data/metodologias';
import { AJUDA_METODOLOGIA, AJUDA_AVALIACAO } from '../../data/ajudas';
import type { DiscId } from '../../data/tipos';
import { DSContexto } from './contexto';
import { limparSelecao } from '../comportamentos/selecao';

const DISCS: DiscId[] = ['fis', 'geo', 'his', 'red', 'gl'];

/** Lê o valor atual de um token CSS e relê quando o tema muda. */
function useToken(nome: string, ref: RefObject<HTMLElement | null>) {
  const { tema, modo, destaque } = useContext(DSContexto);
  const [valor, setValor] = useState('');
  useEffect(() => {
    // Espera o atributo de tema ser aplicado no <html> antes de ler.
    const id = requestAnimationFrame(() => ref.current && setValor(getComputedStyle(ref.current).getPropertyValue(nome).trim()));
    return () => cancelAnimationFrame(id);
  }, [nome, ref, tema, modo, destaque]);
  return valor;
}

function Amostra({ nome, uso }: { nome: string; uso: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const valor = useToken(nome, ref);
  return (
    <div className="ds-amostra" ref={ref}>
      <span className="ds-amostra__cor" style={{ background: `var(${nome})` }} />
      <code>{nome}</code>
      <span className="small muted">{uso}</span>
      <span className="ds-amostra__valor">{valor}</span>
    </div>
  );
}

function TokenLinha({ nome, children }: { nome: string; children: (v: string) => ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const valor = useToken(nome, ref);
  return (
    <div className="ds-token-linha" ref={ref}>
      <code>{nome}</code>
      {children(valor)}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Fundamentos

function Paleta() {
  const itens: [string, string][] = [
    ['--room', 'parede da sala, fundo da página'],
    ['--paper', 'fundo de áreas internas'],
    ['--surface', 'papel, cartões'],
    ['--surface-2', 'papel sombreado, realces'],
    ['--ink', 'texto principal'],
    ['--ink-2', 'texto de apoio'],
    ['--line', 'bordas e divisões'],
    ['--focus', 'foco, seleção, links'],
    ['--ia', 'tudo o que veio da IA'],
    ['--ok', 'concluído'],
    ['--warn', 'atenção (texto)'],
    ['--hot', 'perigo, excesso'],
  ];
  return (
    <div className="ds-grade-amostras">
      {itens.map(([n, u]) => (
        <Amostra key={n} nome={n} uso={u} />
      ))}
    </div>
  );
}

function Disciplinas() {
  return (
    <div className="ds-grade-amostras">
      {DISCS.map((d) => (
        <div key={d} className="ds-amostra">
          <span className="ds-amostra__cor" style={{ background: `var(--c-${d})` }} />
          <code>--c-{d}</code>
          <DiscTag d={d} />
        </div>
      ))}
    </div>
  );
}

function GizCaneta() {
  const { tema } = useContext(DSContexto);
  if (tema !== 'escolar') return <p className="small muted">Canetões e gizes existem só no tema Escolar. Troque o tema em “Aparência” para ver.</p>;
  return (
    <div className="stack">
      <div className="ds-grade-amostras">
        {['--caneta-azul', '--caneta-preta', '--caneta-vermelha', '--caneta-verde', '--caneta-roxa', '--marca-texto'].map((n) => (
          <Amostra key={n} nome={n} uso="canetão" />
        ))}
      </div>
      <div className="ds-lousa-mini superficie-lousa">
        <div className="ds-grade-amostras">
          {['--giz-branco', '--giz-amarelo', '--giz-rosa', '--giz-azul', '--giz-lilas'].map((n) => (
            <Amostra key={n} nome={n} uso="giz" />
          ))}
        </div>
      </div>
    </div>
  );
}

function Tipos() {
  return (
    <div className="stack ds-tipos">
      <TokenLinha nome="--display">{(v) => <span style={{ fontFamily: 'var(--display)', fontSize: '2rem', lineHeight: 1.1 }}>Energia, trabalho e território <small className="muted ds-mono">{v.split(',')[0]}</small></span>}</TokenLinha>
      <TokenLinha nome="--body">{(v) => <span style={{ fontFamily: 'var(--body)' }}>A máquina de Watt transformou o calor em trabalho e mudou a cidade. <small className="muted ds-mono">{v.split(',')[0]}</small></span>}</TokenLinha>
      <TokenLinha nome="--font-hand">{(v) => <span style={{ fontFamily: 'var(--font-hand)', fontSize: '1.3rem' }}>Anotação à mão no quadro <small className="muted ds-mono">{v.split(',')[0]}</small></span>}</TokenLinha>
      <TokenLinha nome="--mono">{(v) => <span style={{ fontFamily: 'var(--mono)' }}>10 / 10 · 27/07 a 31/07 <small className="muted">{v.split(',')[0]}</small></span>}</TokenLinha>
      {/* Amostra visual dos títulos: escondida de leitores de tela para não criar um segundo h1 na página */}
      <div className="ds-escala" aria-hidden>
        <h1 style={{ margin: 0 }}>Título de página</h1>
        <h2 style={{ margin: 0 }}>Título de seção</h2>
        <h3 style={{ margin: 0 }}>Título de bloco</h3>
        <p style={{ margin: 0 }}>Texto corrido, no tamanho base.</p>
        <p className="small muted" style={{ margin: 0 }}>
          Texto de apoio (.small .muted)
        </p>
      </div>
    </div>
  );
}

function Espacos() {
  return (
    <div className="stack" style={{ gap: '0.4rem' }}>
      {[1, 2, 3, 4, 5, 6, 7].map((n) => (
        <TokenLinha key={n} nome={`--esp-${n}`}>
          {(v) => (
            <>
              <span className="ds-barra-espaco" style={{ width: `var(--esp-${n})` }} />
              <span className="small muted ds-mono">{v}</span>
            </>
          )}
        </TokenLinha>
      ))}
    </div>
  );
}

function Formas() {
  return (
    <div className="ds-grade-formas">
      {[
        ['--raio-mao', 'botões de canetão'],
        ['--raio-mao-2', 'botão ao passar o mouse'],
        ['--raio-caixa', 'semanas, momentos'],
        ['--r-lg', 'cartões e painéis'],
        ['--r-sm', 'campos e selos'],
      ].map(([n, u]) => (
        <div key={n} className="ds-forma" style={{ borderRadius: `var(${n})` }}>
          <code>{n}</code>
          <span className="small muted">{u}</span>
        </div>
      ))}
    </div>
  );
}

function Sombras() {
  const [pegando, setPegando] = useState(false);
  return (
    <div className="ds-grade-formas">
      {['--sombra-1', '--sombra-2', '--sombra-levantado'].map((n) => (
        <div key={n} className="ds-forma ds-forma--papel" style={{ boxShadow: `var(${n})` }}>
          <code>{n}</code>
        </div>
      ))}
      <button
        type="button"
        className={'ds-forma ds-forma--papel ds-pegavel' + (pegando ? ' pegando' : '')}
        onPointerDown={() => setPegando(true)}
        onPointerUp={() => setPegando(false)}
        onPointerLeave={() => setPegando(false)}
        onKeyDown={(e) => e.key === ' ' && setPegando(true)}
        onKeyUp={() => setPegando(false)}
      >
        <strong>Segure aqui</strong>
        <span className="small muted">o cartão levanta do quadro</span>
      </button>
    </div>
  );
}

function Movimento() {
  const [rodada, setRodada] = useState(0);
  const curvas: [string, string, string][] = [
    ['--ease-saida', '--dur-media', 'algo aparece ou responde'],
    ['--ease-mola', '--dur-media', 'algo é solto ou encaixa'],
    ['--ease-entrada', '--dur-rapida', 'algo sai de cena'],
  ];
  return (
    <div className="stack">
      <div>
        <Botao tamanho="p" onClick={() => setRodada((r) => r + 1)}>
          ▶ Reproduzir
        </Botao>
      </div>
      {curvas.map(([ease, dur, uso]) => (
        <div key={ease} className="ds-trilho">
          <span className="ds-pista">
            <span key={rodada} className={'ds-bola' + (rodada ? ' anda' : '')} style={{ animationTimingFunction: `var(${ease})`, animationDuration: `calc(var(${dur}) * 3)` }} />
          </span>
          <code>{ease}</code>
          <span className="small muted">{uso}</span>
        </div>
      ))}
      <p className="small muted" style={{ margin: 0 }}>
        As durações estão três vezes mais lentas aqui, para dar para ver. Com “reduzir movimento” ligado no aparelho, nada se move.
      </p>
    </div>
  );
}

function Texturas() {
  return (
    <div className="ds-grade-formas">
      {[
        ['--tx-grao', 'papel e parede', '#e9ece8'],
        ['--tx-po-giz', 'pó de giz', 'var(--lousa, #24372f)'],
        ['--tx-madeira', 'moldura', 'transparent'],
        ['--tx-cortica', 'estante', 'transparent'],
        ['--tx-bandeja-caneta', 'bandeja do quadro branco', '#dfe3e6'],
        ['--tx-bandeja-giz', 'bandeja do quadro negro', '#5a3c22'],
      ].map(([n, u, fundo]) => (
        <div key={n} className="ds-forma ds-textura" style={{ background: `var(${n}) center / auto ${n.includes('bandeja') ? '70%' : 'auto'} no-repeat, ${fundo}`, backgroundRepeat: n.includes('bandeja') ? 'no-repeat' : 'repeat' }}>
          <code>{n}</code>
          <span className="small">{u}</span>
        </div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Átomos

function Botoes() {
  const variantes: [VarianteBotao, string][] = [
    ['primario', 'Salvar aula'],
    ['padrao', 'Ver detalhes'],
    ['discreto', 'Cancelar'],
    ['ia', '✦ Sugerir aulas'],
    ['ia-forte', '✦ IA: sugerir tudo'],
    ['perigo', 'Limpar…'],
    ['perigo-forte', 'Apagar tudo'],
  ];
  return (
    <div className="stack">
      <div className="row">
        {variantes.map(([v, t]) => (
          <Botao key={v} variante={v}>
            {t}
          </Botao>
        ))}
      </div>
      <div className="row">
        {variantes.slice(0, 4).map(([v, t]) => (
          <Botao key={v} variante={v} tamanho="p">
            {t}
          </Botao>
        ))}
        <Botao disabled>Indisponível</Botao>
      </div>
    </div>
  );
}

function Campos() {
  const [t, setT] = useState('A máquina de Watt e o rendimento');
  return (
    <div className="grid2">
      <label className="field">
        <span>Tema da aula</span>
        <input className="input" value={t} onChange={(e) => setT(e.target.value)} />
      </label>
      <label className="field">
        <span>Espaço</span>
        <select className="select" defaultValue="Laboratório">
          {['Sala de aula', 'Laboratório', 'Biblioteca', 'Pátio'].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <label className="field" style={{ gridColumn: '1 / -1' }}>
        <span>Descrição</span>
        <small className="muted">Dica curta logo abaixo do rótulo, quando ajudar a preencher.</small>
        <textarea className="textarea" defaultValue={'Grupos medem a temperatura da água antes e depois de 5 minutos no fogareiro.\nCada grupo anota no caderno.'} />
      </label>
      <label className="field">
        <span>Indisponível</span>
        <input className="input" disabled value="Somente leitura" readOnly />
      </label>
    </div>
  );
}

function Marcacao() {
  const [dur, setDur] = useState(50);
  const [marcado, setMarcado] = useState(true);
  return (
    <div className="stack">
      <div className="row">
        <label className="row small">
          <input type="checkbox" checked={marcado} onChange={(e) => setMarcado(e.target.checked)} /> Não precisa de conteúdo atrelado
        </label>
        <label className="row small">
          <input type="radio" name="ds-r" defaultChecked /> Bimestres
        </label>
        <label className="row small">
          <input type="radio" name="ds-r" /> Meses
        </label>
      </div>
      <div className="seg" role="group" aria-label="Duração">
        {[50, 100].map((v) => (
          <button key={v} type="button" aria-pressed={dur === v} onClick={() => setDur(v)}>
            {v === 50 ? 'Aula simples · 50 min' : 'Aula dupla · 100 min'}
          </button>
        ))}
      </div>
      <div className="row">
        <label className="chip">
          <input type="checkbox" defaultChecked /> Fontes de energia
        </label>
        <label className="chip">
          <input type="checkbox" /> Matriz elétrica
        </label>
      </div>
    </div>
  );
}

function Selos() {
  return (
    <div className="stack">
      <div className="row">
        <SeloOrigem origem="ia" />
        <SeloOrigem origem="editado" />
        <span className="chip">Escolhido</span>
        <span className="selo-bim">Projeto</span>
        <span className="selo-revista">Usado na revista</span>
        <span className="chip aviso-chip">⚠ Feriado</span>
      </div>
    </div>
  );
}

function Identidade() {
  return (
    <div className="stack">
      <div className="row">
        {DISCS.map((d) => (
          <DiscTag key={d} d={d} />
        ))}
      </div>
      <div className="row">
        {PERFIS.slice(0, 3).map((p, i) => (
          <Avatar key={p.id} perfil={p} cor={`var(--c-${DISCS[i]})`} grande={i === 0} />
        ))}
        <div className="ds-cartao-ima">
          <Ima cor="var(--c-geo)" />
          <strong>Cartão preso com ímã</strong>
          <span className="small muted">o ímã só aparece no tema Escolar</span>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Moléculas

function ExEscolha() {
  const [met, setMet] = useState('');
  const [av, setAv] = useState('duasfases');
  return (
    <div className="grid2">
      <div className="field">
        <span>Metodologia</span>
        <Escolha rotulo="Metodologia" revista="metodologias" placeholder="Escolha uma metodologia" valor={met} opcoes={METODOLOGIAS.map((m) => ({ id: m.id, nome: m.nome, detalhe: m.matriz }))} ajudas={AJUDA_METODOLOGIA} onEscolher={setMet} />
      </div>
      <div className="field">
        <span>Forma de avaliação</span>
        <Escolha rotulo="Forma de avaliação" revista="avaliacao" valor={av} opcoes={FORMAS_AVALIACAO.map((x) => ({ id: x.id, nome: x.nome }))} ajudas={AJUDA_AVALIACAO} onEscolher={setAv} />
      </div>
    </div>
  );
}

function Abas() {
  const [aba, setAba] = useState('minha');
  const [bim, setBim] = useState(3);
  return (
    <div className="stack">
      <div className="tabs" role="tablist">
        {[
          ['minha', 'Minha proposta'],
          ['outras', 'Propostas dos colegas (3)'],
          ['resultado', 'Resultado'],
        ].map(([id, nome]) => (
          <button key={id} type="button" role="tab" className="tab" aria-selected={aba === id} onClick={() => setAba(id)}>
            {nome}
          </button>
        ))}
      </div>
      <div className="bim-tabs">
        {[1, 2, 3, 4].map((n) => (
          <button key={n} type="button" className={'bim-tab' + (n === 3 ? ' bim-projeto' : ' bim-fora')} aria-pressed={bim === n} onClick={() => setBim(n)}>
            <span className="row" style={{ gap: '0.4rem' }}>
              {n}º bimestre {n === 3 && <span className="selo-bim">Projeto</span>}
            </span>
            <small>10 semanas</small>
          </button>
        ))}
      </div>
    </div>
  );
}

function Progresso() {
  return (
    <div className="stack">
      <Barra valor={6.5} max={10} rotulo="Pontos distribuídos" />
      <Barra valor={10} max={10} rotulo="Pontos distribuídos" />
      <Barra valor={110} max={100} rotulo="Tempo dos momentos" />
    </div>
  );
}

function Checklist() {
  return (
    <ul className="checklist">
      {[
        ['Calendário escolhido', true],
        ['Objetivos da disciplina', true],
        ['Avaliação somando 10 pontos', false],
      ].map(([t, ok]) => (
        <li key={String(t)} className={ok ? 'ok' : 'falta'}>
          <span aria-hidden className="check-ico">
            {ok ? '✓' : '○'}
          </span>
          <span>{t}</span>
          {!ok && (
            <a className="small resolver" href="#ds/progresso" onClick={(e) => e.preventDefault()}>
              Resolver
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

function IA() {
  const [texto, setTexto] = useState('');
  return (
    <div className="stack">
      <AvisoIA />
      <Fontes ids={['bncc', 'investigacao']} />
      <VerSugestao texto="Compreender como a conversão de energia térmica em trabalho transformou o território e a vida urbana." fontes={['bncc']} onUsar={setTexto} />
      {texto && <p className="nota-ok small">Texto usado: “{texto}”</p>}
    </div>
  );
}

function Avisos() {
  return (
    <div className="stack">
      <p className="alerta" style={{ margin: 0 }}>
        Trocar a metodologia substitui os momentos atuais.
      </p>
      <p className="nota-ok small" style={{ margin: 0 }}>
        ℹ Pendências não impedem exportar nem continuar trabalhando.
      </p>
      <div className="lembrete">
        <span>
          <strong>Lembrete:</strong> Fontes de energia ainda não está em nenhuma aula.
        </span>
        <button type="button" className="btn sm ghost" aria-label="Fechar lembrete">
          ✕
        </button>
      </div>
    </div>
  );
}

function Toast() {
  const [msg, setMsg] = useState('');
  useEffect(() => {
    if (!msg) return;
    const id = window.setTimeout(() => setMsg(''), 3500);
    return () => window.clearTimeout(id);
  }, [msg]);
  return (
    <div>
      <Botao onClick={() => setMsg('Conteúdo devolvido para a estante.')}>Devolver para a estante</Botao>
      {msg && (
        <div className="toast" role="status">
          {msg}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Organismos

const TEXTO_LONGO = Array.from({ length: 8 }, (_, i) => `Momento ${i + 1}: os grupos registram no caderno o que observaram e comparam com a previsão feita no início da aula.`);

function ExQuadro() {
  const [aberto, setAberto] = useState<TamanhoQuadro | null>(null);
  return (
    <div className="row">
      {(['p', 'm', 'g'] as TamanhoQuadro[]).map((t) => (
        <Botao key={t} onClick={() => setAberto(t)}>
          Abrir quadro {{ p: 'pequeno', m: 'médio', g: 'grande' }[t]}
        </Botao>
      ))}
      {aberto && (
        <Quadro titulo="Exemplo de quadro" tamanho={aberto} onFechar={() => setAberto(null)} classe="stack">
          <h2 style={{ margin: 0 }}>Aula 1 · Semana 3</h2>
          <p>Este é um quadro {{ p: 'pequeno, para confirmações curtas', m: 'médio, para detalhes', g: 'grande, para edição' }[aberto]}. Role por dentro: a moldura fica parada.</p>
          {aberto !== 'p' && TEXTO_LONGO.map((t) => <p key={t}>{t}</p>)}
          <div className="row">
            <Botao variante="primario" onClick={() => setAberto(null)}>
              Concluir
            </Botao>
          </div>
        </Quadro>
      )}
    </div>
  );
}

function ExRevista() {
  const [ed, setEd] = useState<'metodologias' | 'avaliacao' | null>(null);
  return (
    <div className="row">
      <Botao onClick={() => setEd('metodologias')}>📖 Revista das metodologias</Botao>
      <Botao onClick={() => setEd('avaliacao')}>📖 Revista da avaliação</Botao>
      {ed && <LeitorRevista edicao={ed} onFechar={() => setEd(null)} />}
    </div>
  );
}

function ExApresentacao() {
  const [aberta, setAberta] = useState(false);
  return (
    <div>
      <Botao variante="primario" onClick={() => setAberta(true)}>
        ▶ Apresentar no quadro
      </Botao>
      {aberta && (
        <Apresentacao
          titulo="Exemplo"
          onFechar={() => setAberta(false)}
          slides={[
            {
              id: 'capa',
              rotulo: 'Capa',
              conteudo: (
                <div className="slide-capa">
                  <p className="slide-chapeu">Exemplo</p>
                  <h1>Energia, trabalho e território</h1>
                  <p>Use as setas, deslize ou toque nos pontos.</p>
                </div>
              ),
            },
            {
              id: 'fatos',
              rotulo: 'Números',
              conteudo: (
                <div>
                  <p className="slide-chapeu">Em números</p>
                  <h2>O projeto</h2>
                  <ul className="slide-fatos">
                    <li>
                      <strong>5</strong> disciplinas
                    </li>
                    <li>
                      <strong>4</strong> turmas
                    </li>
                    <li>
                      <strong>10</strong> semanas
                    </li>
                  </ul>
                </div>
              ),
            },
            {
              id: 'fim',
              rotulo: 'Fim',
              conteudo: (
                <div className="slide-capa">
                  <h2>Esc, ✕ ou voltar do celular fecham</h2>
                </div>
              ),
            },
          ]}
        />
      )}
    </div>
  );
}

function Navegacao() {
  const [atual, setAtual] = useState(2);
  const etapas = ['Recorte', 'Objetivos', 'Conteúdos e aulas', 'Avaliação', 'Justificativa', 'Documento'];
  return (
    <nav className="ds-etapas-demo vidro" aria-label="Exemplo de navegação por etapas">
      {etapas.map((e, i) => (
        <button key={e} type="button" className="etapa" aria-current={atual === i ? 'step' : undefined} onClick={() => setAtual(i)}>
          <span className="n">{i + 1}</span> {e}
        </button>
      ))}
    </nav>
  );
}

// ---------------------------------------------------------------------------
// Padrões

function Ficha({ id, texto }: { id: string; texto: string }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({ id });
  return (
    <div ref={setNodeRef} className={'cx clicavel' + (isDragging ? ' arrastando' : '')} style={{ ['--c' as string]: 'var(--c-geo)' }} {...listeners} {...attributes} aria-label={`${texto}. Arraste para uma semana.`}>
      <strong>{texto}</strong>
      <span className="meta">arraste para uma semana</span>
    </div>
  );
}

function Alvo({ id, nome, itens }: { id: string; nome: string; itens: string[] }) {
  const { setNodeRef, isOver } = useDroppable({ id });
  return (
    <div ref={setNodeRef} className={'semana ds-alvo' + (isOver ? ' alvo' : '')}>
      <strong className="semana-n">{nome}</strong>
      {itens.length ? itens.map((t) => <Ficha key={t} id={t} texto={t} />) : <span className="soltar-aqui">Solte um conteúdo aqui</span>}
    </div>
  );
}

function Arrastar() {
  const [onde, setOnde] = useState<Record<string, string>>({ 'Matriz energética': 'estante', 'Seca e reservatórios': 'estante' });
  const [ativo, setAtivo] = useState<string | null>(null);
  const sensores = useSensors(useSensor(MouseSensor, { activationConstraint: { distance: 6 } }), useSensor(TouchSensor, { activationConstraint: { delay: 250, tolerance: 8 } }), useSensor(KeyboardSensor));
  const fim = (e: DragEndEvent) => {
    setAtivo(null);
    if (e.over) setOnde((o) => ({ ...o, [String(e.active.id)]: String(e.over!.id) }));
  };
  const em = (lugar: string) => Object.keys(onde).filter((k) => onde[k] === lugar);
  return (
    <DndContext sensors={sensores} collisionDetection={pointerWithin} onDragStart={(e) => (limparSelecao(), setAtivo(String(e.active.id)))} onDragEnd={fim} onDragCancel={() => setAtivo(null)}>
      <div className="ds-arrastar">
        <Alvo id="estante" nome="Estante" itens={em('estante')} />
        <Alvo id="s1" nome="Semana 1" itens={em('s1')} />
        <Alvo id="s2" nome="Semana 2" itens={em('s2')} />
      </div>
      <DragOverlay dropAnimation={null}>
        {ativo && (
          <div className="cx arraste-sombra" style={{ ['--c' as string]: 'var(--c-geo)' }}>
            <strong>{ativo}</strong>
            <span className="meta">Solte numa semana</span>
          </div>
        )}
      </DragOverlay>
    </DndContext>
  );
}

function Camadas() {
  const [um, setUm] = useState(false);
  const [dois, setDois] = useState(false);
  return (
    <div>
      <Botao onClick={() => setUm(true)}>Abrir a primeira camada</Botao>
      {um && (
        <Quadro titulo="Primeira camada" tamanho="m" onFechar={() => setUm(false)} classe="stack">
          <h2 style={{ margin: 0 }}>Primeira camada</h2>
          <p>Abra a segunda e aperte Esc (ou o voltar do celular): só a de cima fecha.</p>
          <div>
            <Botao variante="primario" onClick={() => setDois(true)}>
              Abrir a segunda camada
            </Botao>
          </div>
          {dois && (
            <Quadro titulo="Segunda camada" tamanho="p" onFechar={() => setDois(false)} classe="stack">
              <h2 style={{ margin: 0 }}>Segunda camada</h2>
              <p>Esta fecha primeiro. A de baixo continua onde estava.</p>
            </Quadro>
          )}
        </Quadro>
      )}
    </div>
  );
}

function Confirmacao() {
  const [pedindo, setPedindo] = useState(false);
  const [feito, setFeito] = useState(false);
  return (
    <div className="stack">
      <div className="row">
        <Botao variante="perigo" onClick={() => (setPedindo(true), setFeito(false))}>
          Limpar…
        </Botao>
        {feito && <span className="small muted">Bimestre limpo (exemplo, nada foi apagado).</span>}
      </div>
      {pedindo && (
        <div className="alerta row" role="alert">
          <span>Limpar devolve os conteúdos para a estante e zera as aulas. Não dá para desfazer.</span>
          <Botao tamanho="p" variante="perigo-forte" onClick={() => (setPedindo(false), setFeito(true))}>
            Limpar o 3º bimestre
          </Botao>
          <Botao tamanho="p" variante="discreto" onClick={() => setPedindo(false)}>
            Cancelar
          </Botao>
        </div>
      )}
    </div>
  );
}

function Vazio() {
  return (
    <div className="stack">
      <p className="muted" style={{ margin: 0 }}>
        Nenhuma avaliação ainda. Use “+ Adicionar avaliação” abaixo.
      </p>
      <div>
        <Botao variante="primario">+ Adicionar avaliação</Botao>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------

const EXEMPLOS: Record<string, { titulo: string; render: () => ReactNode; codigo?: string }> = {
  paleta: { titulo: 'Cores semânticas do tema atual', render: () => <Paleta /> },
  disciplinas: { titulo: 'Cor de cada disciplina', render: () => <Disciplinas /> },
  'giz-caneta': { titulo: 'Canetões e gizes (tema Escolar)', render: () => <GizCaneta /> },
  tipos: { titulo: 'Famílias e escala de tipos', render: () => <Tipos /> },
  espacos: { titulo: 'Escala de espaçamento', render: () => <Espacos /> },
  formas: { titulo: 'Raios', render: () => <Formas /> },
  sombras: { titulo: 'Elevação e o cartão que levanta', render: () => <Sombras /> },
  movimento: { titulo: 'Curvas de movimento', render: () => <Movimento /> },
  texturas: { titulo: 'Texturas geradas por código', render: () => <Texturas /> },
  botoes: {
    titulo: 'Variantes e tamanhos',
    render: () => <Botoes />,
    codigo: `import { Botao } from '../design-system';

<Botao variante="primario" onClick={salvar}>Salvar aula</Botao>
<Botao variante="ia" tamanho="p">✦ Sugerir aulas</Botao>
<Botao variante="perigo">Limpar…</Botao>`,
  },
  campos: {
    titulo: 'Campos de texto e lista',
    render: () => <Campos />,
    codigo: `<label className="field">
  <span>Tema da aula</span>
  <small className="muted">Dica opcional</small>
  <input className="input" value={tema} onChange={…} />
</label>`,
  },
  marcacao: { titulo: 'Caixas, opções e segmentos', render: () => <Marcacao /> },
  selos: { titulo: 'Selos', render: () => <Selos /> },
  identidade: {
    titulo: 'Disciplina, avatar e ímã',
    render: () => <Identidade />,
    codigo: `<DiscTag d="geo" />
<Avatar perfil={perfil} cor="var(--c-geo)" />
<div style={{ position: 'relative' }}><Ima cor="var(--c-geo)" />…</div>`,
  },
  escolha: {
    titulo: 'Escolha com explicação no “?”',
    render: () => <ExEscolha />,
    codigo: `<Escolha
  rotulo="Metodologia"
  revista="metodologias"
  valor={aula.metodologia}
  opcoes={METODOLOGIAS.map((m) => ({ id: m.id, nome: m.nome, detalhe: m.matriz }))}
  ajudas={AJUDA_METODOLOGIA}
  onEscolher={trocarMetodologia}
/>`,
  },
  abas: { titulo: 'Abas e abas de bimestre', render: () => <Abas /> },
  progresso: {
    titulo: 'Barra de progresso',
    render: () => <Progresso />,
    codigo: `<Barra valor={total} max={10} rotulo="Pontos distribuídos" />`,
  },
  checklist: { titulo: 'Lista de verificação', render: () => <Checklist /> },
  ia: {
    titulo: 'Conteúdo da IA sempre identificado e com fonte',
    render: () => <IA />,
    codigo: `<SeloOrigem origem={aula.origem} />
<Fontes ids={['bncc']} />
<VerSugestao texto={sugestao} fontes={['bncc']} onUsar={usar} />`,
  },
  avisos: { titulo: 'Alerta, nota e lembrete', render: () => <Avisos /> },
  toast: { titulo: 'Aviso rápido (toast)', render: () => <Toast /> },
  quadro: {
    titulo: 'Quadro em três tamanhos',
    render: () => <ExQuadro />,
    codigo: `{aberto && (
  <Quadro titulo="Aula" tamanho="g" onFechar={() => setAberto(false)}>
    …conteúdo…
  </Quadro>
)}`,
  },
  revista: {
    titulo: 'Leitor em revista',
    render: () => <ExRevista />,
    codigo: `<LeitorRevista edicao="metodologias" inicio="experimento" onFechar={fechar} />`,
  },
  apresentacao: {
    titulo: 'Modo apresentação',
    render: () => <ExApresentacao />,
    codigo: `<Apresentacao titulo="Visão geral" slides={[{ id: 'capa', rotulo: 'Capa', conteudo: <…/> }]} onFechar={fechar} />`,
  },
  navegacao: { titulo: 'Etapas (no celular, viram a barra de baixo)', render: () => <Navegacao /> },
  arrastar: { titulo: 'Arraste uma ficha (no celular, segure antes de arrastar)', render: () => <Arrastar /> },
  camadas: { titulo: 'Camadas empilhadas', render: () => <Camadas /> },
  confirmacao: { titulo: 'Confirmação de ação destrutiva', render: () => <Confirmacao /> },
  vazio: { titulo: 'Estado vazio', render: () => <Vazio /> },
};

/** Ids disponíveis (usado pelos testes). */
export const IDS_EXEMPLOS = Object.keys(EXEMPLOS);

export function Exemplo({ id }: { id: string }) {
  const ex = EXEMPLOS[id];
  const [codigo, setCodigo] = useState(false);
  if (!ex)
    return (
      <p className="alerta" data-exemplo-faltando={id}>
        Exemplo “{id}” não encontrado.
      </p>
    );
  return (
    <figure className="ds-exemplo" data-exemplo={id}>
      <div className="ds-palco">{ex.render()}</div>
      <figcaption>
        <span>{ex.titulo}</span>
        {ex.codigo && (
          <button type="button" className="btn sm ghost" aria-expanded={codigo} onClick={() => setCodigo((v) => !v)}>
            {codigo ? 'Esconder código' : 'Ver código'}
          </button>
        )}
      </figcaption>
      {codigo && ex.codigo && (
        <pre className="ds-exemplo__codigo" tabIndex={0}>
          <code>{ex.codigo}</code>
        </pre>
      )}
    </figure>
  );
}
