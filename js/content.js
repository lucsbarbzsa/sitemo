/* =====================================================================
   CONTEÚDO DO SITE — edite SOMENTE este arquivo para personalizar.
   Tudo aqui é provisório: troque pelos seus textos, fotos e músicas.
   ===================================================================== */

/* ---------- QUADRO 1 · GALERIA ---------- */
const GALERIA = {
  dataEsquerda: "10",              // ex.: dia do aniversário de namoro
  dataDireita: "12",               // ex.: mês
  tituloInicio: "Nossa pequena",   // texto normal
  tituloScript: "galeria",         // palavra em letra cursiva grande
  tituloFim: "de momentos",        // texto normal
  assinatura: "feito com amor",
  /* FOTOGRAFIAS: coloque os arquivos em assets/fotos/ e troque o "src".
     Mantenha 3 fotos (a do meio é a destaque).
     "legenda" é a etiqueta pequena sobre a foto; "lado" = "esquerda" ou "direita".
     Deixe "" para não mostrar legenda. */
  fotos: [
    { src: "assets/fotos/1.jpeg", alt: "Foto 1 do casal", legenda: "", lado: "esquerda" },
    { src: "assets/fotos/4.jpeg", alt: "Foto 2 do casal", legenda: "nossa galeria", lado: "esquerda",
      legenda2: "minha foto favorita nossa", lado2: "direita" },
    { src: "assets/fotos/3.jpeg", alt: "Foto 3 do casal", legenda: "", lado: "direita" }
  ]
};

/* ---------- QUADRO 2 · MENSAGENS ---------- */
const MENSAGEM_CONFIG = {
  cantoEsquerdo: "nosso amor",
  tituloTopo: "uma mensagem para você",
  cantoDireito: "pra cada dia",
  rodapeEsquerdo: "randomizar msgm",
  rodapeDireito: "randomizar msgm"
  // O centro do rodapé mostra sozinho "mensagem X de Y"
};

/* MENSAGENS: adicione quantas quiser, copiando um bloco { }.
   Não esqueça da vírgula entre os blocos. */
const MENSAGENS = [
  { titulo: "O que senti vendo você pela primeira vez", 
    texto: "Na primeira vez que eu te vi, eu não fazia a menor ideia de que eu ficaria perdidamente apaixonado por você. Quem diria que o amor da minha vida apareceria tão derrepente assim" },
  
  { 
    titulo: "Quando descobri que tinha que ser você", 
    texto: "Aquele dia no cinema, depois de te encher o saco o dia inteiro, eu ja tava perdido no brilho dos seus olhos e hipnotizado pelas ondas do seu cabelo." },
  {
    titulo: "Seu sorriso",
    texto: "Espero nunca perder a oportunidade de ver você sorrindo. Gosto de saber que posso fazer parte dos seus momentos felizes e quero continuar encontrando motivos para arrancar esse sorriso tão bonito."
  },

  {
    titulo: "Um pouquinho de você",
    texto: "Às vezes me pego lembrando de alguma coisa que você falou, de alguma risada nossa ou de um momento completamente aleatório. É impressionante como você consegue estar presente até quando não está por perto."
  },
  {
    titulo: "Seu abraço",
    texto: "Se eu pudesse guardar uma sensação para encontrar sempre que precisasse, seria a de estar abraçado com você. Seu abraço serve como cura de qualquer problema"
  },   
  {
    titulo: "Te amar me faz bem",
    texto: "É bizarro como que um simples sorriso seu tem a capacidade de melhorar meu dia em 100%, eu posso estar no clima mais de cemitério possível, mas qualquer risadinha sua com sua cara boba me melhora na hora"  
  },
  {
    titulo: "Nossa liberdade faz nosso amor ser mais bonito",
    texto: "Acredito que um amor bonito não deveria ser uma prisão, mas um lugar onde duas pessoas escolhem permanecer, e é exatamente isso que acontece com a gente, mesmo com todos os problemas nós ainda escolhemos ficar, sempre vamos pelo caminho mais difícil que é resolver numa conversa longa e desconfortável, e continuamos nos amando. Essa é minha parte favorita da gente, ser livre pra amar sem pressão."  
  },
  {
    titulo: "Te amar me ser melhor",
    texto: "Nosso amor é diferente, você sempre consegue me empurrar pra minha melhor versão, tanto emocionalmente, fisicamente, mentalmente. Você é incrível, se um dia eu acordar, e não querer ficar 10 mil vezes mais foda pra tentar te acompanhar, saia que eu morri"  
  }, 
];

