# Próximos passos (continuação do tema Escolar)

Arquivo de passagem de trabalho. Quem continuar (pessoa ou Claude) segue esta lista na ordem.
Apague este arquivo quando tudo estiver pronto e aprovado.

## Regras que valem sempre

- Trabalhar só na branch `staging`. `main` (produção) só muda depois que o Julio disser "aprovado" ou "pode publicar".
- Não mudar a estrutura do banco. Não apagar nem renomear campos salvos. Cuidar dos dados existentes.
- Nunca usar a chave secreta do Supabase; só a pública. Sem sobrenomes e sem fotos (LGPD).
- Toda afirmação nos textos com fonte; sem inventar dados.
- Testar a cada etapa; conferir se nada ficou desconectado.
- Commits terminam com as linhas de coautoria do Claude.

## Como rodar

```bash
npm ci
npx vite build --mode demo --outDir /tmp/demo
npx vite preview --outDir /tmp/demo --port 4173   # deixar rodando
python3 tests/e2e/<script>.py                      # Playwright (Chromium)
```

## Já feito (em staging)

1. Design system em camadas, temas Escolar (padrão), Revista e Sóbrio; quadros negros; leitor em revista; visão geral e modo apresentação.
2. Hover com movimento só em aparelhos com mouse.
3. Revisão de textos (UX writing) em todas as telas.
4. Correção de estouro horizontal de `<select>` longo no celular (`minmax(0, 1fr)` em `.stack`, `.field`, `.momento`, semanas).
5. Página do design system em `#ds` (sem login e pelo menu do perfil): índice, busca (`/`), "nesta página", anterior/próxima, aparência ao vivo, exemplos vivos. Textos em `docs/design-system/` (30 páginas).
6. Carregamento sob demanda: documento para imprimir, leitor em revista, apresentação e a página `#ds`.
7. Vidro por pseudo-elemento (`.vidro-atras`): menus de vidro desfocam a página; barra de etapas do celular não fica presa.
8. Contraste: laranja de Física, vermelho do Revista, lilás da IA do Sóbrio e borda dos campos ajustados (WCAG AA).
9. Salvamento imediato ao sair da aba (`visibilitychange` e `pagehide`).

## Falta fazer, na ordem

1. **Suíte de testes no repositório** `tests/e2e/regressao.py` (base: o roteiro de auditoria móvel usado antes):
   login e todas as telas em 360, 390, 768, 1024, 1366, 1440 e 2560 px sem estouro e sem erro de JS;
   arrastar com mouse e com toque (segurar 450 ms); quadro (Esc, voltar, ampliar, rolagem interna);
   "?" da Escolha não seleciona; revista (setas, teclado, deslizar); apresentação; avaliação; documento;
   página `#ds` (todas as páginas sem exemplo faltando, busca, aparência, gaveta no celular); "reduzir movimento"; 3 temas × 2 modos.
   Seletores atuais: quadro `.janela`, fechar `[aria-label="Fechar"]`, revista `.leitor`, apresentação `.apresentacao`, documento `button:has-text("Voltar ao sistema")`.
2. **Teste no motor do Safari (WebKitGTK)**: `tests/e2e/webkit_fumaca.py` com `/usr/bin/python3`, `gi` (WebKit2 4.1) e Xvfb: abrir login, `#ds`, `#conteudos`; capturar tela; conferir erros no console.
3. **Auditoria de usabilidade** com as 10 heurísticas de Nielsen e os princípios de Norman, com base no que os testes mostrarem; corrigir o que for simples.
4. **Escrever as páginas que faltam** em `docs/design-system/qualidade/`: `acessibilidade.md` (WCAG 2.2 AA: contraste medido, alvos 24 px, foco, teclado, leitores de tela, reduzir movimento, arrastar com alternativa), `usabilidade.md` (tabela da auditoria) e `testes.md` (como rodar, larguras, navegadores, script de tokens/contraste).
   Várias páginas já apontam para `../qualidade/testes.md` e `../qualidade/escrita.md`.
5. **Documentos do repositório**: `docs/design-system/README.md` (índice para o GitHub), `docs/arquitetura.md`, `docs/banco.md` (tabelas `docs`, `propostas`, `votos`; RLS; funções; salvamento automático; plano gratuito sem backup para baixar, com a recomendação da Supabase de exportar com `supabase db dump`; como exportar), e atualizar o `README.md` (link para `#ds` e para `docs/`).
   `padroes/dados.md` aponta para `../../banco.md`.
6. **Revisão final do código**: procurar peças desconectadas (`npx oxlint`, `tsc`), CSS sem uso, imports mortos.
7. **Publicar no stage e avisar o Julio** com o link https://juuliocesarp.github.io/planejamento-aula/stage/ e o pedido para conferir no iPhone (Safari) e no Firefox. Não mexer em `main` sem o "aprovado".

## Pendências que dependem do Julio

- Vídeo para o WhatsApp: formato e narração.
- Como instalar as skills do outro chat: opção a, b ou c.
- Cópia de segurança: botão "Baixar cópia dos dados" no menu ou tabela de histórico.
