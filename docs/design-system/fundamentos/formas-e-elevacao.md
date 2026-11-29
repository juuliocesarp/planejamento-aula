---
titulo: Formas e elevação
ordem: 4
resumo: Raios desenhados à mão, níveis de sombra e o que significa um objeto "levantar" do quadro.
---

# Formas e elevação

## Raios

<!-- exemplo: formas -->

| Token | Uso |
|---|---|
| `--raio-mao`, `--raio-mao-2` | Botões de canetão no tema Escolar. Ao passar o mouse, o botão troca de um para o outro, como um traço redesenhado. |
| `--raio-caixa`, `--raio-caixa-2` | Caixas grandes desenhadas à mão (semanas, momentos da aula). Mais sutil que o raio de mão, para não deformar blocos grandes. |
| `--r-lg` | Cartões e painéis. Cada tema define o seu valor. |
| `--r-sm` | Campos, selos, itens de lista. |

> **Evite:** usar `--raio-mao` em caixas grandes. A curva exagerada deforma o bloco e parece erro.

## Elevação

A sombra diz que algo está acima de outra coisa ou que pode se mover. Ela não é enfeite.

<!-- exemplo: sombras -->

| Nível | Token | Significado |
|---|---|---|
| 1 | `--sombra-1` | Papel preso no quadro (cartões, fichas) |
| 2 | `--sombra-2` | Algo que responde ao mouse; a ficha está pronta para ser pega |
| 3 | `--sombra-levantado` | A ficha está na mão: está sendo arrastada |

Ao arrastar uma ficha, ela ganha a sombra de nível 3, inclina de 2° a 3° e cresce de 4% a 6% (mais no tema Escolar). Quando é solta, volta ao nível 1. Veja [Arrastar e soltar](../padroes/arrastar-e-soltar.md).

> **Faça:** reserve o nível 3 para o que está, de fato, em movimento.

> **Evite:** sombra forte em elementos parados. Se tudo flutua, nada se destaca.
