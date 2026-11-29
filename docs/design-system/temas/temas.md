---
titulo: Como os temas funcionam
ordem: 1
resumo: Atributos no html, camadas de tokens e o passo a passo para criar um tema novo sem mexer nos componentes.
---

# Como os temas funcionam

Um tema é um conjunto de valores para os tokens. Os componentes nunca sabem qual tema está ativo: eles leem `var(--ink)`, `var(--btn-radius)` e assim por diante.

## Três atributos no `<html>`

| Atributo | Valores | Quem define |
|---|---|---|
| `data-theme` | `escolar` (padrão), `revista`, `sobrio` | A pessoa, no menu do perfil ou em “Aparência” aqui |
| `data-mode` | `light`, `dark` | A pessoa; na primeira visita, segue o aparelho |
| `data-disc` | `fis`, `geo`, `his`, `red`, `gl` | O sistema, pela disciplina de quem entrou |

A escolha fica salva no navegador (`tema-v2` e `revista-modo`; no stage, com o prefixo `stage:`). O hook `usePreferenciasVisuais` cuida disso.

## Os temas

| Tema | Ideia | Títulos e texto | Destaque |
|---|---|---|---|
| **Escolar** | Uma sala de aula: parede, quadro branco, canetão, quadro negro | Kalam e Atkinson Hyperlegible | Azul de canetão |
| **Revista** | O visual editorial do projeto, com o gradiente térmico | Fraunces e IBM Plex Sans | Azul e laranja do gradiente |
| **Sóbrio** | Cinzas neutros, sem metáfora | IBM Plex Sans | A cor da disciplina de quem entrou |

Os três têm modo claro e escuro. Experimente em “Aparência”, no topo desta página.

## Valores de cada tema

Alguns tokens, como o navegador calcula em cada tema (modo claro):

| Token | Escolar | Revista | Sóbrio |
|---|---|---|---|
| `--room` | `#dde2dc` | `#eceef0` | `#f1f2f4` |
| `--surface` | `#ffffff` | `#f9fafb` | `#fbfbfc` |
| `--ink` | `#24272e` | `#14213a` | `#2e3035` |
| `--focus` | `#1d4fb8` | `#2b3fbf` | `#5b6170` (cinza; vira a cor da disciplina) |
| `--r-lg` | 12px | 14px | 10px |
| `--btn-radius` | desenhado à mão | 999px (pílula) | 999px (pílula) |
| `--btn-primario-bg` | azul de canetão | `--ink` | cor de destaque |

## Arquivos

```text
estilos/
  tokens.css          valores fixos (espaço, movimento, sombras, texturas)
  temas/
    padrao.css        valores de componente que valem se o tema não mudar nada
    revista.css       também é a base de :root (fallback)
    sobrio.css
    escolar.css
```

A ordem de importação em `estilos/index.css` importa: `padrao.css` vem antes dos temas, para que eles possam redefinir qualquer valor.

## Criar um tema novo

1. Copie `temas/sobrio.css` para `temas/<id>.css` e troque o seletor para `[data-theme='<id>']`.
2. Defina os tokens semânticos nos dois modos: `[data-theme='<id>'][data-mode='light']` e `[data-mode='dark']`.
3. Se o tema muda a forma de uma peça, redefina os tokens de componente (`--btn-*`, `--campo-*`, `--cartao-*`, `--janela-*`).
4. Importe o arquivo em `estilos/index.css`, depois de `padrao.css`.
5. Registre em `src/design-system/temas.ts` (id, nome e uma frase de descrição).
6. Confira o contraste dos pares da página [Cores](../fundamentos/cores.md).

Nenhum componente precisa mudar. Se precisar, falta um token: crie-o em `padrao.css`.

> **Nota:** regras que só existem num tema (como a moldura de madeira do quadro negro) ficam no CSS do componente, com o seletor `[data-theme='escolar']`. Elas mudam a aparência, nunca o comportamento.
