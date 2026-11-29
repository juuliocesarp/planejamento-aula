---
titulo: Início
ordem: 1
resumo: O que é o design system da Revista, como ele está organizado e por onde começar.
---

# Design system da Revista

O design system é o conjunto de peças, regras e textos que faz o sistema de planejamento parecer uma coisa só, de um botão até o quadro negro que abre uma aula.

Ele existe para três coisas:

- **Dar consistência.** O mesmo problema tem sempre a mesma solução visual e o mesmo texto.
- **Trocar de tema sem reescrever nada.** Escolar, Revista e Sóbrio usam os mesmos componentes; só os tokens mudam.
- **Registrar decisões.** Cada regra diz de onde veio (estudo, norma ou teste), para poder ser discutida.

## Como está organizado

A organização segue o *atomic design*, de Brad Frost: peças pequenas se combinam em peças maiores ([Frost, 2013](https://bradfrost.com/blog/post/atomic-web-design/)).

| Nível | O que é | Exemplos | Onde fica |
|---|---|---|---|
| Tokens | Valores com nome | `--ink`, `--esp-4`, `--dur-media` | `estilos/tokens.css` e `estilos/temas/` |
| Átomos | Peça mínima | Botão, campo, selo, etiqueta de disciplina | `atomos/` |
| Moléculas | Átomos com uma função | Escolha com “?”, barra de progresso, fontes | `moleculas/` |
| Organismos | Blocos completos | Quadro, leitor em revista, apresentação | `organismos/` |
| Padrões | Como as peças se comportam juntas | Arrastar e soltar, camadas, confirmação | `comportamentos/` |
| Páginas | Telas do sistema | Conteúdos e aulas, Avaliação | `src/pages/` |

Todas as pastas acima, menos a última, ficam em `src/design-system/`.

## Por onde começar

- **Vai criar ou mudar uma tela?** Leia [Princípios](principios.md) e [Escrita](../qualidade/escrita.md).
- **Vai mexer em cor ou fonte?** Comece por [Temas](../temas/temas.md). Quase nunca é preciso tocar no componente.
- **Vai criar um componente?** Veja [Como contribuir](como-contribuir.md).

## Como usar esta documentação

- **Índice** à esquerda. No celular, toque em “Índice” na barra de baixo.
- **Busca**: aperte `/` ou `Ctrl K` e digite. Ela procura nos títulos e no texto das seções.
- **Aparência**: troque tema, modo e cor de destaque. Os exemplos são os componentes reais e mudam na hora.
- **Endereço de cada seção**: o `#` ao lado de um título leva direto àquela parte; dá para mandar o link no grupo.

Os textos ficam em arquivos Markdown, em `docs/design-system/`. A mesma página pode ser lida aqui ou no GitHub.

## No código

Tudo que é público sai de um lugar só:

```tsx
import { Botao, Quadro, Escolha } from '../design-system';
```
