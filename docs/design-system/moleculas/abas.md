---
titulo: Abas e segmentos
ordem: 2
resumo: Trocar de vista dentro da mesma tela, sem sair dela.
---

# Abas e segmentos

<!-- exemplo: abas -->

| Peça | Classe | Use para |
|---|---|---|
| Abas | `.tabs` + `.tab` | Partes de um mesmo assunto (minha proposta, propostas dos colegas, resultado) |
| Abas de bimestre | `.bim-tabs` + `.bim-tab` | Trocar o bimestre mostrado; cada aba mostra datas e semanas |
| Segmentos | `.seg` | 2 a 4 opções curtas que mudam a vista na hora (Tabela ou Semana a semana; Claro ou Escuro) |

## Regras

- A aba atual é marcada com `aria-selected="true"` (abas) ou `aria-pressed="true"` (abas de bimestre e segmentos). O estilo lê esses atributos; não crie classes como `.ativa`.
- O 3º bimestre leva o selo **Projeto**, e os outros ficam um pouco apagados até serem escolhidos: ele é o foco do trabalho.
- Rótulos de aba são substantivos curtos. Um número entre parênteses pode indicar quantidade: “Propostas dos colegas (3)”.

> **Faça:** use segmentos quando as opções forem do mesmo tipo e a troca for instantânea.

> **Evite:** abas para passos de um processo. Passos têm ordem; use a [navegação por etapas](../organismos/navegacao.md).
