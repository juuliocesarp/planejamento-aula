---
titulo: Botão
ordem: 1
resumo: Sete variantes, dois tamanhos e como escolher o rótulo. No tema Escolar, parece feito de canetão.
---

# Botão

Dispara uma ação. Para ir a outra tela, use um link (`<a>`), mesmo que ele tenha a aparência de botão.

<!-- exemplo: botoes -->

## Variantes

| Variante | Quando usar | Exemplo de rótulo |
|---|---|---|
| `primario` | A ação principal da área. Uma por área. | Salvar aula, Continuar para objetivos |
| `padrao` | Ações comuns | Ver detalhes, Mudar de semana… |
| `discreto` | Ações secundárias perto da principal, fechar | Cancelar, Fechar |
| `ia` | Pedir algo à IA | ✦ Sugerir aulas da semana |
| `ia-forte` | A ação de IA mais ampla da tela | ✦ IA: sugerir tudo do 3º bimestre |
| `perigo` | Abre uma confirmação de algo que apaga | Limpar… |
| `perigo-forte` | Confirma que vai apagar | Limpar tudo (todos os bimestres) |

## Tamanhos

| Tamanho | Altura mínima | Onde |
|---|---|---|
| `m` (padrão) | 2,5rem (40 px) | Ações principais |
| `p` | 2,1rem (≈34 px) | Listas, barras de ferramentas, cartões |

Os dois passam do mínimo de 24 × 24 px da WCAG 2.2 para alvos de toque ([W3C, 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum)).

## Rótulo

- **Verbo e objeto.** “Salvar aula”, não “OK” nem “Enviar”.
- **O mesmo nome do começo ao fim.** Se o botão diz “Devolver para a estante”, o aviso diz “Conteúdo devolvido para a estante”.
- **Reticências (…)** quando o botão abre uma escolha ou confirmação antes de agir: “Limpar…”, “Colocar no calendário…”.
- **✦ no começo** de toda ação feita pela IA.

> **Faça:** “Trocar e apagar aulas” num botão que apaga.

> **Evite:** “Sim” e “Não” numa confirmação. A pessoa precisa reler a pergunta para saber o que cada um faz.

## Estados

| Estado | Aparência |
|---|---|
| Normal | Conforme a variante |
| Mouse em cima | Borda mais forte; no Escolar, o traço se redesenha e o botão se inclina de leve (só com mouse) |
| Pressionado | Desce 1 px |
| Foco pelo teclado | Contorno de 3 px na cor `--focus` |
| Desativado | 50% de opacidade e cursor de bloqueado. Diga perto do botão por que ele está desativado. |

## No código

```tsx
import { Botao } from '../design-system';

<Botao variante="primario" onClick={salvar}>Salvar aula</Botao>
<Botao variante="ia" tamanho="p" onClick={sugerir}>✦ Sugerir aulas</Botao>
```

| Propriedade | Tipo | Padrão | Descrição |
|---|---|---|---|
| `variante` | `'padrao' \| 'primario' \| 'discreto' \| 'ia' \| 'ia-forte' \| 'perigo' \| 'perigo-forte'` | `'padrao'` | Aparência e peso da ação |
| `tamanho` | `'m' \| 'p'` | `'m'` | `p` para listas e barras |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Só use `submit` dentro de formulário |
| demais | atributos de `<button>` | | `onClick`, `disabled`, `aria-*`… |

As classes `.btn`, `.primary`, `.ghost`, `.ia`, `.forte`, `.perigo`, `.perigo-forte` e `.sm` continuam valendo em HTML puro e em links com aparência de botão.

## Acessibilidade

- Botão só com ícone precisa de `aria-label` (“Remover objetivo 2”).
- Botões que abrem e fecham algo informam o estado com `aria-expanded`.
- Botões de alternância (como os segmentos) usam `aria-pressed`.
