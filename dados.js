/* =====================================================================
   DADOS DO TATUADOR: para trocar de tatuador, edite SÓ este arquivo,
   as fotos da pasta assets/ e o bloco marcado no topo do index.html.

   Regras: altere apenas o que está entre "aspas" e não apague as vírgulas.
   Tudo que está entre [colchetes] ainda precisa ser preenchido.
   ===================================================================== */
const DADOS = {

  /* ---------- 1. IDENTIDADE ---------- */
  nome:   "Hauhza",                     // como aparece nas frases. Ex.: "João Silva"
  marca:  "Hauhza Tattoo",              // topo, rodapé e aba. Ex.: "João Silva Tattoo"
  genero: "m",                          // "m" = o tatuador   |   "f" = a tatuadora

  /* título grande do banner; também entra nas frases do site */
  estilo: {
    pt: "[estilo principal]",           // Ex.: "realismo preto & cinza", "fineline", "old school"
    en: "[main style]",
    es: "[estilo principal]",
  },

  /* ---------- 2. CONTATO E LINKS ---------- */
  whatsapp:  "",                        // só números, com 55 + DDD. Ex.: "5521999998888"
  instagram: "",                        // só o usuário, sem @. Ex.: "joaosilvatattoo"

  /* ---------- LEADS E ANÚNCIOS (vazio = desligado) ----------
     Use sempre os endereços deste cliente, nunca os de outro site. */
  pixel:    "",                         // ID do Meta Pixel, só números
  webhook:  "",                         // webhook do Make
  planilha: "",                         // Apps Script da planilha de backup

  /* ---------- 3. ENDEREÇO ---------- */
  endereco: ["[Rua, número – Bairro]", "[Cidade – UF, CEP]"],
  regiao:   "[Bairro · Cidade – UF]",   // texto dentro do quadro do mapa
  linkMapa: "",                         // link do Google Maps. Vazio = quadro sem link

  /* ---------- 4. PREÇO ---------- */
  preco: {
    pt: "[R$0.000 a R$0.000]",
    en: "[R$0,000 to R$0,000]",
    es: "[R$0.000 a R$0.000]",
  },
  sessao: {
    pt: "[sessão de 0 a 0 horas]",
    en: "[0 to 0 hour session]",
    es: "[sesión de 0 a 0 horas]",
  },

  /* ---------- 5. CARROSSEL "PROJETOS RECENTES" ----------
     Cada linha de idioma é: ["título", "descrição"]. Pode ter mais ou menos projetos (mínimo 4). */
  projetos: [
    { foto: "assets/projeto-1.webp", pt: ["[Projeto 1]", "[Descreva a tatuagem: tema, técnica e parte do corpo.]"], en: ["[Project 1]", "[Describe the tattoo: theme, technique and body part.]"], es: ["[Proyecto 1]", "[Describe el tatuaje: tema, técnica y parte del cuerpo.]"] },
    { foto: "assets/projeto-2.webp", pt: ["[Projeto 2]", "[Descreva a tatuagem: tema, técnica e parte do corpo.]"], en: ["[Project 2]", "[Describe the tattoo: theme, technique and body part.]"], es: ["[Proyecto 2]", "[Describe el tatuaje: tema, técnica y parte del cuerpo.]"] },
    { foto: "assets/projeto-3.webp", pt: ["[Projeto 3]", "[Descreva a tatuagem: tema, técnica e parte do corpo.]"], en: ["[Project 3]", "[Describe the tattoo: theme, technique and body part.]"], es: ["[Proyecto 3]", "[Describe el tatuaje: tema, técnica y parte del cuerpo.]"] },
    { foto: "assets/projeto-4.webp", pt: ["[Projeto 4]", "[Descreva a tatuagem: tema, técnica e parte do corpo.]"], en: ["[Project 4]", "[Describe the tattoo: theme, technique and body part.]"], es: ["[Proyecto 4]", "[Describe el tatuaje: tema, técnica y parte del cuerpo.]"] },
  ],

  /* ---------- 6. PORTFÓLIO ----------
     O texto aparece embaixo da foto ampliada. Pode ter quantas fotos quiser. */
  portfolio: [
    { foto: "assets/portfolio-01.webp", pt: "[Descrição da foto 1]",  en: "[Photo 1 description]",  es: "[Descripción de la foto 1]" },
    { foto: "assets/portfolio-02.webp", pt: "[Descrição da foto 2]",  en: "[Photo 2 description]",  es: "[Descripción de la foto 2]" },
    { foto: "assets/portfolio-03.webp", pt: "[Descrição da foto 3]",  en: "[Photo 3 description]",  es: "[Descripción de la foto 3]" },
    { foto: "assets/portfolio-04.webp", pt: "[Descrição da foto 4]",  en: "[Photo 4 description]",  es: "[Descripción de la foto 4]" },
    { foto: "assets/portfolio-05.webp", pt: "[Descrição da foto 5]",  en: "[Photo 5 description]",  es: "[Descripción de la foto 5]" },
    { foto: "assets/portfolio-06.webp", pt: "[Descrição da foto 6]",  en: "[Photo 6 description]",  es: "[Descripción de la foto 6]" },
    { foto: "assets/portfolio-07.webp", pt: "[Descrição da foto 7]",  en: "[Photo 7 description]",  es: "[Descripción de la foto 7]" },
    { foto: "assets/portfolio-08.webp", pt: "[Descrição da foto 8]",  en: "[Photo 8 description]",  es: "[Descripción de la foto 8]" },
    { foto: "assets/portfolio-09.webp", pt: "[Descrição da foto 9]",  en: "[Photo 9 description]",  es: "[Descripción de la foto 9]" },
    { foto: "assets/portfolio-10.webp", pt: "[Descrição da foto 10]", en: "[Photo 10 description]", es: "[Descripción de la foto 10]" },
  ],

  /* ---------- 7. AVALIAÇÕES DO GOOGLE ----------
     Use só avaliações reais, copiadas do perfil do tatuador no Google.
     meses = há quantos meses foi escrita. fotos é opcional (até 2).
     Quebra de linha dentro do texto: \n
     Sem avaliações ainda? Deixe lista: [] e a seção inteira some do site. */
  avaliacoes: {
    link:  "",                          // link do perfil no Google
    nota:  "[0,0]",                     // Ex.: "5,0"
    total: "[00]",                      // Ex.: "31"
    lista: [
      { nome: "[Nome do cliente 1]", meses: 1, texto: "[Cole aqui o texto da avaliação do Google.]", fotos: ["assets/avaliacao-1.webp"] },
      { nome: "[Nome do cliente 2]", meses: 2, texto: "[Cole aqui o texto da avaliação do Google.]", fotos: ["assets/avaliacao-2.webp"] },
      { nome: "[Nome do cliente 3]", meses: 3, texto: "[Cole aqui o texto da avaliação do Google.]" },
      { nome: "[Nome do cliente 4]", meses: 4, texto: "[Cole aqui o texto da avaliação do Google.]" },
    ],
  },

  /* ---------- 8. TEXTOS DO SITE ----------
     Já funcionam para qualquer tatuador; mude se quiser personalizar.
     Os códigos entre {chaves} são preenchidos sozinhos com os dados acima:
     {nome} {marca} {estilo} {preco} {sessao} {nota} {total}
     {o} = o/a   {tatuador} = tatuador/tatuadora   {especializado} = especializado/especializada */
  textos: {
    pt: {
      descricao: "Tatuagens em {estilo}, com riqueza de detalhes e projetos personalizados. Conheça o trabalho d{o} {tatuador} {nome} e solicite seu orçamento pelo WhatsApp.",
      letreiro: ["{estilo}", "Detalhismo", "Profundidade", "Contraste", "Projetos personalizados", "Exclusividade"],
      banner: "Tatuagens em {estilo}, com profundidade, contraste e riqueza de detalhes em cada projeto personalizado.",
      fotoBanner: "{nome} tatuando no estúdio",
      fotoSobre: "Retrato de {nome}",
      sobre1: "Sou {o} {nome}, {tatuador} {especializado} em {estilo}.",
      sobre2: "Cada projeto é criado de forma personalizada, a partir da sua ideia e da sua história, com atenção a cada sombra, textura e detalhe.",
      sobre3: "Vamos juntos transformar suas ideias em arte?",
      avaliacoes: "Avaliações reais de quem já tatuou com {o} {nome}, direto do Google.",
      local: "Estúdio privado. Atendimento somente com hora marcada.",
      precoTitulo: "Qual o valor médio de uma tatuagem com {o} {nome}?",
      precoTexto: "Uma tatuagem com {o} <strong>{nome}</strong> custa em média de <strong>{preco}</strong>, <strong>{sessao}</strong>.",
      precoChamada: "Solicite seu orçamento se cadastrando abaixo",
      botao: "Quero receber meu orçamento",
      whatsapp: "Olá, vim pelo site d{o} {nome} e quero fazer minha tatuagem!",
    },
    en: {
      descricao: "Tattoos in {estilo}, rich in detail, with custom projects. Discover the work of tattoo artist {nome} and request your quote on WhatsApp.",
      letreiro: ["{estilo}", "Attention to detail", "Depth", "Contrast", "Custom projects", "Exclusivity"],
      banner: "Tattoos in {estilo}, with depth, contrast and rich detail in every custom project.",
      fotoBanner: "{nome} tattooing in the studio",
      fotoSobre: "Portrait of {nome}",
      sobre1: "I'm {nome}, a tattoo artist specializing in {estilo}.",
      sobre2: "Every project is custom-made from your idea and your story, with attention to every shadow, texture and detail.",
      sobre3: "Shall we turn your ideas into art together?",
      avaliacoes: "Real reviews from people who got tattooed by {nome}, straight from Google. (Reviews shown in their original Portuguese.)",
      local: "Private studio. Visits by appointment only.",
      precoTitulo: "What is the average price of a tattoo with {nome}?",
      precoTexto: "A tattoo with <strong>{nome}</strong> costs on average <strong>{preco}</strong> (Brazilian reais), <strong>{sessao}</strong>.",
      precoChamada: "Request your quote by signing up below",
      botao: "Get my quote",
      whatsapp: "Hi, I came from {nome}'s website and I'd like to get a tattoo!",
    },
    es: {
      descricao: "Tatuajes en {estilo}, con gran riqueza de detalles y proyectos personalizados. Conoce el trabajo de {nome} y solicita tu presupuesto por WhatsApp.",
      letreiro: ["{estilo}", "Detallismo", "Profundidad", "Contraste", "Proyectos personalizados", "Exclusividad"],
      banner: "Tatuajes en {estilo}, con profundidad, contraste y gran riqueza de detalles en cada proyecto personalizado.",
      fotoBanner: "{nome} tatuando en el estudio",
      fotoSobre: "Retrato de {nome}",
      sobre1: "Soy {nome}, {tatuador} {especializado} en {estilo}.",
      sobre2: "Cada proyecto se crea de forma personalizada, a partir de tu idea y tu historia, con atención a cada sombra, textura y detalle.",
      sobre3: "¿Transformamos juntos tus ideas en arte?",
      avaliacoes: "Reseñas reales de quienes ya se tatuaron con {nome}, directo de Google. (Reseñas en su portugués original.)",
      local: "Estudio privado. Atención solo con cita previa.",
      precoTitulo: "¿Cuál es el precio promedio de un tatuaje con {nome}?",
      precoTexto: "Un tatuaje con <strong>{nome}</strong> cuesta en promedio <strong>{preco}</strong> (reales brasileños), <strong>{sessao}</strong>.",
      precoChamada: "Solicita tu presupuesto registrándote abajo",
      botao: "Quiero recibir mi presupuesto",
      whatsapp: "¡Hola! Vengo del sitio web de {nome} y quiero hacerme un tatuaje.",
    },
  },
};
