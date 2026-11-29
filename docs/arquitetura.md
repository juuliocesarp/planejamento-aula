# Arquitetura

Visão técnica do sistema de planejamento da revista. Para o desenho da interface, veja o [design system](design-system/README.md).

## Pilha

| Parte | Tecnologia |
|---|---|
| Interface | React 19, TypeScript, Vite |
| Arrastar e soltar | `@dnd-kit/core` |
| Banco e login | Supabase (plano gratuito), com `@supabase/supabase-js` |
| Fontes | Pacotes `@fontsource` servidos pelo próprio site |
| Hospedagem | GitHub Pages |
| Testes | Playwright (Chromium) e WebKitGTK (motor do Safari) |

Não há servidor próprio: o site é estático e conversa direto com o Supabase, protegido por regras de acesso no banco (veja [Banco de dados](banco.md)).

## Ambientes

| Ambiente | Branch | Endereço | Dados |
|---|---|---|---|
| Produção | `main` | https://juuliocesarp.github.io/planejamento-aula/ | Supabase |
| Stage | `staging` | https://juuliocesarp.github.io/planejamento-aula/stage/ | Só no navegador de quem testa |
| Demonstração local | qualquer | `npx vite preview` | Só no navegador |

O stage é gerado com `--mode stage`, sem as chaves do Supabase, e guarda tudo no navegador com o prefixo `stage:` (`src/ambiente.ts`). Um push em `staging` dispara `.github/workflows/stage.yml`, que pede ao `deploy.yml` (na `main`) para publicar as duas versões juntas.

Fluxo: mudança em `staging` → teste no stage → “aprovado” → `git merge staging` na `main`.

## Pastas

```text
src/
  main.tsx            entrada: fontes, CSS global, provedor de estado
  App.tsx             roteamento por hash, topo, login, escolha da frente de Português
  ambiente.ts         stage ou produção; prefixo das chaves do navegador
  design-system/      peças reutilizáveis (ver docs/design-system)
  components/         editor de aula e votação (regra de negócio)
  pages/              uma tela por arquivo; estilos/ com o CSS de cada tela
  store/              estado, salvamento automático, acesso ao banco, progresso
  data/               calendário SEEDF 2026, conteúdos, metodologias, fontes, sugestões
tests/e2e/            regressão, fumaça no WebKit, contraste
docs/                 esta documentação
supabase/schema.sql   tabelas, regras de acesso e funções do banco
```

## Rotas

A navegação usa o hash do endereço, que funciona no GitHub Pages sem configuração de servidor:

| Hash | Tela |
|---|---|
| `#recorte` … `#documento` | As seis etapas do plano |
| `#visao` | Visão geral do projeto |
| `#ds` e `#ds/<pagina>/<secao>` | Documentação do design system (abre sem login) |

Janelas, menus e a revista não mudam o hash: entram na pilha de camadas (`design-system/comportamentos/camadas.ts`), que usa uma entrada no histórico para o botão voltar fechá-las.

## Estado e salvamento

`store/store.tsx` guarda tudo em memória e salva em lote 0,7 s depois da última mudança, ao esconder a aba e ao fechar a página. Se a gravação falhar, tenta de novo a cada 4 s sem perder o pendente. A cada 45 s, e ao voltar para a aba, busca o que os colegas mudaram, sem sobrescrever o que ainda está pendente localmente.

## Carregamento

O código inicial tem o necessário para o login e as etapas. São baixados só quando usados:

| Parte | Arquivo |
|---|---|
| Documento para imprimir | `pages/DocumentoImpressao.tsx` |
| Leitor em revista e ilustrações | `design-system/organismos/LeitorRevista.tsx` |
| Modo apresentação | `design-system/organismos/Apresentacao.tsx` |
| Documentação do design system | `design-system/documentacao/` |

**Melhoria possível:** carregar o cliente do Supabase sob demanda reduziria o código inicial. Não foi feito porque mexe no caminho dos dados de produção e não pode ser testado fora dela.

## Segurança

- Só a chave pública do Supabase vai para o site. A chave secreta nunca entra no código.
- As regras de acesso (RLS) ficam no banco: sem login, nada é lido nem gravado.
- A votação é anônima pelas funções do banco, que nunca devolvem o autor de uma proposta. Ela não é à prova de fraude, e isso é aceito para o protótipo.
- Sem dados pessoais: só primeiro nome, sem fotos. A senha única é uma barreira simbólica.
