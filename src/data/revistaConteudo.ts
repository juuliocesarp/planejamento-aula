/**
 * Conteúdo editorial extra da "Revista do Professor".
 *
 * Complementa metodologias.ts e ajudas.ts com o que torna cada matéria uma
 * matéria de revista: abertura, frase em destaque, uma cena de sala de aula,
 * dicas e armadilhas. As cenas, os instrumentos e os exemplos são ilustrações
 * escritas pela IA para o projeto "Energia, Trabalho e Território" e aparecem
 * marcados como tal; a base teórica de cada matéria está nas fontes indicadas
 * em ajudas.ts.
 */

export interface Fala {
  quem: string;
  fala: string;
}

export interface ExtraMetodologia {
  abertura: string;
  destaque: string;
  cena: Fala[];
  dicas: string[];
  armadilhas: string[];
}

export interface ExtraAvaliacao {
  abertura: string;
  destaque: string;
  /** Como aplicar, em etapas. */
  passos: { titulo: string; desc: string }[];
  /** Um pedaço do instrumento pronto para usar (questão, critério, ficha). */
  instrumento: { titulo: string; itens: string[] };
  dicas: string[];
  armadilhas: string[];
}

export const EXTRA_METODOLOGIA: Record<string, ExtraMetodologia> = {
  expositiva: {
    abertura: 'A aula expositiva não morreu: ela mudou de forma. Na versão dialogada, o professor explica, mas a turma pensa em voz alta o tempo todo.',
    destaque: 'O quadro começa com as hipóteses da turma e termina mostrando quais delas sobreviveram.',
    cena: [
      { quem: 'Professor', fala: 'O que muda numa cidade quando chega uma fábrica?' },
      { quem: 'Aluna', fala: 'Chega gente procurando emprego… e o trânsito piora.' },
      { quem: 'Professor', fala: 'Vou anotar. No fim da aula a gente volta aqui para ver se vocês acertaram.' },
    ],
    dicas: ['Blocos de explicação de até 10 minutos, separados por uma pergunta.', 'Peça exemplos do bairro antes de dar os do livro.', 'Deixe as hipóteses no canto do quadro até a síntese.'],
    armadilhas: ['Fazer perguntas e responder você mesmo.', 'Pular a síntese por falta de tempo: é ela que fecha o raciocínio.'],
  },
  freire: {
    abertura: 'No Círculo de Cultura não há fileiras nem dono da palavra. A aula nasce de uma situação que os alunos vivem e termina em perguntas que eles mesmos querem responder.',
    destaque: 'O tema gerador não é escolhido pelo professor sozinho: ele aparece na conversa com a turma.',
    cena: [
      { quem: 'Professora', fala: 'Esta é a conta de luz de uma família de Ceilândia. O que vocês veem aqui?' },
      { quem: 'Aluno', fala: 'A bandeira vermelha. Lá em casa minha mãe reclama dela todo mês.' },
      { quem: 'Professora', fala: 'Então essa é a nossa pergunta: por que a bandeira fica vermelha?' },
    ],
    dicas: ['Cadeiras em roda, com o professor sentado no mesmo nível.', 'Use um objeto real: conta, foto, manchete do DF.', 'Registre as palavras da turma no quadro, do jeito que foram ditas.'],
    armadilhas: ['Transformar a roda numa aula expositiva sentada em círculo.', 'Ficar só no relato e não chegar ao conhecimento científico.'],
  },
  phc: {
    abertura: 'A Pedagogia Histórico-Crítica parte da vida social, mergulha no conhecimento acumulado pela humanidade e volta à realidade com um olhar mais crítico.',
    destaque: 'O aluno termina a aula olhando para a mesma realidade, mas enxergando mais coisas nela.',
    cena: [
      { quem: 'Professor', fala: 'Quantas horas por dia trabalham as pessoas da sua família?' },
      { quem: 'Aluna', fala: 'Meu pai faz entrega por aplicativo. Às vezes doze horas.' },
      { quem: 'Professor', fala: 'Em 1880, muitos operários faziam doze ou mais. Vamos estudar como isso mudou e por quê.' },
    ],
    dicas: ['Escreva os cinco passos no canto do quadro e marque onde a aula está.', 'Na instrumentalização, use fontes históricas, não só o resumo do livro.', 'Peça a catarse por escrito: um parágrafo curto basta.'],
    armadilhas: ['Gastar a aula toda na prática social inicial.', 'Esquecer a prática social final, que dá sentido ao estudo.'],
  },
  peer: {
    abertura: 'Criada por Eric Mazur em Harvard, a Instrução pelos Pares aposta numa ideia simples: quem acabou de entender explica melhor do que quem sabe há anos.',
    destaque: 'Se metade da turma acertou, a melhor explicação está na carteira ao lado.',
    cena: [
      { quem: 'Professor', fala: 'Votem: um motor pode transformar todo o calor em trabalho? A, sim; B, não; C, depende.' },
      { quem: 'Aluno', fala: 'Votei A. Se o motor for bom, não perde nada.' },
      { quem: 'Aluna', fala: 'Mas o escapamento esquenta. Esse calor foi para onde?' },
    ],
    dicas: ['Cartões de A a D resolvem; não precisa de celular.', 'Conte os votos rápido e só diga a resposta depois da segunda votação.', 'Junte em dupla quem votou diferente.'],
    armadilhas: ['Perguntas de decorar: o teste precisa ser conceitual.', 'Abrir a discussão quando quase todos já acertaram.'],
  },
  tbl: {
    abertura: 'Na Aprendizagem Baseada em Equipes, o estudo começa antes da aula. Em sala, a equipe testa o que sabe, discute e aplica o conteúdo num problema maior.',
    destaque: 'O teste em equipe transforma a dúvida de um na explicação de outro.',
    cena: [
      { quem: 'Aluno', fala: 'Eu marquei fordismo na questão 3, mas a linha de produção não é do taylorismo?' },
      { quem: 'Aluna', fala: 'O texto dizia que a esteira veio com Ford. Taylor cronometrava as tarefas.' },
      { quem: 'Professora', fala: 'Raspem o cartão e confiram. Depois, quero que me expliquem a diferença.' },
    ],
    dicas: ['Material prévio curto: um texto de duas páginas ou um vídeo de 8 minutos.', 'Equipes fixas durante o bimestre.', 'A aplicação deve exigir uma decisão, não só uma resposta.'],
    armadilhas: ['Pular o teste individual: ele garante que cada um estudou.', 'Esclarecer tudo de novo, em vez de só as questões com mais erro.'],
  },
  abp: {
    abertura: 'Na Aprendizagem Baseada em Projetos, a turma trabalha semanas para entregar algo real. Na revista, o produto é a própria edição que vai para a Mostra.',
    destaque: 'O professor deixa de ser a fonte de todas as respostas e passa a ser o editor-chefe.',
    cena: [
      { quem: 'Professora', fala: 'Faltam três semanas para a Mostra. O que o núcleo de vocês ainda não tem?' },
      { quem: 'Aluno', fala: 'A entrevista com o técnico da Neoenergia. Ninguém respondeu o e-mail.' },
      { quem: 'Professora', fala: 'Qual é o plano B? Anotem no caderno de bordo e me mostrem antes de sair.' },
    ],
    dicas: ['Retome a pergunta motriz em toda aula.', 'Checkpoint escrito no fim de cada encontro.', 'Cada integrante com um papel definido.'],
    armadilhas: ['Deixar tudo para a última semana.', 'Avaliar só o produto final, sem olhar o processo.'],
  },
  pbl: {
    abertura: 'Na Aprendizagem Baseada em Problemas, o conteúdo chega por causa de uma pergunta difícil. Primeiro a turma descobre o que não sabe; depois vai atrás.',
    destaque: 'A lista do que precisamos pesquisar vale tanto quanto a resposta.',
    cena: [
      { quem: 'Professor', fala: 'Problema: o reservatório do Descoberto baixou e a conta de luz subiu. Como as duas coisas se ligam?' },
      { quem: 'Aluna', fala: 'A água é da Caesb. A luz não vem de outro lugar?' },
      { quem: 'Professor', fala: 'Ótimo, isso é uma lacuna. Anotem: de onde vem a energia do DF?' },
    ],
    dicas: ['Escreva o problema como uma situação, não como uma pergunta de livro.', 'Separe a cartolina em três colunas: sabemos, hipóteses, precisamos saber.', 'Indique fontes confiáveis para a pesquisa.'],
    armadilhas: ['Problema fechado, com uma resposta só.', 'Pesquisa sem rumo: limite as fontes e o tempo.'],
  },
  invertida: {
    abertura: 'Na sala de aula invertida, a explicação vai para casa e a prática vem para a sala, onde o professor está perto para ajudar.',
    destaque: 'O tempo mais precioso da aula fica para o que o aluno não consegue fazer sozinho.',
    cena: [
      { quem: 'Professora', fala: 'Quem assistiu ao vídeo sobre efeito estufa? Levantem a mão e me digam uma palavra dele.' },
      { quem: 'Aluno', fala: 'Metano. Eu não sabia que boi soltava isso.' },
      { quem: 'Professora', fala: 'Então hoje vamos medir: quanto gás cada fonte de energia emite?' },
    ],
    dicas: ['Material prévio de no máximo 10 minutos.', 'Comece a aula verificando o estudo, sem dar nota.', 'Tenha uma versão impressa para quem não tem internet em casa.'],
    armadilhas: ['Repetir em sala o que estava no vídeo.', 'Desistir na primeira vez que poucos estudarem.'],
  },
  estacoes: {
    abertura: 'Na rotação por estações, a sala vira um circuito. Cada grupo passa por propostas diferentes e o professor fica fixo numa delas, conversando de perto.',
    destaque: 'Três formas de aprender o mesmo conteúdo na mesma aula.',
    cena: [
      { quem: 'Professor', fala: 'Treze minutos em cada mesa. Quando tocar o sino, girem no sentido do relógio.' },
      { quem: 'Aluna', fala: 'Na mesa do experimento, a gente pode mexer no ventilador?' },
      { quem: 'Professor', fala: 'Pode. E anotem quantos LEDs acendem com cada velocidade.' },
    ],
    dicas: ['Estações independentes: a ordem não pode importar.', 'Roteiro escrito em cada mesa.', 'Use um sinal claro para trocar (sino, música, cronômetro projetado).'],
    armadilhas: ['Estações com tempos muito diferentes.', 'Esquecer o fechamento coletivo.'],
  },
  caso: {
    abertura: 'O estudo de caso coloca a turma diante de uma situação real, com dados, pessoas e interesses em conflito, e pede uma decisão.',
    destaque: 'Não existe a resposta certa; existe a decisão mais bem defendida.',
    cena: [
      { quem: 'Professora', fala: 'Caso: uma cidade precisa escolher entre uma termelétrica barata e um parque solar caro. Vocês são a prefeitura.' },
      { quem: 'Aluno', fala: 'Mas a termelétrica gera emprego já.' },
      { quem: 'Aluna', fala: 'E a conta da poluição, quem paga?' },
    ],
    dicas: ['Caso com dados de verdade, de fonte citada.', 'Roteiro de análise: atores, causas, consequências, alternativas.', 'Peça que cada grupo apresente também o melhor argumento contrário.'],
    armadilhas: ['Caso longo demais para ler em aula.', 'Aceitar opinião sem argumento.'],
  },
  debate: {
    abertura: 'O debate regrado organiza a discordância: cada lado tem tempo, vez e obrigação de responder ao argumento do outro.',
    destaque: 'Ganha quem responde melhor ao outro lado, não quem fala mais alto.',
    cena: [
      { quem: 'Mediadora', fala: 'Tema: o Brasil deve ampliar as usinas nucleares? Lado A, três minutos.' },
      { quem: 'Aluno (lado A)', fala: 'A nuclear não emite gás de efeito estufa e não depende de chuva.' },
      { quem: 'Aluna (lado B)', fala: 'Réplica: e o lixo radioativo de Angra, vai para onde?' },
    ],
    dicas: ['Sorteie os lados: defender o que não se acredita treina argumentação.', 'Um aluno cronometra, outro anota os argumentos no quadro.', 'Exija ao menos uma evidência por fala.'],
    armadilhas: ['Deixar virar briga pessoal.', 'Encerrar sem a síntese dos argumentos mais fortes.'],
  },
  experimento: {
    abertura: 'No ensino por investigação, o experimento não serve para confirmar o que o livro diz: ele começa com uma pergunta e termina com uma conclusão tirada dos dados.',
    destaque: 'A hipótese errada também ensina, desde que fique registrada.',
    cena: [
      { quem: 'Professora', fala: 'Pergunta: a água esquenta mais rápido no fogareiro ou ao sol do meio-dia?' },
      { quem: 'Aluno', fala: 'No fogareiro, claro. Mas quanto mais rápido?' },
      { quem: 'Professora', fala: 'Isso é uma hipótese. Escrevam antes de medir.' },
    ],
    dicas: ['A pergunta deve ter resposta que se possa medir.', 'Uma tabela pronta no caderno de bordo ajuda a coletar.', 'Compare os resultados dos grupos no quadro.'],
    armadilhas: ['Dar o roteiro com o resultado esperado.', 'Pular a análise: sem ela, é só uma atividade prática.'],
  },
  oficina: {
    abertura: 'Na oficina de produção textual, o texto é escrito em etapas, como numa redação de verdade: planejar, rascunhar, revisar e reescrever.',
    destaque: 'Ninguém publica a primeira versão. Nem os jornalistas.',
    cena: [
      { quem: 'Professora', fala: 'Antes de escrever: qual é a pergunta que a sua reportagem responde?' },
      { quem: 'Aluno', fala: 'Por que o DF fica tão quente em setembro?' },
      { quem: 'Professora', fala: 'Ótimo. Agora três fontes e um entrevistado. Escrevam no roteiro.' },
    ],
    dicas: ['Ficha do gênero à vista durante toda a aula.', 'Revisão com roteiro de no máximo cinco itens.', 'Guarde todas as versões no portfólio.'],
    armadilhas: ['Corrigir só ortografia e ignorar a estrutura.', 'Revisão sem tempo de reescrita.'],
  },
  gamificacao: {
    abertura: 'Gamificar é usar elementos de jogo (missões, regras, pontos, retorno imediato) para dar ritmo e propósito a uma atividade de aprendizagem.',
    destaque: 'O ponto é o retorno imediato, não o prêmio.',
    cena: [
      { quem: 'Professor', fala: 'Missão 2: vocês são a operadora do sistema elétrico e choveu pouco. Qual usina ligam primeiro?' },
      { quem: 'Aluna', fala: 'A térmica, que não depende de chuva.' },
      { quem: 'Professor', fala: 'Liguem e confiram a carta: o que acontece com a bandeira tarifária?' },
    ],
    dicas: ['Uma narrativa curta liga as missões.', 'Retorno a cada missão, não só no final.', 'Reflexão final: o que o jogo ensinou?'],
    armadilhas: ['Competição que expõe quem erra.', 'Pontos sem relação com aprender.'],
  },
  seminario: {
    abertura: 'No seminário, os alunos pesquisam e ensinam a turma. Bem conduzido, ele desenvolve pesquisa, organização e fala em público ao mesmo tempo.',
    destaque: 'A arguição é a parte mais importante: é ali que se vê quem entendeu.',
    cena: [
      { quem: 'Aluna', fala: 'A eólica já é a segunda fonte de eletricidade do Brasil, segundo o Balanço Energético Nacional.' },
      { quem: 'Colega', fala: 'E por que quase toda fica no Nordeste?' },
      { quem: 'Professor', fala: 'Boa pergunta. Grupo, vocês têm um minuto.' },
    ],
    dicas: ['Tempo fixo e visível para cada grupo.', 'Cada integrante fala uma parte.', 'A turma prepara ao menos uma pergunta por apresentação.'],
    armadilhas: ['Ler slides com texto demais.', 'Dividir a nota igualmente sem ver a participação de cada um.'],
  },
};

