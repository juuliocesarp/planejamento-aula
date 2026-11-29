---
titulo: Acessibilidade
ordem: 2
resumo: O que o sistema faz para funcionar com teclado, leitor de tela, baixa visão, toque e menos movimento, segundo a WCAG 2.2 AA.
---

# Acessibilidade

A meta é a WCAG 2.2 no nível AA, a referência usada na maior parte dos sites públicos ([W3C, o que há de novo na 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)).

## Visão

| Requisito | Como atendemos |
|---|---|
| Contraste de texto 4,5:1 (1.4.3) | Pares medidos em todos os temas e modos; veja a tabela em [Cores](../fundamentos/cores.md) |
| Contraste de controles 3:1 (1.4.11) | Borda dos campos com `--campo-borda`; caixas de marcar com borda `--ink-2` |
| Não depender só da cor (1.4.1) | Disciplina sempre com nome; IA sempre com selo escrito; erro com texto |
| Texto legível | Atkinson Hyperlegible no tema Escolar; corpo com 16 px; letra de mão só em títulos curtos |
| Zoom de 200% (1.4.4) | Num notebook de 1366 px, o zoom de 200% equivale a uma tela de 683 px, faixa coberta pelos testes de 390 a 768 px |

## Teclado

- Tudo que se clica também funciona com Tab, Enter e Espaço.
- O foco aparece sempre: contorno de 3 px na cor `--focus` (`:focus-visible`).
- Quadros, revista e gaveta prendem o foco enquanto abertos e devolvem ao fechar.
- Esc fecha a camada de cima.
- Atalhos: setas e Home/End na revista e na apresentação; `/` ou `Ctrl K` para buscar nesta documentação.
- “Pular para o conteúdo” é o primeiro item focável desta documentação.

## Leitores de tela

| Situação | Como é anunciado |
|---|---|
| Quadro | `role="dialog"`, `aria-modal` e o título |
| Página da revista | Região `aria-live` com a matéria atual |
| Slide | `aria-roledescription="slide"` e “3 de 13: Semana 2” |
| Aviso rápido | `role="status"` |
| Erros e confirmações | `role="alert"` |
| Estado do salvamento | `role="status"` no topo |
| Etapa atual | `aria-current="step"` |
| Barras de progresso | `role="meter"` com valor e máximo |
| Botões só com ícone | `aria-label` (“Fechar”, “Remover objetivo 2”) |

Elementos decorativos (avatar, ímã, texturas, ícones ao lado de texto) usam `aria-hidden`.

## Toque

- Alvos com pelo menos 24 × 24 px (2.5.8). Botões têm 34 a 40 px de altura; o ✕ das fichas ganhou área de toque de 24 px.
- Arrastar sempre tem alternativa por botão (2.5.7). Veja [Arrastar e soltar](../padroes/arrastar-e-soltar.md).
- Arrastar com o dedo exige segurar 250 ms, para não confundir com rolar a página.
- No celular, a navegação principal fica embaixo, ao alcance do polegar.

## Movimento

- Com “reduzir movimento” ligado, as animações caem para quase zero e os quadros fecham na hora.
- Efeitos de hover só existem em aparelhos com mouse.
- Nada pisca, e nada se move sozinho por mais de 5 segundos.

## Como testamos

A suíte em `tests/e2e/regressao.py` confere foco entrando e voltando dos quadros, Esc e voltar, reduzir movimento e estouro horizontal em sete larguras de tela. O contraste é recalculado pelo script de tokens descrito em [Testes](testes.md).

> **Atenção:** testes automáticos não substituem gente. Antes de uma entrega importante, vale usar o sistema com o leitor de tela do celular (VoiceOver no iPhone, TalkBack no Android) e só com o teclado.
