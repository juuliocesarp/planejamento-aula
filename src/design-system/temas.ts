/**
 * Registro de temas. Cada tema é um conjunto de tokens (ver estilos/temas/).
 * Para criar um tema: adicione o CSS em estilos/temas/<id>.css, importe em
 * estilos/index.css e registre aqui. Nenhum componente precisa mudar.
 */
export type TemaId = 'escolar' | 'revista' | 'sobrio';
export type ModoId = 'light' | 'dark';

export const TEMAS: { id: TemaId; nome: string; descricao: string }[] = [
  { id: 'escolar', nome: 'Escolar', descricao: 'Quadro branco, canetão e quadro negro. É o tema padrão.' },
  { id: 'revista', nome: 'Revista', descricao: 'Visual editorial do projeto, com o gradiente térmico.' },
  { id: 'sobrio', nome: 'Sóbrio', descricao: 'Cinzas neutros; a cor da sua disciplina só nos destaques.' },
];

export const MODOS: { id: ModoId; nome: string }[] = [
  { id: 'light', nome: 'Claro' },
  { id: 'dark', nome: 'Escuro' },
];
