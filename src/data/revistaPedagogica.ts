/**
 * Conteúdo da "Revista do Professor": cada metodologia e cada forma de avaliação
 * vira uma matéria de duas páginas no leitor em revista.
 *
 * Fonte única: os textos vêm de metodologias.ts (nome, matriz, resumo, momentos)
 * e de ajudas.ts (como funciona, quando usar, exemplo, fontes). Para corrigir um
 * texto, corrija lá; esta camada só organiza a matéria.
 */
import { AJUDA_AVALIACAO, AJUDA_METODOLOGIA } from './ajudas';
import { FORMAS_AVALIACAO, METODOLOGIAS } from './metodologias';

export type EdicaoId = 'metodologias' | 'avaliacao';

/** Desenho editorial que abre cada matéria (ver organismos/Ilustracao.tsx). */
export type Motivo =
  | 'quadro' | 'roda' | 'escada' | 'pares' | 'equipes' | 'blocos' | 'labirinto' | 'casa'
  | 'estacoes' | 'pasta' | 'debate' | 'frasco' | 'lapis' | 'estrelas' | 'palco'
  | 'marcacao' | 'linhas' | 'duas-folhas' | 'lupa' | 'ciclo' | 'soma' | 'conversa'
  | 'circulo-pessoas' | 'portfolio' | 'tabela' | 'espelho' | 'caderno' | 'celular' | 'quebra-cabeca';

export interface Materia {
  id: string;
  /** Chapéu: a linha curta acima do título (matriz pedagógica ou tipo de avaliação). */
  chapeu: string;
  titulo: string;
  /** Linha fina: uma frase que resume a matéria. */
  linhaFina: string;
  comoFunciona: string;
  quandoUsar: string;
  /** Exemplo aplicado ao projeto, escrito pela IA. */
  exemplo: string;
  /** Passo a passo de uma aula de 50 minutos (só metodologias). */
  passos?: { titulo: string; min: number; desc: string }[];
  /** Prós e contras (só formas de avaliação). */
  pros?: string;
  contras?: string;
  fontes: string[];
  motivo: Motivo;
}

export interface Edicao {
  id: EdicaoId;
  nome: string;
  secao: string;
  apresentacao: string;
  materias: Materia[];
}

const MOTIVO_METODOLOGIA: Record<string, Motivo> = {
  expositiva: 'quadro', freire: 'roda', phc: 'escada', peer: 'pares', tbl: 'equipes', abp: 'blocos', pbl: 'labirinto',
  invertida: 'casa', estacoes: 'estacoes', caso: 'pasta', debate: 'debate', experimento: 'frasco', oficina: 'lapis',
  gamificacao: 'estrelas', seminario: 'palco',
};

const MOTIVO_AVALIACAO: Record<string, Motivo> = {
  objetiva: 'marcacao', dissertativa: 'linhas', duasfases: 'duas-folhas', seminario: 'palco', diagnostica: 'lupa',
  formativa: 'ciclo', somativa: 'soma', mediadora: 'conversa', emancipatoria: 'circulo-pessoas', portfolio: 'portfolio',
  rubrica: 'tabela', autoavaliacao: 'espelho', pares: 'pares', diario: 'caderno', digital: 'celular', integradora: 'quebra-cabeca',
};

export const EDICOES: Record<EdicaoId, Edicao> = {
  metodologias: {
    id: 'metodologias',
    nome: 'Metodologias',
    secao: 'Como dar a aula',
    apresentacao: 'Quinze jeitos de organizar uma aula de 50 minutos, do mais expositivo ao mais ativo.',
    materias: METODOLOGIAS.map((m) => {
      const a = AJUDA_METODOLOGIA[m.id];
      return {
        id: m.id,
        chapeu: m.matriz,
        titulo: m.nome,
        linhaFina: m.resumo,
        comoFunciona: a?.comoFunciona ?? m.resumo,
        quandoUsar: a?.quandoUsar ?? '',
        exemplo: a?.exemplo ?? '',
        passos: m.momentos.map((x) => ({ titulo: x.titulo, min: x.min, desc: x.desc })),
        fontes: a?.fontes ?? [m.fonte],
        motivo: MOTIVO_METODOLOGIA[m.id] ?? 'quadro',
      };
    }),
  },
  avaliacao: {
    id: 'avaliacao',
    nome: 'Avaliação',
    secao: 'Como avaliar',
    apresentacao: 'Dezesseis formas de avaliar, com o que cada uma revela e o que ela custa.',
    materias: FORMAS_AVALIACAO.map((f) => {
      const a = AJUDA_AVALIACAO[f.id];
      return {
        id: f.id,
        chapeu: f.semConteudo ? 'Avaliação do processo' : 'Avaliação da aprendizagem',
        titulo: f.nome,
        linhaFina: f.definicao,
        comoFunciona: a?.comoFunciona ?? f.definicao,
        quandoUsar: a?.quandoUsar ?? '',
        exemplo: a?.exemplo ?? '',
        pros: f.pros,
        contras: f.contras,
        fontes: a?.fontes ?? ['avaliacao'],
        motivo: MOTIVO_AVALIACAO[f.id] ?? 'linhas',
      };
    }),
  },
};
