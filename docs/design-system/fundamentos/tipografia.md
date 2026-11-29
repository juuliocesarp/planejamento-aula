---
titulo: Tipografia
ordem: 2
resumo: Famílias de cada tema, a escala de tamanhos e quando usar letra de mão.
---

# Tipografia

<!-- exemplo: tipos -->

## Famílias por tema

| Papel | Token | Escolar | Revista | Sóbrio |
|---|---|---|---|---|
| Títulos | `--display` | Kalam | Fraunces | IBM Plex Sans |
| Texto | `--body` | Atkinson Hyperlegible | IBM Plex Sans | IBM Plex Sans |
| Letra de mão | `--font-hand` | Kalam | Fraunces | IBM Plex Sans |
| Números e código | `--mono` | IBM Plex Mono | IBM Plex Mono | IBM Plex Mono |

Todas as fontes vêm do próprio site (pacotes `@fontsource`), sem depender de serviço externo.

**Por que Atkinson Hyperlegible no tema Escolar?** Ela foi criada para o Braille Institute com foco em leitores com baixa visão: letras parecidas, como I, l e 1, têm formas bem diferentes ([Google Fonts](https://fonts.google.com/specimen/Atkinson+Hyperlegible/about)). A letra de mão já é informal; o texto precisa compensar com clareza.

## Escala

| Elemento | Tamanho | Observação |
|---|---|---|
| `h1` | `clamp(2rem, 4vw, 2.85rem)` no Escolar | Cresce com a tela |
| `h2` | 1,65rem no Escolar; 1,55rem nos outros | |
| `h3` | 1,25rem no Escolar; 1,15rem nos outros | |
| Texto | 16 px, entrelinha 1,55 | Base de todos os cálculos em `rem` |
| `.small` | 0,875rem | Apoio, legendas, metadados |
| `.num` | Mono com algarismos tabulares | Pontos, datas e contagens alinham em coluna |

## Regras

> **Faça:** use a letra de mão (Kalam) em títulos, botões e rótulos curtos, de até umas seis palavras.

> **Evite:** parágrafos em letra de mão. Ela cansa a leitura e perde nitidez em tamanho pequeno.

- Linhas de texto com até cerca de 70 caracteres (`--largura-texto` é 65ch).
- Títulos usam `text-wrap: balance`, para não sobrar uma palavra sozinha na última linha.
- Números que se comparam (pontos, minutos, datas) usam `.num`.
- Use maiúscula só no começo da frase e em nomes próprios, inclusive em botões e títulos.