/* ---------- QUADRO 3 · MÚSICAS ---------- */
const MUSICAS_CONFIG = {
  titulo: "Nossas musgas"
};

/* MÚSICAS: o site sorteia 3 a cada visita. Adicione quantas quiser.
   Coloque as capas em assets/capas/ e ajuste o caminho em "capa".
   "link": cole o link normal do YouTube (youtube.com/watch?v=... ou youtu.be/...).
           A música toca dentro do próprio site ao clicar em "ouvir aqui".
   "audio" (OPCIONAL): caminho de um .mp3 em assets/audio/ (ex.: "assets/audio/musica.mp3").
           Se existir, toca esse arquivo em vez do YouTube e funciona sem internet.
   Os links abaixo são provisórios (buscas): troque pelos links reais das músicas. */
const MUSICAS = [
  { titulo: "Me faz lembrar de nós", artista: "Djavan", capa: "assets/capas/djavan.jfif",
    trecho: "Me lembra a gente, porque mesmo com toda dor e dificuldade, nós sempre superamos com amor",
    link: "https://open.spotify.com/intl-pt/track/3iof6EclqePezHDibBiykI?si=fecf2d885c0b4a11" },
  { titulo: "Me faz lembrar de você", artista: "The Weeknd", capa: "assets/capas/the.jfif",
    trecho: "Essa música me da nostalgia, porque me lembra daquela playlist q a gente criou em 2023",
    link: "https://open.spotify.com/intl-pt/track/7fBv7CLKzipRk6EC6TWHOB?si=dfbe5649da3c4a1a" },
  { titulo: "Me faz embrar de você", artista: "PARTYNEXTDOOR", capa: "assets/capas/break.jfif",
    trecho: "Não explicar, mas sempre que te vejo pronta pra sair, essa música toca na minha cabeça enquanto eu encaro a obra de arte que você é",
    link: "https://open.spotify.com/intl-pt/track/5fEB6ZmVkg63GZg9qO86jh?si=d20e5d09b2e8464a" },
  { titulo: "Me faz lembrar de nós", artista: "Drake", capa: "assets/capas/drake.jfif",
    trecho: "Nossa música, não importa o que digam, essa música é nossa desde 2023/2024",
    link: "https://open.spotify.com/intl-pt/track/2HSmyk2qMN8WQjuGhaQgCk?si=7a5fe365d7e44dc6" },
  { titulo: "Me faz lembrar de você", artista: "Sade", capa: "assets/capas/sade.jfif",
    trecho: "Refrão super decração de amor ativar!!!!!",
    link: "https://open.spotify.com/intl-pt/track/1oaaSrDJimABpOdCEbw2DJ?si=5e053a8de28d4f9a" },
  { titulo: "Me faz lembrar de você", artista: "Matuê", capa: "assets/capas/matui.jfif",
    trecho: "Refrão super decração de amor ativar!!!!!",
    link: "https://open.spotify.com/intl-pt/track/2ux3Sb90r5aA74nLMls1u0?si=ad8b93a7f6624748" },
  { titulo: "Me faz lembrar de nós", artista: "Matuê", capa: "assets/capas/matui.jfif",
    trecho: "Essa daqui passa a vibe da gente indo pra um rolê a noite, nsei explicar o porque",
    link: "https://open.spotify.com/intl-pt/track/2ux3Sb90r5aA74nLMls1u0?si=ad8b93a7f6624748" },

];
