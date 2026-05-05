import type { Lang } from "./translations";

type Module = {
  number: string;
  title: string;
  intro: string;
  blocks: { heading?: string; body: string | string[] }[];
  exercise: { label: string; body: string };
};

export type ManualTranslation = {
  meta: {
    eyebrow: string;
    title: string;
    subtitle: string;
    readTime: string;
    practiceTime: string;
    howToUseTitle: string;
    howToUse: string[];
  };
  modulesLabel: string;
  exerciseLabel: string;
  modules: Module[];
  closing: {
    title: string;
    body: string;
    welcome: string;
  };
  back: string;
  next: string;
};

export const M: Record<Lang, ManualTranslation> = {
  pt: {
    meta: {
      eyebrow: "O Treino",
      title: "Como você vai querer fazer isso todo dia.",
      subtitle:
        "Sem porta a porta. Sem panfleto. Sem milagre. O nosso jogo é simples: você liga, você agenda, você vai, você ouve, você pede 5 nomes. Repete. Esse manual é a sua cabeça nos primeiros 60 dias.",
      readTime: "15 min de leitura",
      practiceTime: "começa amanhã de manhã",
      howToUseTitle: "Como usar este manual",
      howToUse: [
        "Lê uma vez inteiro, sem pular.",
        "Volta no Módulo 1 toda manhã durante 21 dias.",
        "Cada módulo tem um exercício. Não pule. É o exercício que treina, não a leitura.",
        "Quando travar, manda mensagem. Você não está sozinho.",
      ],
    },
    modulesLabel: "Módulos",
    exerciseLabel: "Exercício",
    closing: {
      title: "Comece pequeno. Comece amanhã.",
      body: "Não tente arrumar a vida hoje. Faça uma coisa só: amanhã de manhã, abra a lista. Olhe 10 nomes. Ligue pra 5. Esse é o jogo. O resto vem.",
      welcome: "Bem-vindo ao time.",
    },
    back: "Anterior",
    next: "Próximo",
    modules: [
      {
        number: "01",
        title: "Mentalidade — a base de tudo",
        intro:
          "Antes de qualquer técnica, sua cabeça precisa estar no lugar certo. A maioria das pessoas que desiste no segundo mês não desiste por falta de habilidade. Desiste porque a mentalidade nunca virou âncora. Vamos direto.",
        blocks: [
          {
            heading: "1. Você é analista de água. Diga isso de você.",
            body: "Identidade não é vaidade — é âncora. Quem você é determina o que você faz. Toda manhã, antes de pegar o telefone, repete em voz alta: “Eu sou analista de água. Eu levo consciência. Eu não estou pedindo nada — eu estou oferecendo verdade.”",
          },
          {
            heading: "2. Você não vende. Você liga.",
            body: "Sua única ferramenta é o telefone. Não bate em porta. Não panfleta. Não posta no Instagram. Liga. A ligação é o seu chão de fábrica. Tudo o que importa começa ali.",
          },
          {
            heading: "3. A regra do volume.",
            body: "Não é talento. É volume com técnica. A matemática não escapa de ninguém: 100 ligações geram ~30 conversas, ~10 agendamentos, ~7 visitas, ~2 vendas e ~30 indicações. Você não controla quem compra. Você controla quantas vezes pega o telefone.",
          },
          {
            heading: "4. Cada “não” é treino pago.",
            body: "Toda ligação recusada te ensinou algo. Sua voz fica mais firme. Sua reação fica mais leve. Sua escuta fica mais fina. Não existe ligação perdida — existe ligação que ainda não virou agendamento.",
          },
          {
            heading: "5. Por que você vai querer fazer todo dia",
            body: [
              "Porque você vai ver dinheiro entrando que você nunca viu.",
              "Porque você vai ganhar uma habilidade que ninguém tira: falar com qualquer um, sem medo.",
              "Porque cada filtro vendido vira peruca pra alguém em tratamento de câncer.",
              "Porque você está aprendendo um ofício de verdade, não fazendo bico.",
              "Porque a Salus tá com você. Você não está sozinho.",
            ],
          },
        ],
        exercise: {
          label: "Declaração diária — 21 dias",
          body: "Toda manhã, em voz alta, antes de começar: “Eu sou analista de água. Eu levo consciência. Hoje eu vou ligar [X] vezes. Cada ligação me treina. Cada não me aproxima do sim. Eu não estou sozinho.” Não pule um dia.",
        },
      },
      {
        number: "02",
        title: "Sua lista — a matéria-prima",
        intro:
          "Sem lista, você não trabalha. Lista de 20 nomes é amador. Lista de 100 nomes é profissional. Lista de 300 nomes é quem ganha dinheiro. Comece amanhã.",
        blocks: [
          {
            heading: "Quem entra (regra única: todo mundo)",
            body: [
              "Família — próxima e a que você não vê há anos",
              "Amigos — os de hoje e os antigos",
              "Ex-colegas de trabalho, escola, faculdade",
              "Vizinhos — atuais e os que você teve",
              "Igreja, academia, padaria, salão, escolinha dos filhos",
              "Pais dos amigos dos seus filhos",
              "Médico, dentista, mecânico, professora",
              "Pessoas que você só fala “oi” no elevador",
            ],
          },
          {
            heading: "A meta",
            body: "100 nomes em 48 horas. Sem filtrar. Não pense “esse aí não vai topar”. Você não sabe. Quem você acha que não tem interesse é quem mais te surpreende — sempre.",
          },
          {
            heading: "Como organizar",
            body: "Planilha simples (Google Sheets ou caderno). 4 colunas só: Nome • Telefone • Relação • Status. Status pode ser: A ligar / Tentei / Agendado / Visitado / Indicações dadas. Atualiza todo dia.",
          },
          {
            heading: "A regra de ouro da lista",
            body: "Sua lista não acaba — ela cresce. Cada visita boa traz 5 nomes novos. Se sua lista está diminuindo, você está fazendo algo errado nas visitas (módulo 5).",
          },
        ],
        exercise: {
          label: "48 horas",
          body: "Hoje à noite: 50 nomes em 30 minutos, sem parar. Amanhã à noite: mais 50. No domingo, sua lista está pronta e você começa segunda de manhã.",
        },
      },
      {
        number: "03",
        title: "A ligação — o chão de fábrica",
        intro:
          "É aqui que o jogo é jogado. A ligação tem um propósito só: agendar a visita. Não vende. Não explica de mais. Não convence. Marca dia, hora e desliga.",
        blocks: [
          {
            heading: "Antes de pegar o telefone (3 minutos)",
            body: [
              "Senta em lugar quieto, sem distração.",
              "Respira fundo 3 vezes.",
              "Lê sua declaração diária (módulo 1).",
              "Olha o nome na lista. Lembra de algo bom dessa pessoa.",
              "Sorri antes de discar — o sorriso muda sua voz.",
            ],
          },
          {
            heading: "A lei do volume (cole na parede)",
            body: "Sua meta diária NÃO é “fechar venda”. É “fazer ligações”. Foco no que você controla: 20 ligações por dia. Não importa se 18 não atenderam — você fez 20. No fim do mês, isso vira agenda cheia. Sempre.",
          },
          {
            heading: "Os 3 scripts (cada pessoa, um tom)",
            body: "Os scripts completos estão na página Visão (Como ligar). Use o certo: amigo próximo (peça ajuda), conhecido distante (pitch curto e direto), indicação (credibilidade emprestada). Não improvise nos primeiros 30 dias — siga o script.",
          },
          {
            heading: "Os 4 princípios inegociáveis",
            body: [
              "Nunca diga “filtro”. A visita é uma análise.",
              "Sempre ofereça 2 dias específicos. Pergunta fechada agenda; pergunta aberta evapora.",
              "Máximo 45 segundos no telefone. Quem fala muito não agenda.",
              "Se a pessoa hesitar: “Sem compromisso. Se não rolar, sem problema.”",
            ],
          },
          {
            heading: "Objeções — respostas prontas",
            body: [
              "“Agora não posso falar.” → “Sem problema. Qual o melhor horário pra eu te ligar de novo? Hoje à noite ou amanhã de manhã?”",
              "“Quanto custa?” → “É gratuito, não custa nada. Posso passar aí — terça ou quinta?”",
              "“É venda?” → “Não. É análise. Se quiser saber mais depois, conversamos. Pode ser?”",
              "“Manda pra fulana, ela tem mais interesse.” → “Ótimo, me passa o contato dela. Mas posso passar aí também? Leva 30 minutos.”",
              "“Não tô precisando.” → “Eu entendo. Te conto uma coisa: aqui na empresa eu ganho pontos por fazer essa análise — meu foco hoje não é vender, é levar consciência. Depois que você ver o que tem na sua água (microplástico, contaminantes, várias outras coisas), não tem como esquecer. Isso fica gravado. Uma hora você me procura — é assim com todo mundo. Posso passar aí — terça ou sábado?”",
            ],
          },
        ],
        exercise: {
          label: "21 dias — sem exceção",
          body: "20 ligações por dia, todo dia, durante 21 dias. Não conta agendamentos. Conta ligações. Anota o número no caderno antes de dormir. Se faltar 1, você compensa amanhã.",
        },
      },
      {
        number: "04",
        title: "A visita — o palco",
        intro:
          "Máximo 1 hora dentro da casa. A análise é o instrumento. A consciência é o objetivo. A pessoa não te recebeu pra comprar — ela te recebeu pra te ouvir. Sua função é mostrar a verdade da água que ela bebe e sair com 5 nomes novos.",
        blocks: [
          {
            heading: "Antes de sair de casa",
            body: [
              "Kit de análise pronto e checado na noite anterior.",
              "Roupa cuidada — limpa, simples, sem exagero. Você representa a Salus.",
              "NÃO confirme por mensagem antes de sair. Confirmar abre porta pra desmarcar. Se a pessoa agendou, ela está te esperando.",
              "Chega 5 minutos antes. Espera no carro até a hora exata.",
            ],
          },
          {
            heading: "Os primeiros minutos",
            body: [
              "Cumprimente todos da casa pelo nome.",
              "Recuse educadamente água ou café: “Obrigado, agora não. Eu vim aqui pra te mostrar a análise — vamos direto pro que importa.” O foco é a missão, não o cafezinho.",
              "Conversa rápida (1–2 minutos): família, casa. Não enrole. A pessoa te recebeu pra ver a análise, não pra bater papo.",
              "Quando perceber que a pessoa relaxou, peça pra começar.",
            ],
          },
          {
            heading: "⏱ Quanto tempo na casa",
            body: "20 a 30 minutos para a análise. Mais 15 a 20 minutos para tirar dúvidas. No máximo 1 hora — entrou e saiu. Se passar disso, você está enrolando, e a pessoa cansa. Tempo é respeito — pelo dela e pelo seu (você tem mais visitas no mesmo dia).",
          },
          {
            heading: "Durante a análise",
            body: [
              "Explica cada teste antes de fazer (“agora vou medir [X], que mostra [Y]”).",
              "Mostra o resultado. Deixa a pessoa olhar.",
              "Faz pergunta: “O que você acha disso?”. Ouve em silêncio.",
              "Fala dos problemas reais: microplástico, contaminantes, cloro, metais pesados. Conscientiza, não assusta.",
              "Lembra: depois que ela viu o que tem na água dela, não tem como desver. Isso fica gravado.",
            ],
          },
          {
            heading: "Se ela quiser comprar — esteja preparado",
            body: [
              "Não fique ansioso. Ela escolheu — você não vendeu.",
              "Mostra o financiamento: cerca de US$ 120 a US$ 150 por mês.",
              "Ela só precisa de 2 coisas: a Driver's License e responder o formulário que o financeiro envia.",
              "Você já vai com isso na ponta da língua. Treine antes — não pode gaguejar.",
              "Se aparecer dúvida que você não sabe responder, agenda retorno em 48h. Sem pressão.",
            ],
          },
          {
            heading: "Se ela não comprar",
            body: "Você não falhou. A análise foi bem-feita, a consciência foi gerada — e isso fica gravado. Antes de sair, pega as 5 indicações (módulo 5). Agradece pelo tempo. Esse não é um “não” — é um “ainda não”. Uma hora ela te procura.",
          },
        ],
        exercise: {
          label: "Após cada visita",
          body: "Sentado no carro, antes de dar partida, anota 3 coisas: 1 que fez bem · 1 que pode melhorar · 1 que aprendeu sobre a pessoa. Não pula. Quem anota, aprende. Quem não anota, repete o erro.",
        },
      },
      {
        number: "05",
        title: "Indicações — onde está o seu salário",
        intro:
          "Esse é o módulo mais importante do manual. Sem indicações, sua lista termina em 30 dias e seu trabalho acaba. Com indicações, sua lista cresce sozinha e seu salário também. Toda visita tem que sair com indicações. SEMPRE.",
        blocks: [
          {
            heading: "Quando pedir",
            body: "Antes de sair. Sempre. Toda visita. Sem exceção. Mesmo se a pessoa comprou. Mesmo se não comprou. Mesmo se foi visita ruim. Sempre.",
          },
          {
            heading: "Como pedir (decore esse script)",
            body: "“[Nome], antes de eu ir, queria te pedir um favor. Eu agradeço muito por ter me recebido. Você conhece mais umas 5 pessoas que poderiam se beneficiar dessa análise da água? Não é pra comprar filtro nem nada — é só pra eu ir lá fazer a análise como fiz aqui contigo. Tem alguém que vem na cabeça?”",
          },
          {
            heading: "Truques que funcionam (testados)",
            body: [
              "Diga “5 pessoas” — funciona melhor que “alguém”. Cérebro responde a número.",
              "Espera. Não preencha o silêncio. A pessoa precisa pensar. Conta até 7.",
              "Se ela disser 1 nome, agradece e pede: “Mais 4? Não precisam ser próximas — qualquer um.”",
              "Se travar, ajuda: “Algum vizinho? Alguém da família? Trabalho? Pais da escola dos filhos?”",
              "Pega o telefone na hora. “Você tem o WhatsApp dela aí?” — economiza 10 dias.",
              "Pergunta: “Posso falar pra ela que você indicou?” — quase 100% das vezes a resposta é sim, e a próxima ligação fica fácil.",
              "Sempre fale “análise da água” — nunca “apresentação de filtro”. A pessoa indica análise, não venda.",
            ],
          },
          {
            heading: "Depois — não deixe esfriar",
            body: "Liga pras indicações no MESMO DIA ou no MÁXIMO no dia seguinte. Indicação fria perde força em 72 horas. Use o script de “Indicação” (credibilidade emprestada).",
          },
        ],
        exercise: {
          label: "Meta de toda visita",
          body: "Mínimo 3 indicações anotadas antes de sair. Anote como meta no caderno antes de cada visita. Se sair com menos, falhou no pedido — não na pessoa. Treine.",
        },
      },
      {
        number: "06",
        title: "Sua semana, seu ritual",
        intro:
          "Disciplina é o que separa quem vai ficar de quem vai sair. Não é motivação — motivação some. É ritual. Você faz a mesma coisa, no mesmo horário, todo dia. Em 30 dias, vira automático.",
        blocks: [
          {
            heading: "💼 Antes de tudo — defina sua semana",
            body: [
              "Isso aqui é uma profissão, não um bico. É o que vai te trazer liberdade financeira — mas só se você tratar como profissão.",
              "Defina seu turno: manhã, tarde ou noite — quando você vai trabalhar?",
              "Defina sua carga: part-time (4h/dia) ou full-time (8h/dia)?",
              "Defina seus dias: segunda a sábado? Segunda a domingo? Terça a sábado? Folga onde?",
              "Defina sua meta semanal: quantas ligações? Quantos agendamentos? Quantas visitas?",
              "Defina seu tempo em família: marque os horários e os dias que você NÃO trabalha. Em qualquer outro emprego isso seria privilégio — aqui é regra. Você protege quem você ama escolhendo isso de propósito.",
              "Em qualquer outra empresa, você não escolheria nada disso — alguém escolheria por você. Aqui você decide. Mas tem que decidir e cumprir. Liberdade sem disciplina vira caos. Liberdade com disciplina vira renda.",
            ],
          },
          {
            heading: "🌅 Ritual da manhã (10 minutos)",
            body: [
              "Acorda no mesmo horário todo dia.",
              "Café, cara lavada, pé no chão.",
              "Lê sua declaração diária em voz alta (módulo 1).",
              "Olha sua lista. Separa 20 nomes pra ligar hoje.",
              "Define quantas ligações: meta = 20. Sem desculpa.",
            ],
          },
          {
            heading: "📞 Power Hour da tarde (90 minutos)",
            body: [
              "Mesmo horário todo dia (sugestão: 14h às 15h30 ou 18h às 19h30).",
              "Telefone na mão, lista aberta, água do lado.",
              "Disca, fala, anota status, próxima ligação. Sem pausa.",
              "Não checa rede social. Não responde mensagem. 90 minutos focado.",
              "No fim, anota: ligações feitas / agendamentos / próximos passos.",
            ],
          },
          {
            heading: "🌙 Ritual da noite (5 minutos)",
            body: [
              "Antes de dormir, pega o caderno.",
              "Anota: ligações feitas hoje · agendamentos hoje · visitas hoje · indicações coletadas.",
              "Escreve 1 frase: “Hoje eu aprendi que…”",
              "Define mentalmente os primeiros 10 nomes de amanhã.",
            ],
          },
          {
            heading: "📝 Reflexão da sexta (15 minutos)",
            body: [
              "Quantas ligações na semana?",
              "Quantos agendamentos?",
              "Quantas visitas?",
              "Quantas indicações?",
              "Quantas vendas?",
              "Onde travou? Onde fluiu? O que vou ajustar segunda?",
            ],
          },
        ],
        exercise: {
          label: "Esta semana",
          body: "Antes de começar segunda, escreva no caderno seu turno, sua carga e seus dias. Cole na parede. Em seguida, faça o ritual completo (manhã + tarde + noite) durante 7 dias seguidos. Quem mantém o ritual, mantém o resultado.",
        },
      },
      {
        number: "07",
        title: "A jornada — onde isso te leva (rápido)",
        intro:
          "Você não vai ser bom no primeiro dia. Nem na primeira semana. Mas se seguir o método, em 6 semanas você não vai reconhecer quem começou. Essa jornada é mais rápida do que você imagina.",
        blocks: [
          {
            heading: "Semanas 1–2 — você está descobrindo",
            body: "Vai estar desconfortável. Vai querer desistir uns 3 dias. Normal — todo mundo passa por isso. Foco: completar a lista. Primeiras 100 ligações. Primeiras 5 visitas. Vai errar muito. Tudo bem — é treino. NÃO julgue resultado nessa fase. Julgue volume.",
          },
          {
            heading: "Semanas 3–4 — você está confortável",
            body: "Ligações já saem natural. A visita tem ritmo. Pedir indicação não trava mais. Agenda começa a encher sozinha. As primeiras vendas aparecem. Você começa a sentir o jogo.",
          },
          {
            heading: "Semana 6 — você é outra pessoa",
            body: "Você ouve melhor. Você lê pessoas. Você conversa com qualquer um sem medo. A renda começa a fazer diferença real. As pessoas em volta começam a notar a mudança em você.",
          },
          {
            heading: "Mês 2 em diante — você ensina os próximos",
            body: "Você passa o que aprendeu pra quem está começando. Você recruta. Você forma. A Salus cresce em você — e você cresce com a Salus. É aqui que a profissão vira liberdade.",
          },
          {
            heading: "Por que isso te leva longe",
            body: "Quando você enxerga isso aqui como profissão — não como bico — esse trabalho te leva pra lugares muito longe. Você trabalha no SEU horário, com tempo pra família, e ainda cresce financeiramente. Renda cresce, habilidade cresce, sua autoridade cresce. E a Salus está aqui pra te ajudar a crescer. Esse é um processo de melhoria contínua: não tem fim, só tem próximo nível. Você sobe junto com quem você forma.",
          },
          {
            heading: "Quando pedir ajuda",
            body: "Sempre. Toda dúvida, toda dificuldade, todo travamento. Não fica sozinho 48 horas. Manda mensagem. A Salus caminha junto — esse é o nosso jeito.",
          },
        ],
        exercise: {
          label: "Volte aqui no fim de cada semana",
          body: "Releia este módulo todo domingo à noite. Veja em qual fase você está. Veja onde quer estar na próxima. A jornada é rápida — mas é simples só pra quem não para.",
        },
      },
    ],
  },
  en: {
    meta: {
      eyebrow: "The Training",
      title: "How you'll want to do this every day.",
      subtitle:
        "No door-to-door. No flyers. No magic. Our game is simple: you call, you book, you go, you listen, you ask for 5 names. Repeat. This manual is your head for the first 60 days.",
      readTime: "15 min read",
      practiceTime: "starts tomorrow morning",
      howToUseTitle: "How to use this manual",
      howToUse: [
        "Read it once, all the way through.",
        "Come back to Module 1 every morning for 21 days.",
        "Each module has an exercise. Don't skip — the exercise trains, the reading doesn't.",
        "When stuck, send a message. You're not alone.",
      ],
    },
    modulesLabel: "Modules",
    exerciseLabel: "Exercise",
    closing: {
      title: "Start small. Start tomorrow.",
      body: "Don't try to fix your life today. Do one thing: tomorrow morning, open the list. Look at 10 names. Call 5. That's the game. The rest follows.",
      welcome: "Welcome to the team.",
    },
    back: "Previous",
    next: "Next",
    modules: [
      {
        number: "01",
        title: "Mindset — the foundation",
        intro:
          "Before any technique, your head needs to be in the right place. Most people who quit in month two don't quit from lack of skill. They quit because mindset never became an anchor. Let's go straight.",
        blocks: [
          {
            heading: "1. You are a water analyst. Say it of yourself.",
            body: "Identity isn't vanity — it's an anchor. Who you are decides what you do. Every morning, before picking up the phone, say it out loud: “I am a water analyst. I bring awareness. I'm not asking for anything — I'm offering truth.”",
          },
          {
            heading: "2. You don't sell. You call.",
            body: "Your only tool is the phone. No knocking. No flyers. No Instagram posts. You call. The call is your factory floor. Everything that matters starts there.",
          },
          {
            heading: "3. The volume rule.",
            body: "It's not talent. It's volume with technique. The math doesn't lie: 100 calls produce ~30 conversations, ~10 bookings, ~7 visits, ~2 sales, ~30 referrals. You don't control who buys. You control how often you pick up the phone.",
          },
          {
            heading: "4. Every “no” is paid training.",
            body: "Every rejected call taught you something. Your voice gets steadier. Your reaction gets lighter. Your listening gets sharper. There's no lost call — only a call that hasn't become a booking yet.",
          },
          {
            heading: "5. Why you'll want to do this every day",
            body: [
              "Because you'll see income come in that you've never seen before.",
              "Because you'll gain a skill no one can take from you: talking to anyone, without fear.",
              "Because every filter sold turns into a wig for someone in cancer treatment.",
              "Because you're learning a real craft, not doing a side hustle.",
              "Because Salus is with you. You're not alone.",
            ],
          },
        ],
        exercise: {
          label: "Daily declaration — 21 days",
          body: "Every morning, out loud, before starting: “I am a water analyst. I bring awareness. Today I will make [X] calls. Every call trains me. Every no brings me closer to a yes. I am not alone.” Don't skip a day.",
        },
      },
      {
        number: "02",
        title: "Your list — the raw material",
        intro:
          "Without a list, you don't work. A 20-name list is amateur. A 100-name list is professional. A 300-name list earns. Start tomorrow.",
        blocks: [
          {
            heading: "Who's on it (only rule: everyone)",
            body: [
              "Family — close and the ones you haven't seen in years",
              "Friends — current and past",
              "Former colleagues from work, school, college",
              "Neighbors — current and past",
              "Church, gym, bakery, salon, kids' school",
              "Parents of your kids' friends",
              "Doctor, dentist, mechanic, teacher",
              "People you only say “hi” to in the elevator",
            ],
          },
          {
            heading: "The goal",
            body: "100 names in 48 hours. No filtering. Don't think “that one won't go for it.” You don't know. The ones you assume won't be interested are the ones who surprise you most — always.",
          },
          {
            heading: "How to organize",
            body: "Simple spreadsheet (Google Sheets or notebook). 4 columns: Name • Phone • Relationship • Status. Status: To call / Tried / Scheduled / Visited / Referrals given. Update daily.",
          },
          {
            heading: "The golden rule",
            body: "Your list doesn't end — it grows. Every good visit brings 5 new names. If your list is shrinking, you're doing something wrong on the visits (module 5).",
          },
        ],
        exercise: {
          label: "48 hours",
          body: "Tonight: 50 names in 30 minutes, no stopping. Tomorrow night: 50 more. By Sunday, your list is ready and you start Monday morning.",
        },
      },
      {
        number: "03",
        title: "The call — your factory floor",
        intro:
          "This is where the game is played. The call has one purpose: book the visit. It doesn't sell. It doesn't over-explain. It doesn't persuade. Set a day, a time, hang up.",
        blocks: [
          {
            heading: "Before picking up the phone (3 minutes)",
            body: [
              "Sit somewhere quiet, no distractions.",
              "Take 3 deep breaths.",
              "Read your daily declaration (module 1).",
              "Look at the name on the list. Remember something good about them.",
              "Smile before dialing — the smile changes your voice.",
            ],
          },
          {
            heading: "The volume law (post it on the wall)",
            body: "Your daily goal is NOT “close a sale.” It's “make calls.” Focus on what you control: 20 calls per day. It doesn't matter if 18 didn't pick up — you made 20. By month's end, that fills your calendar. Always.",
          },
          {
            heading: "The 3 scripts (one tone per person)",
            body: "Full scripts on the Vision page (How to call). Pick the right one: close friend (ask for help), distant acquaintance (short, direct pitch), referral (borrowed credibility). Don't improvise in the first 30 days — follow the script.",
          },
          {
            heading: "The 4 non-negotiable principles",
            body: [
              "Never say “filter.” The visit is an analysis.",
              "Always offer 2 specific days. Closed questions book; open questions evaporate.",
              "Max 45 seconds on the phone. People who talk a lot don't book.",
              "If they hesitate: “No commitment. If it doesn't work, no problem.”",
            ],
          },
          {
            heading: "Objections — ready answers",
            body: [
              "“I can't talk now.” → “No problem. What's a better time? Tonight or tomorrow morning?”",
              "“How much?” → “It's free, no cost. Can I stop by — Tuesday or Thursday?”",
              "“Is this a sales pitch?” → “No. It's an analysis. If you want to know more after, we'll talk. OK?”",
              "“Send it to so-and-so, they're more interested.” → “Great, send me their contact. But can I stop by your place too? 30 minutes.”",
              "“I don't need it.” → “I get it. Let me tell you something: at the company, I earn points just for doing the analysis — my focus today isn't selling, it's bringing awareness. After you see what's in your water (microplastics, contaminants, lots of other stuff), you can't unsee it. It stays with you. At some point, you'll come find me — that's how it works with everyone. Can I stop by — Tuesday or Saturday?”",
            ],
          },
        ],
        exercise: {
          label: "21 days — no exceptions",
          body: "20 calls per day, every day, for 21 days. Don't count bookings. Count calls. Write the number in the notebook before bed. If you miss 1, make it up tomorrow.",
        },
      },
      {
        number: "04",
        title: "The visit — the stage",
        intro:
          "Maximum 1 hour inside the home. The analysis is the tool. Awareness is the goal. The person didn't receive you to buy — they received you to listen. Your job is to show the truth of the water they drink and to leave with 5 new names.",
        blocks: [
          {
            heading: "Before leaving home",
            body: [
              "Analysis kit ready and checked the night before.",
              "Tidy clothes — clean, simple, no overdoing it. You represent Salus.",
              "DO NOT confirm by message before leaving. Confirming opens the door for them to cancel. If they booked, they're waiting for you.",
              "Arrive 5 minutes early. Wait in the car until the exact time.",
            ],
          },
          {
            heading: "The first minutes",
            body: [
              "Greet everyone in the home by name.",
              "Politely decline water or coffee: “Thank you, not now. I came here to show you the analysis — let's go straight to what matters.” The focus is the mission, not the coffee.",
              "Quick small talk (1–2 minutes): family, home. Don't drag it out. They received you to see the analysis, not to chat.",
              "When you sense they've relaxed, ask to start.",
            ],
          },
          {
            heading: "⏱ How much time inside",
            body: "20 to 30 minutes for the analysis. Plus 15 to 20 minutes for questions. Maximum 1 hour — in and out. If you go past that, you're dragging, and they get tired. Time is respect — for theirs and yours (you have more visits the same day).",
          },
          {
            heading: "During the analysis",
            body: [
              "Explain each test before doing it (“now I'm going to measure [X], which shows [Y]”).",
              "Show the result. Let them look at it.",
              "Ask: “What do you think of this?” Listen in silence.",
              "Talk about the real problems: microplastics, contaminants, chlorine, heavy metals. Raise awareness — don't scare.",
              "Remember: once they've seen what's in their water, they can't unsee it. It stays with them.",
            ],
          },
          {
            heading: "If they want to buy — be prepared",
            body: [
              "Don't get anxious. They chose — you didn't sell.",
              "Show the financing: about US$ 120 to US$ 150 per month.",
              "All they need is 2 things: their Driver's License and to fill out the form the finance team sends.",
              "You go in with this on the tip of your tongue. Train it beforehand — no stumbling.",
              "If a question comes up that you don't know how to answer, schedule a follow-up in 48 hours. No pressure.",
            ],
          },
          {
            heading: "If they don't buy",
            body: "You didn't fail. The analysis was solid, awareness was raised — and that stays with them. Before leaving, get the 5 referrals (module 5). Thank them. This isn't a “no” — it's a “not yet.” One day they'll come find you.",
          },
        ],
        exercise: {
          label: "After every visit",
          body: "In the car, before starting the engine, write 3 things: 1 you did well · 1 you can improve · 1 you learned about the person. Don't skip. Who writes, learns. Who doesn't write, repeats the mistake.",
        },
      },
      {
        number: "05",
        title: "Referrals — where your paycheck lives",
        intro:
          "This is the most important module of the manual. Without referrals, your list ends in 30 days and your work ends with it. With referrals, your list grows on its own and so does your income. Every visit must end with referrals. ALWAYS.",
        blocks: [
          {
            heading: "When to ask",
            body: "Before leaving. Always. Every visit. No exceptions. Even if they bought. Even if they didn't. Even if it was a bad visit. Always.",
          },
          {
            heading: "How to ask (memorize this)",
            body: "“[Name], before I go, I want to ask you a favor. Thank you so much for receiving me. Do you know about 5 more people who could benefit from this water analysis? It's not about buying a filter or anything — it's just so I can go do the analysis like I did with you. Anyone come to mind?”",
          },
          {
            heading: "Tricks that work (tested)",
            body: [
              "Say “5 people” — works better than “someone.” Brain responds to numbers.",
              "Wait. Don't fill the silence. They need to think. Count to 7.",
              "If they say 1, thank them and ask: “4 more? They don't need to be close — anyone.”",
              "If they freeze, help: “A neighbor? Family? Work? Parents from school?”",
              "Get the phone right there. “Do you have her WhatsApp?” — saves you 10 days.",
              "Ask: “Can I tell her you sent me?” — almost always yes, and the next call gets easy.",
              "Always say “water analysis” — never “filter presentation.” People refer to an analysis, not a sales pitch.",
            ],
          },
          {
            heading: "After — don't let it cool",
            body: "Call referrals the SAME DAY or AT MOST the next. A cold referral loses power in 72 hours. Use the “Referral” script (borrowed credibility).",
          },
        ],
        exercise: {
          label: "Goal for every visit",
          body: "Minimum 3 referrals written down before leaving. Set it as a goal in the notebook before each visit. If you leave with fewer, you failed at the ask — not at the person. Train it.",
        },
      },
      {
        number: "06",
        title: "Your week, your ritual",
        intro:
          "Discipline is what separates who stays from who leaves. It's not motivation — motivation runs out. It's ritual. You do the same thing, at the same time, every day. In 30 days, it becomes automatic.",
        blocks: [
          {
            heading: "💼 Before anything — set your week",
            body: [
              "This is a profession, not a side gig. It's what will bring you financial freedom — but only if you treat it like a profession.",
              "Set your shift: morning, afternoon or evening — when will you work?",
              "Set your load: part-time (4h/day) or full-time (8h/day)?",
              "Set your days: Monday to Saturday? Monday to Sunday? Tuesday to Saturday? Where's your day off?",
              "Set your weekly target: how many calls? How many bookings? How many visits?",
              "Set your family time: lock in the hours and days you do NOT work. At any other job this would be a privilege — here it's a rule. You protect the people you love by choosing it on purpose.",
              "At any other company, you wouldn't choose any of this — someone would choose for you. Here you decide. But you have to decide and follow through. Freedom without discipline becomes chaos. Freedom with discipline becomes income.",
            ],
          },
          {
            heading: "🌅 Morning ritual (10 minutes)",
            body: [
              "Wake up at the same time every day.",
              "Coffee, splash water on your face, feet on the floor.",
              "Read your daily declaration out loud (module 1).",
              "Look at your list. Pick 20 names to call today.",
              "Set the call goal: 20. No excuses.",
            ],
          },
          {
            heading: "📞 Afternoon Power Hour (90 minutes)",
            body: [
              "Same time every day (suggestion: 2pm–3:30pm or 6pm–7:30pm).",
              "Phone in hand, list open, water on the side.",
              "Dial, talk, log status, next call. No breaks.",
              "No social media. No replying messages. 90 minutes focused.",
              "At the end, write: calls made / bookings / next steps.",
            ],
          },
          {
            heading: "🌙 Night ritual (5 minutes)",
            body: [
              "Before bed, grab the notebook.",
              "Write: calls today · bookings today · visits today · referrals collected.",
              "Write 1 sentence: “Today I learned that…”",
              "Mentally pick the first 10 names for tomorrow.",
            ],
          },
          {
            heading: "📝 Friday reflection (15 minutes)",
            body: [
              "How many calls this week?",
              "How many bookings?",
              "How many visits?",
              "How many referrals?",
              "How many sales?",
              "Where did it stick? Where did it flow? What will I adjust Monday?",
            ],
          },
        ],
        exercise: {
          label: "This week",
          body: "Before Monday starts, write in the notebook your shift, your load and your days. Stick it on the wall. Then do the full ritual (morning + afternoon + night) for 7 days straight. Whoever keeps the ritual, keeps the result.",
        },
      },
      {
        number: "07",
        title: "The journey — where this takes you (fast)",
        intro:
          "You won't be good on day one. Or in the first week. But if you follow the method, in 6 weeks you won't recognize who started. This journey is faster than you think.",
        blocks: [
          {
            heading: "Weeks 1–2 — discovering",
            body: "It'll feel uncomfortable. You'll want to quit on about 3 days. Normal — everyone goes through it. Focus: complete the list. First 100 calls. First 5 visits. You'll mess up a lot. That's fine — it's training. DO NOT judge results in this phase. Judge volume.",
          },
          {
            heading: "Weeks 3–4 — comfortable",
            body: "Calls flow naturally. The visit has rhythm. Asking for referrals doesn't stick. The calendar starts filling itself. The first sales show up. You start to feel the game.",
          },
          {
            heading: "Week 6 — a different person",
            body: "You listen better. You read people. You talk to anyone without fear. Income starts to make a real difference. People around you start noticing the change.",
          },
          {
            heading: "Month 2 onward — you teach the next ones",
            body: "You pass on what you learned to those starting out. You recruit. You train. Salus grows in you — and you grow with Salus. This is where the profession becomes freedom.",
          },
          {
            heading: "Why this takes you far",
            body: "When you see this as a profession — not a side gig — this work takes you very far. You work on YOUR schedule, with time for family, and still grow financially. Income grows, skill grows, your authority grows. And Salus is here to help you grow. This is a continuous improvement process: it has no end, only a next level. You rise with the people you train.",
          },
          {
            heading: "When to ask for help",
            body: "Always. Any doubt, any difficulty, any block. Don't stay alone for 48 hours. Send a message. Salus walks with you — that's our way.",
          },
        ],
        exercise: {
          label: "Come back at week's end",
          body: "Reread this module every Sunday night. See which phase you're in. See where you want to be next. The journey is fast — but it's only simple for those who don't stop.",
        },
      },
    ],
  },
  es: {
    meta: {
      eyebrow: "El Entrenamiento",
      title: "Cómo vas a querer hacer esto todos los días.",
      subtitle:
        "Sin puerta a puerta. Sin volantes. Sin milagro. Nuestro juego es simple: llamás, agendás, vas, escuchás, pedís 5 nombres. Repetís. Este manual es tu cabeza en los primeros 60 días.",
      readTime: "15 min de lectura",
      practiceTime: "empieza mañana a la mañana",
      howToUseTitle: "Cómo usar este manual",
      howToUse: [
        "Leélo una vez entero, sin saltar.",
        "Volvé al Módulo 1 cada mañana durante 21 días.",
        "Cada módulo tiene un ejercicio. No saltes — el ejercicio entrena, la lectura no.",
        "Cuando te trabes, mandá un mensaje. No estás solo.",
      ],
    },
    modulesLabel: "Módulos",
    exerciseLabel: "Ejercicio",
    closing: {
      title: "Empezá pequeño. Empezá mañana.",
      body: "No intentes arreglar la vida hoy. Hacé una sola cosa: mañana a la mañana, abrí la lista. Mirá 10 nombres. Llamá a 5. Ese es el juego. El resto viene.",
      welcome: "Bienvenido al equipo.",
    },
    back: "Anterior",
    next: "Siguiente",
    modules: [
      {
        number: "01",
        title: "Mentalidad — la base de todo",
        intro:
          "Antes de cualquier técnica, tu cabeza tiene que estar en el lugar correcto. La mayoría de los que abandonan en el segundo mes no abandonan por falta de habilidad. Abandonan porque la mentalidad nunca se volvió ancla. Vamos directo.",
        blocks: [
          {
            heading: "1. Sos analista del agua. Decílo de vos.",
            body: "Identidad no es vanidad — es ancla. Quién sos determina lo que hacés. Cada mañana, antes de agarrar el teléfono, repetilo en voz alta: “Soy analista del agua. Llevo conciencia. No estoy pidiendo nada — estoy ofreciendo verdad.”",
          },
          {
            heading: "2. No vendés. Llamás.",
            body: "Tu única herramienta es el teléfono. No tocás puertas. No repartís volantes. No posteás en Instagram. Llamás. La llamada es tu piso de fábrica. Todo lo que importa empieza ahí.",
          },
          {
            heading: "3. La regla del volumen.",
            body: "No es talento. Es volumen con técnica. La matemática no falla: 100 llamadas producen ~30 conversaciones, ~10 agendamientos, ~7 visitas, ~2 ventas, ~30 referencias. No controlás quién compra. Controlás cuántas veces agarrás el teléfono.",
          },
          {
            heading: "4. Cada “no” es entrenamiento pago.",
            body: "Cada llamada rechazada te enseñó algo. Tu voz se vuelve más firme. Tu reacción, más liviana. Tu escucha, más afinada. No existe llamada perdida — existe llamada que aún no se volvió agendamiento.",
          },
          {
            heading: "5. Por qué vas a querer hacer esto todos los días",
            body: [
              "Porque vas a ver entrar plata que nunca viste.",
              "Porque vas a ganar una habilidad que nadie te saca: hablar con cualquiera, sin miedo.",
              "Porque cada filtro vendido se vuelve una peluca para alguien en tratamiento de cáncer.",
              "Porque estás aprendiendo un oficio de verdad, no haciendo una changa.",
              "Porque Salus está con vos. No estás solo.",
            ],
          },
        ],
        exercise: {
          label: "Declaración diaria — 21 días",
          body: "Cada mañana, en voz alta, antes de empezar: “Soy analista del agua. Llevo conciencia. Hoy voy a hacer [X] llamadas. Cada llamada me entrena. Cada no me acerca al sí. No estoy solo.” No saltes ningún día.",
        },
      },
      {
        number: "02",
        title: "Tu lista — la materia prima",
        intro:
          "Sin lista, no trabajás. Lista de 20 nombres es amateur. Lista de 100 nombres es profesional. Lista de 300 nombres es la que gana. Empezá mañana.",
        blocks: [
          {
            heading: "Quiénes entran (regla única: todos)",
            body: [
              "Familia — cercana y la que no ves hace años",
              "Amigos — los de hoy y los antiguos",
              "Ex compañeros de trabajo, escuela, facultad",
              "Vecinos — actuales y los que tuviste",
              "Iglesia, gimnasio, panadería, peluquería, escuela de los hijos",
              "Padres de los amigos de tus hijos",
              "Médico, dentista, mecánico, profesora",
              "Gente con la que solo decís “hola” en el ascensor",
            ],
          },
          {
            heading: "La meta",
            body: "100 nombres en 48 horas. Sin filtrar. No pienses “ese no va a aceptar”. No sabés. A los que asumís que no se interesan son los que más te sorprenden — siempre.",
          },
          {
            heading: "Cómo organizar",
            body: "Planilla simple (Google Sheets o cuaderno). 4 columnas: Nombre • Teléfono • Relación • Estado. Estados: Por llamar / Intenté / Agendado / Visitado / Referencias dadas. Actualizá todos los días.",
          },
          {
            heading: "La regla de oro",
            body: "Tu lista no se acaba — crece. Cada visita buena trae 5 nombres nuevos. Si tu lista está achicándose, estás haciendo algo mal en las visitas (módulo 5).",
          },
        ],
        exercise: {
          label: "48 horas",
          body: "Esta noche: 50 nombres en 30 minutos, sin parar. Mañana a la noche: 50 más. El domingo, tu lista está lista y empezás el lunes a la mañana.",
        },
      },
      {
        number: "03",
        title: "La llamada — el piso de fábrica",
        intro:
          "Acá es donde se juega el juego. La llamada tiene un solo propósito: agendar la visita. No vende. No explica de más. No convence. Marca día, hora y cuelga.",
        blocks: [
          {
            heading: "Antes de agarrar el teléfono (3 minutos)",
            body: [
              "Sentate en un lugar tranquilo, sin distracción.",
              "Respirá profundo 3 veces.",
              "Leé tu declaración diaria (módulo 1).",
              "Mirá el nombre en la lista. Acordate de algo bueno de esa persona.",
              "Sonreí antes de discar — la sonrisa cambia tu voz.",
            ],
          },
          {
            heading: "La ley del volumen (pegala en la pared)",
            body: "Tu meta diaria NO es “cerrar venta”. Es “hacer llamadas”. Foco en lo que controlás: 20 llamadas por día. No importa si 18 no atendieron — hiciste 20. A fin de mes, eso llena la agenda. Siempre.",
          },
          {
            heading: "Los 3 scripts (cada persona, un tono)",
            body: "Los scripts completos están en la página Visión (Cómo llamar). Usá el correcto: amigo cercano (pedí ayuda), conocido lejano (pitch corto y directo), referencia (credibilidad prestada). No improvises en los primeros 30 días — seguí el script.",
          },
          {
            heading: "Los 4 principios innegociables",
            body: [
              "Nunca digas “filtro”. La visita es un análisis.",
              "Siempre ofrecé 2 días específicos. Pregunta cerrada agenda; pregunta abierta evapora.",
              "Máximo 45 segundos al teléfono. Quien habla mucho, no agenda.",
              "Si duda: “Sin compromiso. Si no funciona, no hay problema.”",
            ],
          },
          {
            heading: "Objeciones — respuestas listas",
            body: [
              "“Ahora no puedo hablar.” → “Sin problema. ¿Cuál es el mejor horario? ¿Esta noche o mañana a la mañana?”",
              "“¿Cuánto cuesta?” → “Es gratis, no cuesta nada. ¿Puedo pasar — martes o jueves?”",
              "“¿Es una venta?” → “No. Es un análisis. Si querés saber más después, hablamos. ¿Te parece?”",
              "“Mandalo a tal persona, ella tiene más interés.” → “Genial, pasame su contacto. ¿Pero puedo pasar también por tu casa? 30 minutos.”",
              "“No lo necesito.” → “Te entiendo. Te cuento algo: en la empresa, gano puntos por hacer este análisis — mi foco hoy no es vender, es generar conciencia. Después de que veas lo que hay en tu agua (microplástico, contaminantes, varias cosas más), no podés desverlo. Queda grabado. Algún momento me vas a buscar — es así con todos. ¿Puedo pasar — martes o sábado?”",
            ],
          },
        ],
        exercise: {
          label: "21 días — sin excepción",
          body: "20 llamadas por día, todos los días, durante 21 días. No contás agendamientos. Contás llamadas. Anotá el número en el cuaderno antes de dormir. Si te falta 1, lo compensás mañana.",
        },
      },
      {
        number: "04",
        title: "La visita — el escenario",
        intro:
          "Máximo 1 hora dentro de la casa. El análisis es la herramienta. La conciencia es el objetivo. La persona no te recibió para comprar — te recibió para escucharte. Tu función es mostrar la verdad del agua que bebe y salir con 5 nombres nuevos.",
        blocks: [
          {
            heading: "Antes de salir de casa",
            body: [
              "Kit de análisis listo y revisado la noche anterior.",
              "Ropa cuidada — limpia, simple, sin exagerar. Representás a Salus.",
              "NO confirmes por mensaje antes de salir. Confirmar abre la puerta para que cancele. Si agendó, te está esperando.",
              "Llegá 5 minutos antes. Esperá en el auto hasta el horario exacto.",
            ],
          },
          {
            heading: "Los primeros minutos",
            body: [
              "Saludá a todos los de la casa por el nombre.",
              "Rechazá amablemente agua o café: “Gracias, ahora no. Vine para mostrarte el análisis — vamos directo a lo importante.” El foco es la misión, no el cafecito.",
              "Charla rápida (1–2 minutos): familia, casa. No te extiendas. Te recibió para ver el análisis, no para charlar.",
              "Cuando sientas que se relajó, pedí permiso para empezar.",
            ],
          },
          {
            heading: "⏱ Cuánto tiempo en la casa",
            body: "20 a 30 minutos para el análisis. Más 15 a 20 minutos para responder dudas. Máximo 1 hora — entrás y salís. Si pasás de eso, estás demorando, y la persona se cansa. El tiempo es respeto — al de ella y al tuyo (tenés más visitas el mismo día).",
          },
          {
            heading: "Durante el análisis",
            body: [
              "Explicá cada prueba antes de hacerla (“ahora voy a medir [X], que muestra [Y]”).",
              "Mostrá el resultado. Dejá que mire.",
              "Hacé pregunta: “¿Qué pensás de esto?”. Escuchá en silencio.",
              "Hablá de los problemas reales: microplástico, contaminantes, cloro, metales pesados. Generá conciencia, no asustes.",
              "Acordate: una vez que vio lo que hay en su agua, no puede desverlo. Queda grabado.",
            ],
          },
          {
            heading: "Si quiere comprar — estate preparado",
            body: [
              "No te pongas ansioso. Eligió — vos no vendiste.",
              "Mostrá el financiamiento: alrededor de US$ 120 a US$ 150 por mes.",
              "Solo necesita 2 cosas: la Driver's License y completar el formulario que le manda el área financiera.",
              "Vos vas con esto en la punta de la lengua. Practicalo antes — sin dudar.",
              "Si aparece una duda que no sabés responder, agendá vuelta en 48 horas. Sin presión.",
            ],
          },
          {
            heading: "Si no compra",
            body: "No fallaste. El análisis estuvo bien hecho, la conciencia se generó — y eso queda grabado. Antes de irte, conseguí las 5 referencias (módulo 5). Agradecé el tiempo. Esto no es un “no” — es un “todavía no”. Algún día te va a buscar.",
          },
        ],
        exercise: {
          label: "Después de cada visita",
          body: "Sentado en el auto, antes de arrancar, anotá 3 cosas: 1 que hiciste bien · 1 que podés mejorar · 1 que aprendiste de la persona. No saltes. Quien anota, aprende. Quien no anota, repite el error.",
        },
      },
      {
        number: "05",
        title: "Referencias — donde está tu sueldo",
        intro:
          "Este es el módulo más importante del manual. Sin referencias, tu lista termina en 30 días y tu trabajo termina con ella. Con referencias, tu lista crece sola y tu sueldo también. Toda visita tiene que salir con referencias. SIEMPRE.",
        blocks: [
          {
            heading: "Cuándo pedir",
            body: "Antes de irte. Siempre. Cada visita. Sin excepción. Aunque haya comprado. Aunque no haya comprado. Aunque haya sido visita mala. Siempre.",
          },
          {
            heading: "Cómo pedir (memorizá esto)",
            body: "“[Nombre], antes de irme, te quiero pedir un favor. Te agradezco mucho por haberme recibido. ¿Conocés unas 5 personas más que podrían beneficiarse con este análisis del agua? No es para comprar filtro ni nada — es solo para ir a hacer el análisis como hice acá con vos. ¿Te viene alguien a la cabeza?”",
          },
          {
            heading: "Trucos que funcionan (probados)",
            body: [
              "Decí “5 personas” — funciona mejor que “alguien”. El cerebro responde a un número.",
              "Esperá. No llenes el silencio. Tiene que pensar. Contá hasta 7.",
              "Si dice 1, agradecé y pedí: “¿4 más? No tienen que ser cercanas — cualquiera.”",
              "Si se traba, ayudá: “¿Algún vecino? ¿Familia? ¿Trabajo? ¿Padres del cole?”",
              "Pedí el teléfono ahí mismo. “¿Tenés su WhatsApp?” — te ahorra 10 días.",
              "Preguntá: “¿Puedo decirle que vos me mandaste?” — casi siempre es sí, y la próxima llamada se vuelve fácil.",
              "Siempre decí “análisis del agua” — nunca “presentación de filtro”. La gente refiere análisis, no venta.",
            ],
          },
          {
            heading: "Después — no dejes que se enfríe",
            body: "Llamá a las referencias el MISMO DÍA o A LO SUMO al día siguiente. Una referencia fría pierde fuerza en 72 horas. Usá el script de “Referencia” (credibilidad prestada).",
          },
        ],
        exercise: {
          label: "Meta de toda visita",
          body: "Mínimo 3 referencias anotadas antes de salir. Ponelo como meta en el cuaderno antes de cada visita. Si salís con menos, fallaste en el pedido — no en la persona. Entrenalo.",
        },
      },
      {
        number: "06",
        title: "Tu semana, tu ritual",
        intro:
          "La disciplina es lo que separa al que se queda del que se va. No es motivación — la motivación se acaba. Es ritual. Hacés lo mismo, en el mismo horario, todos los días. En 30 días, se vuelve automático.",
        blocks: [
          {
            heading: "💼 Antes de todo — definí tu semana",
            body: [
              "Esto es una profesión, no una changa. Es lo que te va a traer libertad financiera — pero solo si lo tratás como profesión.",
              "Definí tu turno: mañana, tarde o noche — ¿cuándo vas a trabajar?",
              "Definí tu carga: part-time (4h/día) o full-time (8h/día)?",
              "Definí tus días: ¿lunes a sábado? ¿lunes a domingo? ¿martes a sábado? ¿Dónde está tu día libre?",
              "Definí tu meta semanal: ¿cuántas llamadas? ¿cuántos agendamientos? ¿cuántas visitas?",
              "Definí tu tiempo en familia: marcá los horarios y los días que NO trabajás. En cualquier otro empleo esto sería un privilegio — acá es regla. Protegés a quien amás eligiéndolo a propósito.",
              "En cualquier otra empresa, vos no elegirías nada de esto — alguien elegiría por vos. Acá decidís vos. Pero tenés que decidir y cumplir. Libertad sin disciplina se vuelve caos. Libertad con disciplina se vuelve renta.",
            ],
          },
          {
            heading: "🌅 Ritual de la mañana (10 minutos)",
            body: [
              "Despertate al mismo horario todos los días.",
              "Café, lavate la cara, pies en el piso.",
              "Leé tu declaración diaria en voz alta (módulo 1).",
              "Mirá tu lista. Separá 20 nombres para llamar hoy.",
              "Definí la meta de llamadas: 20. Sin excusa.",
            ],
          },
          {
            heading: "📞 Power Hour de la tarde (90 minutos)",
            body: [
              "Mismo horario todos los días (sugerencia: 14h–15h30 o 18h–19h30).",
              "Teléfono en la mano, lista abierta, agua al lado.",
              "Discás, hablás, anotás estado, próxima llamada. Sin pausa.",
              "Nada de redes sociales. No respondés mensajes. 90 minutos enfocado.",
              "Al final, anotá: llamadas hechas / agendamientos / próximos pasos.",
            ],
          },
          {
            heading: "🌙 Ritual de la noche (5 minutos)",
            body: [
              "Antes de dormir, agarrá el cuaderno.",
              "Anotá: llamadas hoy · agendamientos hoy · visitas hoy · referencias.",
              "Escribí 1 frase: “Hoy aprendí que…”",
              "Pensá los primeros 10 nombres de mañana.",
            ],
          },
          {
            heading: "📝 Reflexión del viernes (15 minutos)",
            body: [
              "¿Cuántas llamadas en la semana?",
              "¿Cuántos agendamientos?",
              "¿Cuántas visitas?",
              "¿Cuántas referencias?",
              "¿Cuántas ventas?",
              "¿Dónde se trabó? ¿Dónde fluyó? ¿Qué voy a ajustar el lunes?",
            ],
          },
        ],
        exercise: {
          label: "Esta semana",
          body: "Antes de empezar el lunes, escribí en el cuaderno tu turno, tu carga y tus días. Pegalo en la pared. Después, hacé el ritual completo (mañana + tarde + noche) durante 7 días seguidos. Quien mantiene el ritual, mantiene el resultado.",
        },
      },
      {
        number: "07",
        title: "El camino — adónde te lleva (rápido)",
        intro:
          "No vas a ser bueno el primer día. Ni la primera semana. Pero si seguís el método, en 6 semanas no vas a reconocer al que empezó. Este camino es más rápido de lo que pensás.",
        blocks: [
          {
            heading: "Semanas 1–2 — descubriendo",
            body: "Vas a estar incómodo. Vas a querer abandonar unos 3 días. Es normal — todos pasan por eso. Foco: completar la lista. Primeras 100 llamadas. Primeras 5 visitas. Vas a errar mucho. Está bien — es entrenamiento. NO juzgues resultados en esta fase. Juzgá volumen.",
          },
          {
            heading: "Semanas 3–4 — cómodo",
            body: "Las llamadas salen naturales. La visita tiene ritmo. Pedir referencias ya no se traba. La agenda se llena sola. Aparecen las primeras ventas. Empezás a sentir el juego.",
          },
          {
            heading: "Semana 6 — sos otra persona",
            body: "Escuchás mejor. Leés a la gente. Hablás con cualquiera sin miedo. La renta empieza a hacer una diferencia real. Los que están cerca empiezan a notar el cambio.",
          },
          {
            heading: "Mes 2 en adelante — enseñás a los próximos",
            body: "Pasás lo que aprendiste a los que están empezando. Reclutás. Formás. Salus crece en vos — y vos crecés con Salus. Acá es donde la profesión se vuelve libertad.",
          },
          {
            heading: "Por qué esto te lleva lejos",
            body: "Cuando ves esto como profesión — no como changa — este trabajo te lleva muy lejos. Trabajás en TU horario, con tiempo para la familia, y aun así crecés financieramente. La renta crece, la habilidad crece, tu autoridad crece. Y Salus está acá para ayudarte a crecer. Este es un proceso de mejora continua: no tiene fin, solo tiene próximo nivel. Subís junto con la gente que formás.",
          },
          {
            heading: "Cuándo pedir ayuda",
            body: "Siempre. Cualquier duda, cualquier dificultad, cualquier traba. No te quedes solo 48 horas. Mandá un mensaje. Salus camina con vos — esa es nuestra forma.",
          },
        ],
        exercise: {
          label: "Volvé a fin de cada semana",
          body: "Releé este módulo todo domingo a la noche. Mirá en qué fase estás. Mirá dónde querés estar la próxima. El camino es rápido — pero es simple solo para los que no paran.",
        },
      },
    ],
  },
};
