/**
 * Design system da Revista.
 *
 * Organização (atomic design):
 *  - atomos/       peças mínimas (Botao, Avatar, DiscTag, Ima)
 *  - moleculas/    combinações com uma função (Escolha, Fontes, Barra, AvisoIA…)
 *  - organismos/   blocos completos (Quadro, LeitorRevista, Apresentacao)
 *  - comportamentos/ regras de interação reutilizáveis (camadas, foco)
 *  - estilos/      tokens, temas e o CSS de cada nível
 *
 * Documentação: docs/design-system/ e a página #ds do próprio sistema.
 */
export { Botao, type BotaoProps, type VarianteBotao } from './atomos/Botao';
export { Avatar, DiscTag, Ima } from './atomos/Identidade';
export { Fontes, Fonte, SeloOrigem, AvisoIA, VerSugestao, Barra, fmtN } from './moleculas/Informacao';
export { Escolha, type OpcaoEscolha } from './moleculas/Escolha';
export { Quadro, Modal, type QuadroProps, type TamanhoQuadro } from './organismos/Quadro';
// Leitor em revista e apresentação são carregados sob demanda (ver organismos/sobDemanda.tsx).
export { LeitorRevista, Apresentacao } from './organismos/sobDemanda';
export type { Slide } from './organismos/Apresentacao';
export { useCamada, movimentoReduzido } from './comportamentos/camadas';
export { useFocoPreso } from './comportamentos/foco';
export { limparSelecao } from './comportamentos/selecao';
export { usePreferenciasVisuais, type PreferenciasVisuais } from './comportamentos/preferencias';
export { TEMAS, MODOS, type TemaId, type ModoId } from './temas';
