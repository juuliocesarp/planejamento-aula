---
titulo: Camadas, Esc e voltar
ordem: 2
resumo: Janelas, menus, gavetas e a revista se empilham; Esc e o botão voltar fecham só a de cima.
---

# Camadas, Esc e voltar

Muita coisa abre por cima de outra: a aula (quadro), a lista de metodologias, a revista que explica uma metodologia. Quem usa precisa sair de uma camada sem perder as de baixo.

<!-- exemplo: camadas -->

## Regras

- **Só a camada de cima responde.** Esc fecha a de cima; a de baixo continua como estava.
- **O botão voltar do celular fecha a camada**, em vez de sair da tela. Antes disso, quem apertava voltar com uma aula aberta saía do sistema.
- **O foco volta para onde estava.** Ao fechar, o teclado e o leitor de tela retornam ao botão que abriu.
- **Tocar fora fecha** quadros, menus e gavetas, mas não apaga nada.

Isso atende a heurística 3 de Nielsen, controle e liberdade: sempre há uma saída clara ([NN/g](https://www.nngroup.com/articles/ten-usability-heuristics/)).

## No código

Qualquer coisa que abre por cima registra uma camada enquanto está aberta:

```tsx
import { useCamada, useFocoPreso } from '../design-system';

useCamada(aberto, () => setAberto(false)); // Esc e voltar fecham
useFocoPreso(ref, aberto);                 // Tab fica dentro; foco volta ao fechar
```

`Quadro`, `LeitorRevista`, `Apresentacao`, `Escolha`, o menu do perfil e o índice desta documentação já fazem isso.

## Como funciona por dentro

`useCamada` mantém uma pilha. Enquanto houver alguma camada aberta, uma entrada é colocada no histórico do navegador. O “voltar” consome essa entrada e fecha a camada do topo; quando a pilha esvazia, a entrada extra é removida. O arquivo é `comportamentos/camadas.ts`.

## Altura de cada camada

Use os tokens de `z-index` da página [Espaço e layout](../fundamentos/espaco-e-layout.md). A revista (70) abre por cima de um quadro (60); a apresentação (80) cobre tudo.
