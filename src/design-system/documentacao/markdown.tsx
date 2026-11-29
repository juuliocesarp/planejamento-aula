/**
 * Leitor de Markdown da documentação.
 *
 * Os textos do design system moram em docs/design-system/*.md, para serem lidos
 * tanto no GitHub quanto na página #ds. Este leitor cobre só o que a
 * documentação usa (de propósito, sem dependência externa e sem innerHTML):
 *
 *   # títulos (1 a 4)        parágrafos           listas (- e 1.)
 *   tabelas com |            ```código```         > citações e avisos
 *   `código`, **negrito**, *itálico* e [links](destino)
 *   <!-- exemplo: id -->     exemplo vivo, renderizado pela página
 *
 * Avisos: uma citação que começa com **Faça**, **Evite**, **Nota** ou
 * **Atenção** ganha o estilo correspondente. "Faça" seguido de "Evite" vira um par.
 */
import { Fragment, useState, type ReactNode } from 'react';

export type TipoAviso = 'faca' | 'evite' | 'nota' | 'atencao' | '';
export type Alinhamento = 'left' | 'center' | 'right' | undefined;

export type Bloco =
  | { t: 'titulo'; nivel: number; texto: string; id: string }
  | { t: 'paragrafo'; texto: string }
  | { t: 'lista'; ordenada: boolean; itens: string[] }
  | { t: 'tabela'; cabecalho: string[]; linhas: string[][]; alinhamento: Alinhamento[] }
  | { t: 'codigo'; linguagem: string; texto: string }
  | { t: 'citacao'; aviso: TipoAviso; blocos: Bloco[] }
  | { t: 'exemplo'; id: string }
  | { t: 'linha' };

/** Texto → identificador de âncora ("Quando usar?" → "quando-usar"). */
export function slug(texto: string) {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[`*_[\]()]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Separa o cabeçalho "--- chave: valor ---" do corpo. */
export function lerFrente(md: string): { meta: Record<string, string>; corpo: string } {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(md);
  if (!m) return { meta: {}, corpo: md };
  const meta: Record<string, string> = {};
  for (const linha of m[1].split(/\r?\n/)) {
    const i = linha.indexOf(':');
    if (i > 0) meta[linha.slice(0, i).trim()] = linha.slice(i + 1).trim();
  }
  return { meta, corpo: md.slice(m[0].length) };
}

const RE_TITULO = /^(#{1,4})\s+(.+?)\s*#*\s*$/;
const RE_ITEM = /^(\s*)([-*]|\d+[.)])\s+(.*)$/;
const RE_EXEMPLO = /^<!--\s*exemplo:\s*([\w-]+)\s*-->$/;
const RE_COMENTARIO = /^<!--[\s\S]*-->$/;
const RE_SEPARADOR_TABELA = /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$/;

/** Divide uma linha de tabela em células, respeitando `código` e \|. */
function celulas(linha: string) {
  let s = linha.trim();
  if (s.startsWith('|')) s = s.slice(1);
  if (s.endsWith('|') && !s.endsWith('\\|')) s = s.slice(0, -1);
  const out: string[] = [];
  let atual = '';
  let emCodigo = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '\\' && s[i + 1] === '|') {
      atual += '|';
      i++;
    } else if (c === '`') {
      emCodigo = !emCodigo;
      atual += c;
    } else if (c === '|' && !emCodigo) {
      out.push(atual.trim());
      atual = '';
    } else atual += c;
  }
  out.push(atual.trim());
  return out;
}

function inicioDeBloco(linha: string, proxima?: string) {
  return (
    RE_TITULO.test(linha) ||
    linha.startsWith('```') ||
    linha.startsWith('>') ||
    RE_ITEM.test(linha) ||
    RE_COMENTARIO.test(linha.trim()) ||
    /^(-{3,}|\*{3,})$/.test(linha.trim()) ||
    (linha.trim().startsWith('|') && !!proxima && RE_SEPARADOR_TABELA.test(proxima.trim()))
  );
}

function tipoDeAviso(texto: string): TipoAviso {
  const m = /^\*\*(Faça|Evite|Nota|Atenção)/.exec(texto.trim());
  if (!m) return '';
  return ({ Faça: 'faca', Evite: 'evite', Nota: 'nota', Atenção: 'atencao' } as const)[m[1] as 'Faça'];
}

