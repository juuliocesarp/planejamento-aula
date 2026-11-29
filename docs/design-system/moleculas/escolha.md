---
titulo: Escolha
ordem: 1
resumo: Lista de opções com um “?” em cada item que abre a explicação em revista, sem selecionar nada.
---

# Escolha

Use quando a pessoa precisa escolher entre muitas opções e pode não conhecer todas, como as metodologias e as formas de avaliação.

<!-- exemplo: escolha -->

## Como funciona

- Cada opção tem nome, uma linha de detalhe opcional e um botão **?**.
- O **?** abre a explicação da opção no [leitor em revista](../organismos/leitor-revista.md). **Não seleciona** a opção.
- Ao fechar a revista, a lista continua aberta no mesmo lugar.
- **📖 Folhear a revista**, no topo da lista, abre a edição inteira, para comparar.
- No celular (até 640 px), a lista vira uma folha que sobe de baixo, com alvos maiores.

Isso resolve um problema real relatado por quem usava: tocar para entender uma opção acabava escolhendo a opção.

## Teclado

| Tecla | Ação |
|---|---|
| ↓ no campo fechado | Abre a lista |
| ↓ ↑ | Anda pelas opções |
| Home, End | Primeira e última opção |
| Enter ou Espaço | Escolhe a opção em foco |
| Tab | Vai para o “?” da opção |
| Esc | Fecha a lista (ou só a revista, se ela estiver aberta) |

## No código

```tsx
<Escolha
  rotulo="Metodologia"
  revista="metodologias"
  valor={aula.metodologia}
  opcoes={METODOLOGIAS.map((m) => ({ id: m.id, nome: m.nome, detalhe: m.matriz }))}
  ajudas={AJUDA_METODOLOGIA}
  onEscolher={trocarMetodologia}
/>
```

| Propriedade | Tipo | Descrição |
|---|---|---|
| `rotulo` | `string` | Nome lido por leitores de tela |
| `valor` | `string` | Id da opção escolhida (`''` se nenhuma) |
| `opcoes` | `{ id, nome, detalhe? }[]` | As opções |
| `ajudas` | `Record<string, Ajuda>` | Explicação de cada opção, por id |
| `revista` | `'metodologias' \| 'avaliacao'` | Qual edição o “?” abre |
| `onEscolher` | `(id) => void` | Chamado ao escolher |
| `placeholder` | `string` | Texto quando nada foi escolhido |
| `disabled` | `boolean` | Somente leitura |

> **Faça:** escreva a linha de detalhe como uma característica que ajuda a decidir (a matriz pedagógica, como “Crítico-libertadora”), não como repetição do nome.

> **Evite:** usar Escolha para listas curtas e óbvias (sim/não, bimestre). Para isso, use segmentos ou um `<select>`.
