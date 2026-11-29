---
titulo: Campos e seleção
ordem: 2
resumo: Texto, lista, área de texto, caixas de marcar, opções e segmentos, com rótulo e dica no lugar certo.
---

# Campos e seleção

<!-- exemplo: campos -->

## Anatomia de um campo

```tsx
<label className="field">
  <span>Tema da aula</span>                      {/* rótulo: sempre visível */}
  <small className="muted">Dica opcional</small> {/* dica: logo abaixo do rótulo */}
  <input className="input" value={tema} onChange={…} />
</label>
```

- **Rótulo sempre visível**, acima do campo. O texto de exemplo dentro do campo (placeholder) some quando a pessoa digita e não substitui o rótulo.
- **A dica fica colada no campo que ela explica**, e não num parágrafo no topo da seção. Elementos próximos são lidos como um grupo.
- No tema Escolar, a área de texto é uma folha pautada.

| Classe | Elemento |
|---|---|
| `.input` | Texto, número |
| `.select` | Lista nativa (`<select>`) |
| `.textarea` | Texto longo; cresce só na vertical |
| `.field` | Agrupa rótulo, dica e campo |

## Marcar e escolher

<!-- exemplo: marcacao -->

| Peça | Use quando |
|---|---|
| Caixa de marcar | Uma opção que liga ou desliga, ou várias opções independentes |
| Opção (rádio) | Uma escolha entre poucas opções visíveis |
| Segmentos (`.seg`) | Uma escolha entre 2 a 4 opções curtas que mudam a tela na hora (duração da aula, tema, modo) |
| Ficha marcável (`.chip` com caixa) | Escolher conteúdos de uma lista curta |
| [Escolha](../moleculas/escolha.md) | Uma escolha entre muitas opções que precisam de explicação |

## Regras

> **Faça:** use o tipo certo de campo (`type="number"`, `inputMode="numeric"`) para o celular abrir o teclado certo.

> **Evite:** desativar um campo sem dizer por quê. Prefira “somente leitura” com um aviso, como na aula de outra disciplina.

- Bordas de campo usam `--campo-borda`, que tem pelo menos 3:1 de contraste com o fundo. Sem isso, a pessoa não vê onde clicar.
- Campos nunca passam da largura da tela: todos têm `max-width: 100%`.
- Salvamento é automático; não há botão “Salvar” nos formulários do planejamento. A exceção é a proposta da votação: ela só chega aos colegas quando a pessoa clica em “Enviar proposta”.
