export type Lang = "pt" | "en" | "es";

export const LANGS: { code: Lang; label: string; flag: string }[] = [
  { code: "pt", label: "Português", flag: "🇧🇷" },
  { code: "en", label: "English", flag: "🇺🇸" },
  { code: "es", label: "Español", flag: "🇪🇸" },
];

type ScriptCategory = {
  title: string;
  subtitle: string;
  body: string;
  why: string;
};

export type Translation = {
  brand: string;
  tagline: string;
  nav: {
    purpose: string;
    vision: string;
    method: string;
    scripts: string;
    visit: string;
    growth: string;
    together: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    pillars: { title: string; body: string }[];
    scrollHint: string;
  };
  vision: {
    eyebrow: string;
    title: string;
    subtitle: string;
    questions: { horizon: string; question: string }[];
    note: string;
  };
  method: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: { number: string; title: string; body: string }[];
  };
  scripts: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: ScriptCategory[];
    principlesTitle: string;
    principles: string[];
  };
  visit: {
    eyebrow: string;
    title: string;
    subtitle: string;
    goals: { title: string; body: string }[];
    highlight: string;
  };
  growth: {
    eyebrow: string;
    title: string;
    subtitle: string;
    body: string;
    quote: string;
  };
  together: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pillars: { title: string; body: string }[];
    closing: string;
  };
  footer: string;
};

