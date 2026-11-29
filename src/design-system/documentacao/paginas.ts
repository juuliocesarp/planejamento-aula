/**
 * Registro das páginas da documentação.
 *
 * Cada arquivo docs/design-system/<grupo>/<pagina>.md vira uma página em
 * #ds/<pagina>. O cabeçalho do arquivo define título, ordem e resumo:
 *
 *   ---
 *   titulo: Botão
 *   ordem: 1
 *   resumo: Uma frase dizendo para que serve.
 *   ---
 *
 * Para criar uma página nova basta criar o arquivo; ela aparece no índice,
 * na busca e na navegação de anterior/próxima.
 */
import { analisar, lerFrente, semMarcacao, type Bloco } from './markdown';

/** Grupos na ordem do índice (o nome da pasta → o nome exibido). */
export const GRUPOS: { pasta: string; nome: string }[] = [
  { pasta: 'comece-aqui', nome: 'Comece aqui' },
  { pasta: 'fundamentos', nome: 'Fundamentos' },
  { pasta: 'temas', nome: 'Temas' },
  { pasta: 'atomos', nome: 'Átomos' },
  { pasta: 'moleculas', nome: 'Moléculas' },
  { pasta: 'organismos', nome: 'Organismos' },
  { pasta: 'padroes', nome: 'Padrões de interação' },
  { pasta: 'qualidade', nome: 'Escrita, acesso e qualidade' },
];

export interface Secao {
  id: string;
  titulo: string;
  nivel: number;
  /** Texto da seção, sem marcação (para a busca). */
  texto: string;
}

export interface PaginaDoc {
  slug: string;
  grupo: string;
  titulo: string;
  resumo: string;
  ordem: number;
  /** Caminho no repositório, para o link "ver no GitHub". */
  arquivo: string;
  blocos: Bloco[];
  secoes: Secao[];
}

const ARQUIVOS = import.meta.glob('../../../docs/design-system/*/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

function secoesDe(blocos: Bloco[]): Secao[] {
  const out: Secao[] = [];
  let atual: Secao | null = null;
  const textoDe = (b: Bloco): string => {
    if (b.t === 'paragrafo') return b.texto;
    if (b.t === 'lista') return b.itens.join(' ');
    if (b.t === 'tabela') return [b.cabecalho, ...b.linhas].flat().join(' ');
    if (b.t === 'citacao') return b.blocos.map(textoDe).join(' ');
    return '';
  };
  for (const b of blocos) {
    if (b.t === 'titulo' && (b.nivel === 2 || b.nivel === 3)) {
      atual = { id: b.id, titulo: semMarcacao(b.texto), nivel: b.nivel, texto: '' };
      out.push(atual);
    } else if (atual) atual.texto += ' ' + semMarcacao(textoDe(b));
  }
  return out;
}

function montar(): PaginaDoc[] {
  const lista: PaginaDoc[] = [];
  for (const [caminho, md] of Object.entries(ARQUIVOS)) {
    const [, pasta, nome] = /design-system\/([^/]+)\/([^/]+)\.md$/.exec(caminho) ?? [];
    const grupo = GRUPOS.find((g) => g.pasta === pasta);
    if (!grupo) continue;
    const { meta, corpo } = lerFrente(md);
    const blocos = analisar(corpo);
    const h1 = blocos.find((b) => b.t === 'titulo' && b.nivel === 1);
    lista.push({
      slug: nome,
      grupo: grupo.nome,
      titulo: meta.titulo || (h1 && h1.t === 'titulo' ? h1.texto : nome),
      resumo: meta.resumo ?? '',
      ordem: Number(meta.ordem ?? 99),
      arquivo: `docs/design-system/${pasta}/${nome}.md`,
      blocos,
      secoes: secoesDe(blocos),
    });
  }
  const ordemGrupo = (g: string) => GRUPOS.findIndex((x) => x.nome === g);
  lista.sort((a, b) => ordemGrupo(a.grupo) - ordemGrupo(b.grupo) || a.ordem - b.ordem || a.titulo.localeCompare(b.titulo));
  if (import.meta.env.DEV) {
    const vistos = new Set<string>();
    for (const p of lista) {
      if (vistos.has(p.slug)) console.warn(`Documentação: há duas páginas chamadas "${p.slug}". Os nomes de arquivo precisam ser únicos.`);
      vistos.add(p.slug);
    }
  }
  return lista;
}

export const PAGINAS = montar();

// ---------------------------------------------------------------------------
// Busca

const normalizar = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

export interface Resultado {
  pagina: PaginaDoc;
  secao?: Secao;
  trecho: string;
  pontos: number;
}

/** Busca por todas as palavras digitadas no título, no resumo e no texto das seções. */
export function buscar(consulta: string, limite = 8): Resultado[] {
  const termos = normalizar(consulta).split(/\s+/).filter(Boolean);
  if (!termos.length) return [];
  const out: Resultado[] = [];
  for (const p of PAGINAS) {
    const titulo = normalizar(p.titulo);
    const base = normalizar(p.titulo + ' ' + p.resumo + ' ' + p.grupo);
    if (termos.every((t) => base.includes(t))) out.push({ pagina: p, trecho: p.resumo, pontos: termos.every((t) => titulo.includes(t)) ? 10 : 6 });
    for (const s of p.secoes) {
      const tt = normalizar(s.titulo);
      const tudo = normalizar(s.titulo + ' ' + s.texto + ' ' + p.titulo);
      if (!termos.every((t) => tudo.includes(t))) continue;
      const pos = normalizar(s.texto).indexOf(termos[0]);
      const trecho = pos >= 0 ? (pos > 40 ? '…' : '') + s.texto.slice(Math.max(0, pos - 40), pos + 90).trim() + '…' : s.texto.slice(0, 120);
      out.push({ pagina: p, secao: s, trecho, pontos: termos.every((t) => tt.includes(t)) ? 8 : 3 });
    }
  }
  return out.sort((a, b) => b.pontos - a.pontos).slice(0, limite);
}

/** Converte links do Markdown em endereços da página (#ds/...) ou do GitHub. */
export const REPO = 'https://github.com/juuliocesarp/planejamento-aula/blob/main/';

export function destinoDoLink(destino: string, paginaAtual: string): { href: string; externo: boolean } {
  if (/^https?:\/\//.test(destino)) return { href: destino, externo: true };
  if (destino.startsWith('#')) return { href: `#ds/${paginaAtual}/${destino.slice(1)}`, externo: false };
  const [arquivo, ancora] = destino.split('#');
  const nome = /([^/]+)\.md$/.exec(arquivo)?.[1];
  if (nome && PAGINAS.some((p) => p.slug === nome)) return { href: `#ds/${nome}${ancora ? '/' + ancora : ''}`, externo: false };
  // Arquivo do repositório fora do design system (ex.: ../../arquitetura.md)
  const atual = PAGINAS.find((p) => p.slug === paginaAtual);
  const pastaAtual = atual ? atual.arquivo.replace(/[^/]+$/, '') : 'docs/design-system/';
  const partes = (pastaAtual + arquivo).split('/');
  const resolvido: string[] = [];
  for (const parte of partes) {
    if (parte === '..') resolvido.pop();
    else if (parte && parte !== '.') resolvido.push(parte);
  }
  return { href: REPO + resolvido.join('/') + (ancora ? '#' + ancora : ''), externo: true };
}
