---
titulo: Selos
ordem: 3
resumo: Pequenos rótulos que dizem a origem, o estado ou o tipo de algo, sem ser clicáveis.
---

# Selos

Selos informam; não são botões. Se algo pode ser clicado, use um [Botão](botao.md) ou uma ficha marcável.

<!-- exemplo: selos -->

| Selo | Classe ou componente | Quando aparece |
|---|---|---|
| Sugestão da IA | `<SeloOrigem origem="ia" />` | Conteúdo criado pela IA e ainda não editado |
| Editada por você | `<SeloOrigem origem="editado" />` | Conteúdo da IA que a pessoa mudou |
| Escolhido | `.chip` | A opção atual numa lista de cartões |
| Projeto | `.selo-bim` | O 3º bimestre, que é o do projeto |
| Usado na revista | `.selo-revista` | Conteúdo que vira matéria da revista |
| Aviso de calendário | `.chip.aviso-chip` | Feriado ou data que pode tirar uma aula da semana |

## Regras

- Um selo tem no máximo três palavras.
- A origem do conteúdo (IA ou pessoa) sempre aparece. Isso faz parte do compromisso de transparência do projeto com o uso de IA.
- Selo de aviso (`aviso-chip`) explica o motivo no `title` e, quando possível, no texto ao lado.

> **Evite:** criar um selo novo para cada situação. Se o texto couber num dos selos acima, use o que existe.