/** Markdown → lista de blocos. */
export function analisar(md: string): Bloco[] {
  const linhas = md.replace(/\r\n?/g, '\n').split('\n');
  const blocos: Bloco[] = [];
  let i = 0;
  while (i < linhas.length) {
    const linha = linhas[i];
    const limpa = linha.trim();
    if (!limpa) {
      i++;
      continue;
    }
    // Código cercado
    if (limpa.startsWith('```')) {
      const linguagem = limpa.slice(3).trim();
      const corpo: string[] = [];
      i++;
      while (i < linhas.length && !linhas[i].trim().startsWith('```')) corpo.push(linhas[i++]);
      i++;
      blocos.push({ t: 'codigo', linguagem, texto: corpo.join('\n') });
      continue;
    }
    // Exemplo vivo e comentários
    const ex = RE_EXEMPLO.exec(limpa);
    if (ex) {
      blocos.push({ t: 'exemplo', id: ex[1] });
      i++;
      continue;
    }
    if (RE_COMENTARIO.test(limpa)) {
      i++;
      continue;
    }
    if (/^(-{3,}|\*{3,})$/.test(limpa)) {
      blocos.push({ t: 'linha' });
      i++;
      continue;
    }
    // Títulos
    const ti = RE_TITULO.exec(limpa);
    if (ti) {
      blocos.push({ t: 'titulo', nivel: ti[1].length, texto: ti[2], id: slug(ti[2]) });
      i++;
      continue;
    }
    // Citação (avisos)
    if (limpa.startsWith('>')) {
      const dentro: string[] = [];
      while (i < linhas.length && linhas[i].trim().startsWith('>')) dentro.push(linhas[i++].trim().replace(/^>\s?/, ''));
      blocos.push({ t: 'citacao', aviso: tipoDeAviso(dentro.join(' ')), blocos: analisar(dentro.join('\n')) });
      continue;
    }
    // Tabela
    if (limpa.startsWith('|') && i + 1 < linhas.length && RE_SEPARADOR_TABELA.test(linhas[i + 1].trim())) {
      const cabecalho = celulas(limpa);
      const alinhamento: Alinhamento[] = celulas(linhas[i + 1]).map((c) => (c.startsWith(':') && c.endsWith(':') ? 'center' : c.endsWith(':') ? 'right' : c.startsWith(':') ? 'left' : undefined));
      const corpo: string[][] = [];
      i += 2;
      while (i < linhas.length && linhas[i].trim().startsWith('|')) corpo.push(celulas(linhas[i++]));
      blocos.push({ t: 'tabela', cabecalho, linhas: corpo, alinhamento });
      continue;
    }
    // Lista (um nível; linhas recuadas continuam o item)
    const it = RE_ITEM.exec(linha);
    if (it) {
      const ordenada = /\d/.test(it[2]);
      const itens: string[] = [];
      while (i < linhas.length) {
        const l = linhas[i];
        const m = RE_ITEM.exec(l);
        if (m && /\d/.test(m[2]) === ordenada) {
          itens.push(m[3]);
          i++;
        } else if (l.trim() && /^\s{2,}/.test(l) && itens.length) {
          itens[itens.length - 1] += ' ' + l.trim();
          i++;
        } else break;
      }
      blocos.push({ t: 'lista', ordenada, itens });
      continue;
    }
    // Parágrafo
    const partes: string[] = [];
    while (i < linhas.length && linhas[i].trim() && (partes.length === 0 || !inicioDeBloco(linhas[i], linhas[i + 1]))) partes.push(linhas[i++].trim());
    blocos.push({ t: 'paragrafo', texto: partes.join(' ') });
  }
  return blocos;
}

