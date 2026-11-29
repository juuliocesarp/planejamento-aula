---
titulo: Como contribuir
ordem: 3
resumo: Onde cada coisa mora no código, como criar um componente e o que conferir antes de pedir aprovação.
---

# Como contribuir

## Onde cada coisa mora

```text
src/
  design-system/          peças reutilizáveis, sem regra de negócio do planejamento
    estilos/              CSS por nível, em camadas (ver abaixo)
      tokens.css          valores que não mudam de tema (espaço, movimento, sombras, texturas)
      temas/              um arquivo por tema + padrao.css (valores de componente)
    atomos/               Botao, Avatar, DiscTag, Ima
    moleculas/            Escolha, Fontes, Barra, AvisoIA, VerSugestao…
    organismos/           Quadro, LeitorRevista, Apresentacao (+ sobDemanda.tsx)
    comportamentos/       camadas (Esc/voltar), foco preso, preferências de tema
    documentacao/         esta página (#ds): leitor de Markdown, índice, busca, exemplos
    index.ts              tudo o que é público sai daqui
  components/             peças do app com regra de negócio (editor de aula, votação)
  pages/                  uma tela por arquivo; estilos/ guarda o CSS de cada tela
  store/                  estado, salvamento automático e acesso ao banco
  data/                   conteúdo fixo: calendário, conteúdos, metodologias, fontes
docs/
  design-system/          os textos desta documentação
  arquitetura.md          visão geral técnica
  banco.md                banco de dados, backup e cuidados
tests/e2e/                utilitários dos testes de ponta a ponta (Playwright)
```

## Camadas do CSS

O CSS usa `@layer` para que a ordem dos arquivos, e não a especificidade, decida quem vence:

```css
@layer reset, tokens, temas, base, atomos, moleculas, organismos, paginas, utilitarios;
```

Uma regra de página sempre vence uma de átomo, sem `!important` e sem seletores cada vez mais longos. Todo arquivo de CSS começa abrindo a sua camada.

## Criar um componente

1. **Escolha o nível.** Faz uma coisa só? Átomo. Junta átomos para uma tarefa? Molécula. É um bloco com comportamento próprio (abre, fecha, navega)? Organismo.
2. **Crie o arquivo** em `src/design-system/<nível>/`. Comece com um comentário dizendo para que serve e como se comporta.
3. **Estilize só com tokens.** Cor, fonte, raio, sombra e duração vêm de variáveis. Se o tema precisar mudar a aparência, crie um token de componente em `temas/padrao.css` (ex.: `--btn-radius`) e redefina no tema.
4. **Exporte** em `src/design-system/index.ts`.
5. **Documente** em `docs/design-system/<grupo>/<nome>.md`. Se fizer sentido, crie um exemplo vivo em `documentacao/exemplos.tsx` e chame no texto com `<!-- exemplo: id -->`.
6. **Teste** como em [Testes](../qualidade/testes.md).

> **Nota:** componentes pesados que nem todo mundo abre (como o leitor em revista) entram por `organismos/sobDemanda.tsx`. Assim o código só é baixado quando alguém usa.

## Criar uma página de documentação

Crie um arquivo `.md` numa das pastas de `docs/design-system/`. Ele aparece sozinho no índice, na busca e na navegação de anterior e próxima. O cabeçalho define título, ordem e resumo:

```md
---
titulo: Botão
ordem: 1
resumo: Uma frase dizendo para que serve.
---
```

O leitor entende títulos, listas, tabelas, código, links e citações. Uma citação que começa com **Faça**, **Evite**, **Nota** ou **Atenção** vira um aviso colorido.

## Antes de pedir aprovação

- [ ] `npm run build` sem erros (inclui a checagem de tipos).
- [ ] Testes de ponta a ponta passando.
- [ ] Olhado em 360 px, 768 px, 1440 px e numa tela larga.
- [ ] Usável só com teclado; foco visível.
- [ ] Funciona com “reduzir movimento” ligado.
- [ ] Temas Escolar, Revista e Sóbrio, claro e escuro.
- [ ] Nenhuma cor, fonte ou raio fixo no componente.
- [ ] Textos revisados com o guia de [Escrita](../qualidade/escrita.md).

Tudo vai primeiro para o stage. O site oficial só muda depois do “aprovado”; o fluxo está no README do repositório.
