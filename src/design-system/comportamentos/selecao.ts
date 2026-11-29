/**
 * Seleção de texto e interações de pegar e soltar.
 *
 * Ao arrastar uma ficha, o navegador às vezes começava a selecionar as palavras
 * pelo caminho; e, ao abrir um quadro logo depois, a seleção azul ficava no fundo
 * atrapalhando. Chame `limparSelecao()` ao começar um arraste e ao abrir uma camada.
 * O CSS completa: fichas não são selecionáveis e, enquanto algo é arrastado
 * (há uma .arraste-sombra na tela), nada na página é.
 */
export function limparSelecao() {
  const sel = typeof window !== 'undefined' ? window.getSelection() : null;
  if (sel && sel.rangeCount && !sel.isCollapsed) sel.removeAllRanges();
}