export const EXTRA_AVALIACAO: Record<string, ExtraAvaliacao> = {
  objetiva: {
    abertura: 'A prova objetiva é rápida de corrigir e cobre muito conteúdo. O desafio é fazer questões que exijam pensar, não só lembrar.',
    destaque: 'Uma boa alternativa errada mostra um erro comum de raciocínio.',
    passos: [
      { titulo: 'Escolha o que medir', desc: 'Liste os conteúdos e o tipo de pensamento esperado (lembrar, aplicar, analisar).' },
      { titulo: 'Escreva as questões', desc: 'Situação-problema, comando claro e alternativas do mesmo tamanho.' },
      { titulo: 'Analise os erros', desc: 'Conte quais alternativas erradas foram mais marcadas e retome esses pontos.' },
    ],
    instrumento: {
      titulo: 'Questão de exemplo',
      itens: ['Em 2021, a falta de chuva fez o Brasil ligar mais termelétricas. Uma consequência direta foi:', 'a) queda no preço da energia', 'b) bandeira tarifária mais cara', 'c) fim das hidrelétricas', 'd) redução das emissões de CO₂'],
    },
    dicas: ['Alternativas erradas plausíveis, baseadas em erros reais da turma.', 'Evite "todas as anteriores" e pegadinhas.'],
    armadilhas: ['Medir só memória.', 'Não devolver a análise dos erros para a turma.'],
  },
  dissertativa: {
    abertura: 'Na prova dissertativa, o aluno mostra como chegou à resposta. É o melhor jeito de ver o raciocínio, desde que os critérios estejam claros antes.',
    destaque: 'Sem critério definido antes, a correção vira opinião.',
    passos: [
      { titulo: 'Escreva o comando', desc: 'Verbo claro (explique, compare, justifique) e o que deve aparecer na resposta.' },
      { titulo: 'Defina a resposta esperada', desc: 'Liste os elementos que valem ponto antes de corrigir.' },
      { titulo: 'Corrija por critério', desc: 'Uma questão de cada vez em todas as provas, para manter o padrão.' },
    ],
    instrumento: {
      titulo: 'Critérios de uma questão (2 pontos)',
      itens: ['Cita a dependência das hidrelétricas (0,5)', 'Explica o acionamento das termelétricas (0,5)', 'Liga ao aumento da bandeira tarifária (0,5)', 'Usa o conceito de matriz energética (0,5)'],
    },
    dicas: ['Corrija sem olhar o nome do aluno.', 'Devolva com um comentário, não só com a nota.'],
    armadilhas: ['Comando vago, como "fale sobre".', 'Mudar o critério no meio da correção.'],
  },
  duasfases: {
    abertura: 'O teste em duas fases dá ao aluno uma segunda chance de olhar para a própria prova. A nota continua existindo, mas o erro vira material de estudo.',
    destaque: 'A segunda fase ensina o que a primeira só mediu.',
    passos: [
      { titulo: '1ª fase', desc: 'Prova em sala, individual, com tempo limitado. O professor não corrige ainda.' },
      { titulo: '2ª fase', desc: 'A prova volta ao aluno, que revisa com caderno e mais tempo, em outra cor de caneta.' },
      { titulo: 'Nota', desc: 'As duas fases contam, com peso definido antes (por exemplo, 60% e 40%).' },
    ],
    instrumento: {
      titulo: 'Combinado com a turma',
      itens: ['1ª fase: 40 min, sem consulta, caneta azul', '2ª fase: em casa, com caderno, caneta verde', 'Peso: 6 pontos na 1ª, 4 na 2ª'],
    },
    dicas: ['Explique o combinado antes da primeira fase.', 'Peça para o aluno marcar o que mudou e por quê.'],
    armadilhas: ['Deixar a segunda fase virar cópia do colega.', 'Esquecer de dizer os pesos antes.'],
  },
  seminario: {
    abertura: 'Avaliar um seminário é olhar para três coisas: o conteúdo, a comunicação e a participação de cada pessoa do grupo.',
    destaque: 'A pergunta da turma revela mais do que o slide mais bonito.',
    passos: [
      { titulo: 'Combine os critérios', desc: 'Mostre a ficha de avaliação na hora de distribuir os temas.' },
      { titulo: 'Observe e anote', desc: 'Durante a fala, marque a ficha; na arguição, pergunte a quem falou menos.' },
      { titulo: 'Devolva', desc: 'Um ponto forte e um ponto a melhorar para cada grupo.' },
    ],
    instrumento: {
      titulo: 'Ficha de observação',
      itens: ['Conteúdo correto e com fonte', 'Organização e tempo', 'Clareza da fala', 'Resposta às perguntas', 'Participação individual'],
    },
    dicas: ['Nota individual dentro do trabalho do grupo.', 'Turma também preenche uma ficha simples.'],
    armadilhas: ['Avaliar só a apresentação visual.', 'Deixar a arguição para o fim, quando ninguém mais presta atenção.'],
  },
  diagnostica: {
    abertura: 'A avaliação diagnóstica é a primeira conversa com a turma sobre um conteúdo. Ela não reprova ninguém: mostra onde o planejamento precisa mudar.',
    destaque: 'Se o resultado não muda nada no plano, ela não serviu para nada.',
    passos: [
      { titulo: 'Pergunte antes de ensinar', desc: 'Uma atividade curta, sem nota, no primeiro dia do tema.' },
      { titulo: 'Agrupe as respostas', desc: 'Separe em três montes: já sabe, sabe em parte, ainda não sabe.' },
      { titulo: 'Ajuste o plano', desc: 'Mude exemplos, tempo ou grupos de acordo com o que apareceu.' },
    ],
    instrumento: {
      titulo: 'Atividade de abertura',
      itens: ['Desenhe o caminho da energia até a tomada da sua casa.', 'Escreva de onde você acha que ela vem.', 'O que faz a conta de luz subir?'],
    },
    dicas: ['Diga claramente que não vale nota.', 'Repita a mesma atividade no fim e compare.'],
    armadilhas: ['Usar como prova disfarçada.', 'Aplicar e nunca olhar o resultado.'],
  },
  formativa: {
    abertura: 'A avaliação formativa acontece durante o caminho. O objetivo é que o aluno melhore antes da entrega, e não descubra o erro só na nota.',
    destaque: 'Retorno que chega depois da nota não forma mais nada.',
    passos: [
      { titulo: 'Defina os momentos', desc: 'Escolha quando vai olhar o trabalho (pauta, rascunho, revisão).' },
      { titulo: 'Dê retorno curto', desc: 'Dois comentários: um que mantém e um que melhora.' },
      { titulo: 'Confira o uso', desc: 'Na versão seguinte, veja se o retorno foi aplicado.' },
    ],
    instrumento: {
      titulo: 'Bilhete de retorno',
      itens: ['Mantenha: a entrevista com o morador de Ceilândia.', 'Melhore: falta o dado da ANEEL que você citou.', 'Para a próxima semana: título e linha fina.'],
    },
    dicas: ['Retorno rápido vale mais que retorno longo.', 'Registre numa planilha simples para não se perder.'],
    armadilhas: ['Acumular rascunhos para ler no fim.', 'Comentários genéricos, como "melhore o texto".'],
  },
  somativa: {
    abertura: 'A avaliação somativa fecha um ciclo e diz quanto do esperado foi aprendido. Ela é necessária, mas funciona melhor quando não chega sozinha.',
    destaque: 'O balanço do bimestre não deve ser a primeira notícia do bimestre.',
    passos: [
      { titulo: 'Retome os objetivos', desc: 'A avaliação mede o que foi ensinado e combinado no início.' },
      { titulo: 'Misture formatos', desc: 'Questões objetivas e abertas, ou prova mais produto.' },
      { titulo: 'Feche com a turma', desc: 'Devolva os resultados e mostre o que fica para o próximo bimestre.' },
    ],
    instrumento: {
      titulo: 'Estrutura sugerida',
      itens: ['6 questões objetivas (3 pontos)', '2 questões dissertativas (4 pontos)', '1 questão-problema ligada à revista (3 pontos)'],
    },
    dicas: ['Avise com antecedência o que vai cair.', 'Use o resultado para planejar o próximo ciclo.'],
    armadilhas: ['Ser a única nota do bimestre.', 'Cobrar o que não foi trabalhado em aula.'],
  },
  mediadora: {
    abertura: 'Para Jussara Hoffmann, avaliar é acompanhar. A resposta errada não é o fim da conversa: é uma pista de como o aluno está pensando.',
    destaque: 'O erro é uma hipótese que ainda não foi testada.',
    passos: [
      { titulo: 'Leia a resposta como hipótese', desc: 'Pergunte-se: o que o aluno pensou para chegar aqui?' },
      { titulo: 'Devolva com uma pergunta', desc: 'Em vez de riscar, escreva uma pergunta que faça ele rever.' },
      { titulo: 'Dê nova tarefa', desc: 'O aluno reescreve ou resolve um caso parecido.' },
    ],
    instrumento: {
      titulo: 'Perguntas de devolução',
      itens: ['E se a usina fosse a carvão, a resposta mudaria?', 'De onde veio esse número?', 'Como você explicaria isso para alguém do 6º ano?'],
    },
    dicas: ['Escolha poucos momentos para fazer bem.', 'Guarde as versões para mostrar a evolução.'],
    armadilhas: ['Tentar fazer com todos os alunos toda semana.', 'Perguntas que já entregam a resposta.'],
  },
  emancipatoria: {
    abertura: 'Na proposta de Ana Maria Saul, quem avalia o projeto são todos os envolvidos. A turma descreve, critica e propõe mudanças junto com os professores.',
    destaque: 'O projeto é avaliado por quem o viveu.',
    passos: [
      { titulo: 'Descrever', desc: 'O que fizemos, de fato, no projeto?' },
      { titulo: 'Criticar', desc: 'O que funcionou, o que não funcionou e por quê?' },
      { titulo: 'Criar', desc: 'O que mudaríamos numa próxima edição da revista?' },
    ],
    instrumento: {
      titulo: 'Roteiro da roda final',
      itens: ['Uma coisa que a revista ensinou sobre energia', 'Um momento difícil do trabalho em equipe', 'Uma mudança para a próxima turma'],
    },
    dicas: ['Registre as propostas e devolva por escrito.', 'Professores também respondem o roteiro.'],
    armadilhas: ['Ouvir e não mudar nada.', 'Transformar a roda em reclamação sem proposta.'],
  },
  portfolio: {
    abertura: 'O portfólio guarda a história de um trabalho: da primeira ideia à versão publicada. Ele mostra quanto o aluno avançou, e não só onde chegou.',
    destaque: 'O rascunho cheio de rabiscos é a prova de que houve aprendizagem.',
    passos: [
      { titulo: 'Defina o que entra', desc: 'Pauta, rascunhos, revisões, versão final e uma reflexão.' },
      { titulo: 'Acompanhe durante', desc: 'Olhe a pasta em datas marcadas, não só no fim.' },
      { titulo: 'Peça a reflexão', desc: 'O aluno escolhe a peça de que mais se orgulha e explica por quê.' },
    ],
    instrumento: {
      titulo: 'Sumário do portfólio',
      itens: ['1. Pauta aprovada', '2. Primeiro rascunho', '3. Revisão do colega', '4. Versão publicada', '5. Carta de reflexão'],
    },
    dicas: ['Uma pasta física ou digital por aluno, com nome e data em tudo.', 'Critérios combinados antes.'],
    armadilhas: ['Pasta montada na véspera.', 'Avaliar só a última peça.'],
  },
  rubrica: {
    abertura: 'A rubrica é uma tabela que diz, antes da atividade, o que será avaliado e como é cada nível de desempenho.',
    destaque: 'O aluno deve conseguir se avaliar com a mesma tabela que o professor usa.',
    passos: [
      { titulo: 'Escolha os critérios', desc: 'De três a cinco, os que mais importam no trabalho.' },
      { titulo: 'Descreva os níveis', desc: 'O que é básico, bom e excelente em cada critério, com exemplos.' },
      { titulo: 'Entregue antes', desc: 'A turma recebe a rubrica junto com a proposta da atividade.' },
    ],
    instrumento: {
      titulo: 'Critério "uso de fontes"',
      itens: ['Básico: uma fonte, sem dizer de onde vem', 'Bom: duas fontes confiáveis citadas', 'Excelente: três fontes, comparadas no texto'],
    },
    dicas: ['Linguagem que o aluno entende.', 'Teste a rubrica num trabalho antigo antes de usar.'],
    armadilhas: ['Critérios demais.', 'Níveis vagos, como "bom" e "muito bom".'],
  },
  autoavaliacao: {
    abertura: 'Na autoavaliação, o aluno olha para o próprio processo. Com perguntas e critérios claros, ela ensina a planejar e a corrigir a rota.',
    destaque: 'Saber o que ainda não se sabe é uma aprendizagem.',
    passos: [
      { titulo: 'Dê critérios', desc: 'Use a mesma rubrica ou lista que o professor vai usar.' },
      { titulo: 'Peça evidência', desc: 'Cada resposta vem com um exemplo do próprio trabalho.' },
      { titulo: 'Converse', desc: 'Compare a autoavaliação com a do professor e discuta as diferenças.' },
    ],
    instrumento: {
      titulo: 'Ficha final',
      itens: ['Qual foi minha contribuição para a revista?', 'O que aprendi sobre energia que não sabia?', 'O que eu faria diferente?'],
    },
    dicas: ['Não transforme em nota automática.', 'Repita em vários momentos do bimestre.'],
    armadilhas: ['Perguntas sem critério, que levam à nota máxima.', 'Ler e não responder.'],
  },
  pares: {
    abertura: 'Na avaliação por pares, os alunos leem e comentam o trabalho uns dos outros. Bem orientada, ela multiplica o retorno antes da versão final.',
    destaque: 'Ler o texto do colega ensina a revisar o próprio.',
    passos: [
      { titulo: 'Dê um roteiro', desc: 'Perguntas fechadas e uma aberta, ligadas à rubrica.' },
      { titulo: 'Troque os trabalhos', desc: 'De preferência entre grupos diferentes.' },
      { titulo: 'Discuta o retorno', desc: 'O autor responde: o que vai usar e o que não vai, e por quê.' },
    ],
    instrumento: {
      titulo: 'Roteiro de leitura',
      itens: ['O título diz do que trata o texto?', 'Há pelo menos duas fontes confiáveis?', 'Um ponto forte do texto:', 'Uma sugestão:'],
    },
    dicas: ['Modele o retorno antes: mostre um comentário bom e um ruim.', 'Comentários assinados ou anônimos, como a turma preferir.'],
    armadilhas: ['Comentários só de elogio ou só de crítica.', 'Usar a avaliação do colega como nota.'],
  },
  diario: {
    abertura: 'O diário de campo registra o caminho de uma investigação: o que foi observado, feito e pensado, dia após dia.',
    destaque: 'O diário mostra o raciocínio que o relatório final esconde.',
    passos: [
      { titulo: 'Combine o formato', desc: 'Data, o que fiz, o que observei, o que penso.' },
      { titulo: 'Leia por amostragem', desc: 'Uma página por aluno, em datas marcadas.' },
      { titulo: 'Peça a síntese', desc: 'No fim, o aluno escreve o que os registros mostram.' },
    ],
    instrumento: {
      titulo: 'Página modelo',
      itens: ['Data: 14/08', 'Leitura do relógio de luz: 3.412 kWh', 'Observei: o chuveiro elétrico ficou 40 min ligado', 'Penso: o banho pesa mais do que a geladeira?'],
    },
    dicas: ['Registros curtos e frequentes.', 'Dê retorno com uma pergunta, não uma nota.'],
    armadilhas: ['Pedir texto longo todo dia.', 'Ler tudo de uma vez no fim do bimestre.'],
  },
  digital: {
    abertura: 'Quizzes e plataformas de resposta em tempo real mostram na hora o que a turma entendeu. O gráfico de acertos vira assunto da aula.',
    destaque: 'O gráfico projetado é o começo da conversa, não o fim.',
    passos: [
      { titulo: 'Prepare poucas perguntas', desc: 'Entre 5 e 10, curtas e conceituais.' },
      { titulo: 'Aplique e projete', desc: 'Mostre a distribuição das respostas sem expor ninguém.' },
      { titulo: 'Comente os erros', desc: 'Pare na pergunta com mais erro e discuta.' },
    ],
    instrumento: {
      titulo: 'Pergunta para o quiz',
      itens: ['Qual fonte gera mais energia elétrica no Brasil?', 'Hidrelétrica · Eólica · Solar · Termelétrica'],
    },
    dicas: ['Tenha um plano sem internet (cartões A, B, C, D).', 'Ranking com apelido, se houver ranking.'],
    armadilhas: ['Velocidade valendo mais que acerto.', 'Fazer o quiz e não discutir o resultado.'],
  },
  integradora: {
    abertura: 'Na avaliação integradora, o aluno mostra o que aprendeu numa entrega real e pública. Na revista, a Mostra de Editoras é esse momento.',
    destaque: 'Quando há público, o trabalho deixa de ser só para o professor.',
    passos: [
      { titulo: 'Combine a rubrica comum', desc: 'Critérios que todas as disciplinas usam, mais um de cada área.' },
      { titulo: 'Avalie durante a Mostra', desc: 'Professores e convidados usam a mesma ficha.' },
      { titulo: 'Separe o individual', desc: 'Cada aluno responde por uma parte da revista.' },
    ],
    instrumento: {
      titulo: 'Rubrica comum da Mostra',
      itens: ['Clareza para o público', 'Uso correto dos conceitos', 'Fontes e transparência no uso de IA', 'Trabalho em equipe'],
    },
    dicas: ['Ensaie a apresentação antes do dia.', 'Convide outras turmas e famílias.'],
    armadilhas: ['Nota igual para o grupo todo.', 'Avaliar só a beleza do produto.'],
  },
};
