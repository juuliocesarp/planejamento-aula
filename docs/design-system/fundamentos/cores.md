---
titulo: Cores
ordem: 1
resumo: Cores semânticas, cores das disciplinas, canetão e giz, e o contraste medido de cada par.
---

# Cores

As cores têm três camadas. Componentes usam só as duas últimas.

| Camada | O que é | Exemplos | Onde fica |
|---|---|---|---|
| Primitiva | A cor crua de um material | `--caneta-azul`, `--giz-amarelo`, `--madeira-escura` | `temas/escolar.css` |
| Semântica | O papel da cor na interface | `--ink`, `--surface`, `--focus`, `--ia` | cada tema, nos modos claro e escuro |
| De componente | A cor de uma peça específica | `--btn-primario-bg`, `--campo-borda` | `temas/padrao.css`, redefinida pelos temas |

## Cores semânticas

<!-- exemplo: paleta -->

| Token | Use para | Não use para |
|---|---|---|
| `--room` | Fundo da página (a parede da sala) | Fundo de cartão |
| `--paper` | Áreas internas, fundo de exemplos | Texto |
| `--surface` | Cartões, folhas, campos | Fundo da página inteira |
| `--surface-2` | Realce discreto, cabeçalho de tabela | Seleção (use `--focus`) |
| `--ink` | Texto principal | Bordas finas |
| `--ink-2` | Texto de apoio, legendas | Texto longo |
| `--line` | Divisões e bordas decorativas | Borda de campo (use `--campo-borda`) |
| `--focus` | Foco, seleção, links | Alertas |
| `--ia` | Tudo o que veio da IA | Qualquer coisa feita pela pessoa |
| `--ok` | Concluído | Botão principal |
| `--warn` / `--warn-bg` | Atenção, lembretes | Erros graves |
| `--hot` | Perigo, excesso, apagar | Destaque comum |

## Cores das disciplinas

Cada disciplina tem uma cor própria, usada na etiqueta, no avatar, no topo das fichas e nas colunas da visão geral.

<!-- exemplo: disciplinas -->

> **Faça:** mostre sempre o nome junto com a cor. A etiqueta `DiscTag` já faz isso.

> **Evite:** usar só a cor para dizer de que disciplina é algo. Quem não distingue cores perderia a informação (WCAG 1.4.1).

## Canetão e giz

No tema Escolar, botões e marcações usam cores de canetão. Dentro de um quadro negro (`.superficie-lousa`), as cores semânticas viram cores de giz: o texto fica giz branco, o foco giz azul, a IA giz lilás.

<!-- exemplo: giz-caneta -->

## Contraste medido

Razões de contraste calculadas com a fórmula da WCAG a partir dos valores de cada tema. O mínimo para texto comum é 4,5:1; para texto grande e para bordas que identificam um controle, 3:1 ([W3C, 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html); [1.4.11](https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast)).

| Par | Escolar claro | Escolar escuro | Revista claro | Revista escuro | Sóbrio claro | Sóbrio escuro |
|---|---|---|---|---|---|---|
| `--ink` sobre `--surface` | 15,0 | 12,3 | 15,4 | 13,9 | 12,8 | 13,1 |
| `--ink-2` sobre `--surface` | 6,4 | 6,5 | 7,2 | 7,4 | 4,9 | 6,2 |
| `--focus` sobre `--surface` | 7,3 | 6,2 | 7,8 | 6,9 | 6,0 | 7,3 |
| Botão principal (texto sobre fundo) | 7,3 | 8,1 | 13,8 | 15,4 | 6,2 | 7,9 |
| `--ia` sobre `--ia-bg` | 5,9 | 7,2 | 5,7 | 7,0 | 5,0 | 6,9 |
| `--warn` sobre `--warn-bg` | 6,4 | 9,0 | 4,5 | 7,3 | 4,8 | 7,0 |
| `--ok` sobre `--surface` | 5,4 | 7,7 | 4,8 | 7,7 | 4,7 | 7,3 |
| `--hot` sobre `--surface` | 4,8 | 6,1 | 4,9 | 6,5 | 6,0 | 7,3 |
| `--c-fis` sobre `--surface` | 5,1 | 6,7 | 5,0 | 7,1 | 5,1 | 6,9 |
| `--c-geo` sobre `--surface` | 5,1 | 7,1 | 5,0 | 7,5 | 4,9 | 7,8 |

> **Atenção:** em novembro de 2026 três cores foram escurecidas porque ficavam abaixo de 4,5:1 como texto: o laranja de Física nos três temas (3,8 a 4,0:1 antes), o vermelho de perigo do tema Revista (3,8:1) e o lilás da IA do Sóbrio (4,50:1, no limite). A borda dos campos também ficou mais escura: com `--line` ela tinha cerca de 1,5:1.

Para recalcular, rode o script de tokens descrito em [Testes](../qualidade/testes.md).