export const T: Record<Lang, Translation> = {
  pt: {
    brand: "Salus",
    tagline: "Programa de Análise e Consciência da Água",
    nav: {
      purpose: "Propósito",
      vision: "Sua visão",
      method: "Método",
      scripts: "Como ligar",
      visit: "A visita",
      growth: "Crescimento",
      together: "Juntos",
    },
    hero: {
      eyebrow: "Bem-vindo",
      title: "Mais que",
      titleAccent: "um filtro.",
      subtitle:
        "Você entra em algo maior — consciência sobre a água que chega na casa das pessoas, perucas para mulheres e crianças com câncer, e um programa de ensino para jovens que querem crescer.",
      pillars: [
        {
          title: "Consciência da água",
          body: "A gente vai na casa das pessoas pra mostrar a água que elas bebem todos os dias.",
        },
        {
          title: "Cabelegria",
          body: "A cada filtro vendido, perucas são doadas para mulheres e crianças em tratamento de câncer.",
        },
        {
          title: "Ensino para jovens",
          body: "Um caminho de aprendizado real pra quem quer trabalhar, crescer e construir algo de verdade.",
        },
      ],
      scrollHint: "deslize para começar",
    },
    vision: {
      eyebrow: "01 — Sua visão",
      title: "Onde você quer estar?",
      subtitle: "Não tem fórmula pronta. Esse espaço é seu.",
      questions: [
        {
          horizon: "Daqui a 6 meses",
          question: "O que mudou na sua vida?",
        },
        {
          horizon: "Daqui a 1 ano",
          question: "O que você aprendeu?",
        },
        {
          horizon: "Daqui a 3 anos",
          question: "Em quem você se transformou?",
        },
      ],
      note: "Pense sem pressa. Anote em algum lugar. Volte aqui sempre que precisar lembrar pra onde está indo.",
    },
    method: {
      eyebrow: "02 — O dia a dia",
      title: "O método é simples.",
      subtitle: "Quatro passos. Você repete todo dia.",
      steps: [
        {
          number: "01",
          title: "Lista de nomes",
          body: "Todos cabem. Não corte ninguém. Quem você conhece, conhece alguém. A primeira lista nunca está completa — vai crescendo.",
        },
        {
          number: "02",
          title: "Ligar",
          body: "Pedindo ajuda. Não vendendo. O telefone é só para uma coisa: agendar a visita.",
        },
        {
          number: "03",
          title: "A visita",
          body: "30 minutos. Análise da água na casa da pessoa. Conversa, não pressão.",
        },
        {
          number: "04",
          title: "Pedir indicações",
          body: "5 nomes a cada visita. É assim que a lista nunca acaba.",
        },
      ],
    },
    scripts: {
      eyebrow: "03 — Como ligar",
      title: "Três tipos de pessoas. Três jeitos de começar.",
      subtitle:
        "O telefone serve pra uma coisa só: agendar. Não vende. Não explica muito. Marca a visita e desliga.",
      categories: [
        {
          title: "Amigo próximo",
          subtitle: "“Preciso da sua ajuda.”",
          body: "Oi [nome], tudo bem? Cara, tô te ligando porque comecei a trabalhar com uma coisa que tá mexendo comigo — uma empresa que faz análise da água que a gente bebe em casa. Tô aprendendo, e queria muito a sua ajuda. Posso passar aí na sua casa uns 30 minutos pra fazer a análise e ouvir o que você acha? Não tô vendendo nada — só preciso da sua opinião sincera. Topa? Que dia te encaixa melhor — terça ou quinta?",
          why: "Pede ajuda (não vende), nomeia o medo dele (“não tô vendendo nada”), oferece duas opções de dia.",
        },
        {
          title: "Conhecido distante",
          subtitle: "Pitch curto e direto.",
          body: "Oi [nome], aqui é o [seu nome]. A gente se conhece do [contexto]. Liguei rapidinho — trabalho com uma empresa que faz análise da água residencial, é gratuito, leva uns 30 minutos. Tô fazendo na casa de algumas pessoas aqui da região e me lembrei de você. Posso passar aí essa semana? Quinta ou sábado funciona melhor?",
          why: "Abre com o vínculo (mesmo fraco), entrega o ‘o que’ em uma frase, fecha em 30 segundos.",
        },
        {
          title: "Indicação",
          subtitle: "Credibilidade emprestada.",
          body: "Oi [nome], aqui é o [seu nome] — quem te passou meu contato foi o(a) [indicador]. A gente fez a análise da água lá na casa dele(a) semana passada e ele(a) disse que ia ser legal eu te procurar. Trabalho com a Salus, fazemos uma análise simples da água que chega na sua casa, leva uns 30 minutos, sem custo. Posso passar aí — terça à tarde ou sábado de manhã, qual fica melhor?",
          why: "Primeiro nome que ela ouve é de alguém em quem ela confia. A empresa só aparece depois.",
        },
      ],
      principlesTitle: "Princípios que valem para os três",
      principles: [
        "Nunca dizer “filtro” na ligação. A visita é uma análise.",
        "Sempre oferecer 2 dias para escolher. Pergunta fechada agenda mais.",
        "Máximo 45 segundos no telefone. Quem fala muito, não agenda.",
        "Se hesitar, repetir: “Sem compromisso. Se não rolar, sem problema.”",
      ],
    },
    visit: {
      eyebrow: "04 — Na casa da pessoa",
      title: "A visita tem 3 objetivos.",
      subtitle: "Saiba para o que você está indo. Nessa ordem.",
      goals: [
        {
          title: "Conscientizar",
          body: "Mostrar para a pessoa a água que ela e a família bebem todos os dias. Sem assustar. Com clareza.",
        },
        {
          title: "Você melhora",
          body: "Cada visita te treina. Você escuta melhor, explica melhor, entende melhor. Em 30 visitas, você é outra pessoa.",
        },
        {
          title: "Pedir 5 nomes",
          body: "Antes de sair, pede 5 indicações. É o que mantém a lista viva.",
        },
      ],
      highlight:
        "Vender filtro é consequência — não é meta. Quando os 3 objetivos acima são cumpridos, a venda chega sozinha.",
    },
    growth: {
      eyebrow: "05 — Crescimento",
      title: "1% melhor a cada dia.",
      subtitle: "Não é competição com ninguém. É com o você de ontem.",
      body: "Cada ligação te treina. Cada visita te ensina alguma coisa que você não sabia. Em 6 meses, você não vai ser a mesma pessoa que começou. Em 1 ano, você não vai reconhecer o ponto de partida.",
      quote:
        "Nada acontece sem trabalho e organização. Mas com trabalho e organização, quase tudo acontece.",
    },
    together: {
      eyebrow: "06 — A Salus com você",
      title: "Você não está sozinho.",
      subtitle: "A Salus caminha junto.",
      pillars: [
        {
          title: "Treinamento",
          body: "A gente ensina cada passo. Da lista até a visita. Você não precisa saber tudo no primeiro dia.",
        },
        {
          title: "Apoio",
          body: "Sempre tem alguém pra ouvir, ajustar, animar. Você nunca caminha sozinho.",
        },
        {
          title: "Propósito",
          body: "Cada visita é consciência. Cada filtro é uma peruca. Cada jovem treinado é uma vida muda.",
        },
      ],
      closing: "Bem-vindo à Salus.",
    },
    footer: "© Salus — Programa de Análise e Consciência da Água",
  },
  en: {
    brand: "Salus",
    tagline: "Water Analysis and Awareness Program",
    nav: {
      purpose: "Purpose",
      vision: "Your vision",
      method: "Method",
      scripts: "Calling",
      visit: "The visit",
      growth: "Growth",
      together: "Together",
    },
    hero: {
      eyebrow: "Welcome",
      title: "More than",
      titleAccent: "a filter.",
      subtitle:
        "You're joining something bigger — awareness about the water people drink every day, wigs for women and children with cancer, and a teaching program for young people who want to grow.",
      pillars: [
        {
          title: "Water awareness",
          body: "We visit homes to show people the water they drink every day.",
        },
        {
          title: "Cabelegria",
          body: "For every filter sold, wigs are donated to women and children undergoing cancer treatment.",
        },
        {
          title: "Teaching for youth",
          body: "A real path of learning for those who want to work, grow and build something meaningful.",
        },
      ],
      scrollHint: "scroll to begin",
    },
    vision: {
      eyebrow: "01 — Your vision",
      title: "Where do you want to be?",
      subtitle: "There's no ready formula. This space is yours.",
      questions: [
        {
          horizon: "In 6 months",
          question: "What changed in your life?",
        },
        {
          horizon: "In 1 year",
          question: "What did you learn?",
        },
        {
          horizon: "In 3 years",
          question: "Who did you become?",
        },
      ],
      note: "Take your time. Write it down somewhere. Come back here whenever you need to remember where you're going.",
    },
    method: {
      eyebrow: "02 — Daily practice",
      title: "The method is simple.",
      subtitle: "Four steps. Repeat every day.",
      steps: [
        {
          number: "01",
          title: "Names list",
          body: "Everyone fits. Don't filter anyone. Whoever you know, knows someone. The first list is never complete — it keeps growing.",
        },
        {
          number: "02",
          title: "Call",
          body: "Asking for help. Not selling. The phone has one purpose only: to schedule the visit.",
        },
        {
          number: "03",
          title: "The visit",
          body: "30 minutes. Water analysis at the person's home. A conversation, not pressure.",
        },
        {
          number: "04",
          title: "Ask for referrals",
          body: "5 names at every visit. That's how the list never ends.",
        },
      ],
    },
    scripts: {
      eyebrow: "03 — How to call",
      title: "Three kinds of people. Three ways to start.",
      subtitle:
        "The phone has one job: to schedule. It doesn't sell. It doesn't over-explain. It books the visit and hangs up.",
      categories: [
        {
          title: "Close friend",
          subtitle: "“I need your help.”",
          body: "Hey [name], how's it going? Listen, I'm calling because I just started working on something that's really moving me — a company that does analysis of the water we drink at home. I'm learning, and I'd love your help. Can I drop by your place for 30 minutes to do the analysis and hear what you think? I'm not selling anything — I just need your honest opinion. Up for it? What works better — Tuesday or Thursday?",
          why: "Asks for help (not selling), names their fear (“not selling anything”), offers two specific days.",
        },
        {
          title: "Distant acquaintance",
          subtitle: "Short, direct pitch.",
          body: "Hi [name], this is [your name]. We know each other from [context]. Quick call — I work with a company that does residential water analysis, it's free, takes about 30 minutes. I'm doing it for some people in the area and thought of you. Could I stop by this week? Thursday or Saturday — which works better?",
          why: "Opens with the connection (even a weak one), delivers the ‘what’ in one sentence, closes in 30 seconds.",
        },
        {
          title: "Referral",
          subtitle: "Borrowed credibility.",
          body: "Hi [name], this is [your name] — [referrer] gave me your contact. We did the water analysis at their place last week and they said it'd be great for me to reach out to you. I work with Salus, we do a simple analysis of the water in your home, takes 30 minutes, no cost. Could I stop by — Tuesday afternoon or Saturday morning, which works better?",
          why: "The first name they hear is someone they trust. The company only shows up after.",
        },
      ],
      principlesTitle: "Principles that apply to all three",
      principles: [
        "Never say “filter” on the call. The visit is an analysis.",
        "Always offer 2 days to choose. Closed questions book more.",
        "Max 45 seconds on the phone. People who talk a lot don't book.",
        "If they hesitate, repeat: “No commitment. If it doesn't work, no problem.”",
      ],
    },
    visit: {
      eyebrow: "04 — At their home",
      title: "The visit has 3 goals.",
      subtitle: "Know what you're going for. In this order.",
      goals: [
        {
          title: "Raise awareness",
          body: "Show the person the water they and their family drink every day. Without scaring. With clarity.",
        },
        {
          title: "You improve",
          body: "Every visit trains you. You listen better, explain better, understand better. After 30 visits, you're a different person.",
        },
        {
          title: "Ask for 5 names",
          body: "Before leaving, ask for 5 referrals. That's what keeps the list alive.",
        },
      ],
      highlight:
        "Selling a filter is a consequence — not a goal. When the 3 goals above are met, the sale arrives on its own.",
    },
    growth: {
      eyebrow: "05 — Growth",
      title: "1% better every day.",
      subtitle: "It's not a competition with anyone. It's with the you of yesterday.",
      body: "Every call trains you. Every visit teaches you something you didn't know. In 6 months, you won't be the same person who started. In 1 year, you won't recognize the starting point.",
      quote:
        "Nothing happens without work and organization. But with work and organization, almost everything happens.",
    },
    together: {
      eyebrow: "06 — Salus with you",
      title: "You're not alone.",
      subtitle: "Salus walks with you.",
      pillars: [
        {
          title: "Training",
          body: "We teach you every step. From the list to the visit. You don't have to know everything on day one.",
        },
        {
          title: "Support",
          body: "There's always someone to listen, adjust, encourage. You never walk alone.",
        },
        {
          title: "Purpose",
          body: "Every visit is awareness. Every filter is a wig. Every trained young person is a life that changes.",
        },
      ],
      closing: "Welcome to Salus.",
    },
    footer: "© Salus — Water Analysis and Awareness Program",
  },
  es: {
    brand: "Salus",
    tagline: "Programa de Análisis y Conciencia del Agua",
    nav: {
      purpose: "Propósito",
      vision: "Tu visión",
      method: "Método",
      scripts: "Cómo llamar",
      visit: "La visita",
      growth: "Crecimiento",
      together: "Juntos",
    },
    hero: {
      eyebrow: "Bienvenido",
      title: "Más que",
      titleAccent: "un filtro.",
      subtitle:
        "Estás entrando en algo más grande — conciencia sobre el agua que las personas beben todos los días, pelucas para mujeres y niños con cáncer, y un programa de enseñanza para jóvenes que quieren crecer.",
      pillars: [
        {
          title: "Conciencia del agua",
          body: "Vamos a las casas para mostrar a las personas el agua que beben cada día.",
        },
        {
          title: "Cabelegria",
          body: "Por cada filtro vendido, se donan pelucas a mujeres y niños en tratamiento de cáncer.",
        },
        {
          title: "Enseñanza para jóvenes",
          body: "Un camino real de aprendizaje para quien quiere trabajar, crecer y construir algo de verdad.",
        },
      ],
      scrollHint: "deslizá para comenzar",
    },
    vision: {
      eyebrow: "01 — Tu visión",
      title: "¿Dónde querés estar?",
      subtitle: "No hay fórmula lista. Este espacio es tuyo.",
      questions: [
        {
          horizon: "En 6 meses",
          question: "¿Qué cambió en tu vida?",
        },
        {
          horizon: "En 1 año",
          question: "¿Qué aprendiste?",
        },
        {
          horizon: "En 3 años",
          question: "¿En quién te convertiste?",
        },
      ],
      note: "Pensá sin prisa. Anotalo en algún lugar. Volvé acá cada vez que necesités recordar hacia dónde vas.",
    },
    method: {
      eyebrow: "02 — El día a día",
      title: "El método es simple.",
      subtitle: "Cuatro pasos. Los repetís todos los días.",
      steps: [
        {
          number: "01",
          title: "Lista de nombres",
          body: "Todos caben. No descartes a nadie. A quien vos conocés, conoce a alguien. La primera lista nunca está completa — va creciendo.",
        },
        {
          number: "02",
          title: "Llamar",
          body: "Pidiendo ayuda. No vendiendo. El teléfono sirve para una sola cosa: agendar la visita.",
        },
        {
          number: "03",
          title: "La visita",
          body: "30 minutos. Análisis del agua en la casa de la persona. Una conversación, no presión.",
        },
        {
          number: "04",
          title: "Pedir referencias",
          body: "5 nombres por visita. Así la lista nunca se acaba.",
        },
      ],
    },
    scripts: {
      eyebrow: "03 — Cómo llamar",
      title: "Tres tipos de personas. Tres formas de empezar.",
      subtitle:
        "El teléfono tiene un solo trabajo: agendar. No vende. No explica de más. Reserva la visita y cuelga.",
      categories: [
        {
          title: "Amigo cercano",
          subtitle: "“Necesito tu ayuda.”",
          body: "Hola [nombre], ¿todo bien? Mirá, te llamo porque empecé a trabajar con algo que me está moviendo — una empresa que hace análisis del agua que tomamos en casa. Estoy aprendiendo, y me encantaría tu ayuda. ¿Puedo pasar por tu casa unos 30 minutos para hacer el análisis y escuchar qué pensás? No estoy vendiendo nada — sólo necesito tu opinión sincera. ¿Te parece? ¿Qué día te queda mejor — martes o jueves?",
          why: "Pide ayuda (no vende), nombra su miedo (“no estoy vendiendo nada”), ofrece dos días concretos.",
        },
        {
          title: "Conocido lejano",
          subtitle: "Pitch corto y directo.",
          body: "Hola [nombre], te habla [tu nombre]. Nos conocemos de [contexto]. Llamada rápida — trabajo con una empresa que hace análisis del agua residencial, es gratis, lleva unos 30 minutos. Estoy haciéndolo en algunas casas de la zona y me acordé de vos. ¿Puedo pasar esta semana? ¿Jueves o sábado, cuál te queda mejor?",
          why: "Abre con el vínculo (aunque sea débil), entrega el ‘qué’ en una frase, cierra en 30 segundos.",
        },
        {
          title: "Referencia",
          subtitle: "Credibilidad prestada.",
          body: "Hola [nombre], te habla [tu nombre] — quien me pasó tu contacto fue [referente]. Hicimos el análisis del agua en su casa la semana pasada y me dijo que estaría bueno que te buscara. Trabajo con Salus, hacemos un análisis simple del agua que llega a tu casa, lleva 30 minutos, sin costo. ¿Puedo pasar — martes a la tarde o sábado a la mañana, cuál te queda mejor?",
          why: "El primer nombre que escucha es de alguien en quien confía. La empresa aparece después.",
        },
      ],
      principlesTitle: "Principios que valen para los tres",
      principles: [
        "Nunca decir “filtro” en la llamada. La visita es un análisis.",
        "Siempre ofrecer 2 días para elegir. La pregunta cerrada agenda más.",
        "Máximo 45 segundos al teléfono. Quien habla mucho, no agenda.",
        "Si duda, repetir: “Sin compromiso. Si no funciona, no hay problema.”",
      ],
    },
    visit: {
      eyebrow: "04 — En su casa",
      title: "La visita tiene 3 objetivos.",
      subtitle: "Sabé a qué vas. En este orden.",
      goals: [
        {
          title: "Generar conciencia",
          body: "Mostrarle a la persona el agua que ella y su familia beben todos los días. Sin asustar. Con claridad.",
        },
        {
          title: "Vos mejorás",
          body: "Cada visita te entrena. Escuchás mejor, explicás mejor, entendés mejor. Después de 30 visitas, sos otra persona.",
        },
        {
          title: "Pedir 5 nombres",
          body: "Antes de irte, pedí 5 referencias. Eso es lo que mantiene la lista viva.",
        },
      ],
      highlight:
        "Vender un filtro es consecuencia — no es meta. Cuando los 3 objetivos de arriba se cumplen, la venta llega sola.",
    },
    growth: {
      eyebrow: "05 — Crecimiento",
      title: "1% mejor cada día.",
      subtitle: "No es competencia con nadie. Es con el vos de ayer.",
      body: "Cada llamada te entrena. Cada visita te enseña algo que no sabías. En 6 meses, no vas a ser la misma persona que empezó. En 1 año, no vas a reconocer el punto de partida.",
      quote:
        "Nada pasa sin trabajo y organización. Pero con trabajo y organización, casi todo pasa.",
    },
    together: {
      eyebrow: "06 — Salus con vos",
      title: "No estás solo.",
      subtitle: "Salus camina con vos.",
      pillars: [
        {
          title: "Entrenamiento",
          body: "Te enseñamos cada paso. De la lista a la visita. No tenés que saber todo el primer día.",
        },
        {
          title: "Apoyo",
          body: "Siempre hay alguien para escuchar, ajustar, animar. Nunca caminás solo.",
        },
        {
          title: "Propósito",
          body: "Cada visita es conciencia. Cada filtro es una peluca. Cada joven entrenado es una vida que cambia.",
        },
      ],
      closing: "Bienvenido a Salus.",
    },
    footer: "© Salus — Programa de Análisis y Conciencia del Agua",
  },
};