/** Texto corrido sem marcação (para a busca). */
export function semMarcacao(texto: string) {
  return texto
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[`*_]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// ---------------------------------------------------------------------------
// Renderização

const RE_INLINE = /(`+)([^`]+?)\1|\*\*(.+?)\*\*|(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])|\[([^\]]+)\]\(([^)\s]+)\)/g;

export interface OpcoesRender {
  /** Converte o destino de um link do Markdown (ex.: ../atomos/botao.md) no endereço da página. */
  link: (destino: string) => { href: string; externo: boolean };
  /** Renderiza um exemplo vivo pelo id. */
  exemplo: (id: string) => ReactNode;
}

export function Inline({ texto, op }: { texto: string; op: OpcoesRender }): ReactNode {
  const out: ReactNode[] = [];
  let ultimo = 0;
  let n = 0;
  for (const m of texto.matchAll(RE_INLINE)) {
    if (m.index! > ultimo) out.push(texto.slice(ultimo, m.index));
    const k = n++;
    if (m[2] !== undefined) out.push(<code key={k}>{m[2]}</code>);
    else if (m[3] !== undefined) out.push(<strong key={k}>{<Inline texto={m[3]} op={op} />}</strong>);
    else if (m[4] !== undefined) out.push(<em key={k}>{<Inline texto={m[4]} op={op} />}</em>);
    else if (m[5] !== undefined) {
      const { href, externo } = op.link(m[6]);
      out.push(
        <a key={k} href={href} {...(externo ? { target: '_blank', rel: 'noreferrer' } : {})}>
          <Inline texto={m[5]} op={op} />
          {externo && <span className="sr"> (abre em outra aba)</span>}
        </a>,
      );
    }
    ultimo = m.index! + m[0].length;
  }
  if (ultimo < texto.length) out.push(texto.slice(ultimo));
  return <>{out}</>;
}

function Codigo({ linguagem, texto }: { linguagem: string; texto: string }) {
  const [copiado, setCopiado] = useState(false);
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 1600);
    } catch {
      /* sem permissão de área de transferência */
    }
  };
  return (
    <div className="ds-codigo">
      <div className="ds-codigo__barra">
        <span>{linguagem || 'texto'}</span>
        <button type="button" className="ds-codigo__copiar" onClick={copiar} aria-live="polite">
          {copiado ? 'Copiado' : 'Copiar'}
        </button>
      </div>
      <pre tabIndex={0}>
        <code>{texto}</code>
      </pre>
    </div>
  );
}

function Bloco({ b, op }: { b: Bloco; op: OpcoesRender }): ReactNode {
  switch (b.t) {
    case 'titulo': {
      const H = `h${Math.min(4, b.nivel)}` as 'h1';
      if (b.nivel === 1)
        return (
          <h1 id={b.id} tabIndex={-1} className="ds-h1">
            <Inline texto={b.texto} op={op} />
          </h1>
        );
      return (
        <H id={b.id} className="ds-titulo">
          <Inline texto={b.texto} op={op} />
          <a className="ds-ancora" href={op.link('#' + b.id).href} aria-label={`Link para "${semMarcacao(b.texto)}"`}>
            #
          </a>
        </H>
      );
    }
    case 'paragrafo':
      return (
        <p>
          <Inline texto={b.texto} op={op} />
        </p>
      );
    case 'lista': {
      const L = b.ordenada ? 'ol' : 'ul';
      return (
        <L>
          {b.itens.map((x, i) => {
            // Lista de tarefas: "- [ ] item" e "- [x] item"
            const tarefa = /^\[( |x)\]\s+/i.exec(x);
            return (
              <li key={i} className={tarefa ? 'ds-tarefa' : undefined}>
                {tarefa && (
                  <span className="ds-tarefa__caixa" aria-hidden>
                    {tarefa[1].trim() ? '☑' : '☐'}
                  </span>
                )}
                <Inline texto={tarefa ? x.slice(tarefa[0].length) : x} op={op} />
              </li>
            );
          })}
        </L>
      );
    }
    case 'tabela':
      return (
        <div className="ds-tabela" tabIndex={0} role="region" aria-label="Tabela (role para os lados se precisar)">
          <table>
            <thead>
              <tr>
                {b.cabecalho.map((c, i) => (
                  <th key={i} style={{ textAlign: b.alinhamento[i] }} scope="col">
                    <Inline texto={c} op={op} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.linhas.map((l, i) => (
                <tr key={i}>
                  {l.map((c, j) => (
                    <td key={j} style={{ textAlign: b.alinhamento[j] }}>
                      <Inline texto={c} op={op} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'codigo':
      return <Codigo linguagem={b.linguagem} texto={b.texto} />;
    case 'citacao':
      return (
        <blockquote className={'ds-aviso' + (b.aviso ? ' ds-aviso--' + b.aviso : '')}>
          {b.aviso && (
            <span className="ds-aviso__icone" aria-hidden>
              {{ faca: '✓', evite: '✕', nota: 'i', atencao: '!' }[b.aviso]}
            </span>
          )}
          <div>
            <Blocos blocos={b.blocos} op={op} />
          </div>
        </blockquote>
      );
    case 'exemplo':
      return op.exemplo(b.id);
    case 'linha':
      return <hr />;
  }
}

/** Renderiza blocos; um "Faça" seguido de um "Evite" fica lado a lado. */
export function Blocos({ blocos, op }: { blocos: Bloco[]; op: OpcoesRender }) {
  const out: ReactNode[] = [];
  for (let i = 0; i < blocos.length; i++) {
    const b = blocos[i];
    const prox = blocos[i + 1];
    if (b.t === 'citacao' && b.aviso === 'faca' && prox?.t === 'citacao' && prox.aviso === 'evite') {
      out.push(
        <div key={i} className="ds-par">
          <Bloco b={b} op={op} />
          <Bloco b={prox} op={op} />
        </div>,
      );
      i++;
    } else out.push(<Fragment key={i}>{<Bloco b={b} op={op} />}</Fragment>);
  }
  return <>{out}</>;
}
