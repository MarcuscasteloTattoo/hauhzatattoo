/* =====================================================================
   DADOS DO SITE: quase todo o conteúdo muda aqui.
   Altere apenas o que está entre "aspas" e não apague as vírgulas.
   O título e a prévia do link (WhatsApp, Google) ficam no topo do index.html.
   ===================================================================== */
const DADOS = {

  /* ---------- 1. IDENTIDADE ---------- */
  nome:   "Kauhza",
  marca:  "Kauhza Tattoo",
  titulo: "Kauhza Tattoo | Traços Finos",   // aba do navegador
  logo: "",                             // vazio = nome do estúdio em texto no banner. Com logo: "assets/logo.webp"
  estilo: { pt: "traços finos", en: "fine line", es: "trazos finos" },   // título grande do banner

  /* ---------- 2. CONTATO E LINKS ---------- */
  whatsapp:  "5547989210345",           // só números, com 55 + DDD
  instagram: "kauhza_tattoo",           // só o usuário, sem @

  /* ---------- LEADS E ANÚNCIOS (vazio = desligado) ----------
     Use sempre os endereços deste cliente, nunca os de outro site. */
  pixel:    "",                         // ID do Meta Pixel, só números
  webhook:  "",                         // webhook do Make
  planilha: "",                         // Apps Script da planilha de backup

  /* ---------- 3. ENDEREÇO ---------- */
  endereco: ["Av. Hercílio Luz, 639 – sala 801, Centro", "Florianópolis – SC, 88020-000"],
  regiao:   "Centro · Florianópolis – SC",      // dentro do quadro do mapa
  linkMapa: "https://www.google.com/maps/search/?api=1&query=Av.%20Herc%C3%ADlio%20Luz%2C%20639%2C%20Centro%2C%20Florian%C3%B3polis%20-%20SC%2C%2088020-000",

  /* ---------- PREÇO (a confirmar com a cliente) ----------
     Troque o que está entre colchetes. Ex.: preco "R$0.000 a R$0.000" e sessao "0 a 0 horas" */
  preco:  { pt: "[VALOR A CONFIRMAR COM A CLIENTE]", en: "[PRICE TO BE CONFIRMED]", es: "[VALOR A CONFIRMAR]" },
  sessao: { pt: "[DURAÇÃO A CONFIRMAR]", en: "[DURATION TO BE CONFIRMED]", es: "[DURACIÓN A CONFIRMAR]" },

  /* ---------- 4. CARROSSEL "PROJETOS RECENTES" ----------
     Cada idioma é: ["título", "frase do card", "descrição da foto ampliada"]. Mínimo de 4 projetos. */
  projetos: [
    { foto: "assets/rosas-quadril.webp", pt: ["Rosas no quadril", "Traço fino que acompanha a curva do corpo, em projeto personalizado.", "Rosas em preto e cinza no quadril e na coxa, com botão e folhagens"], en: ["Roses on the hip", "Fine lines that follow the curve of the body, in a custom project.", "Black and grey roses on the hip and thigh, with a bud and foliage"], es: ["Rosas en la cadera", "Trazo fino que acompaña la curva del cuerpo, en un proyecto personalizado.", "Rosas en negro y gris en la cadera y el muslo, con capullo y follaje"] },
    { foto: "assets/lirios-braco.webp", pt: ["Ramo de lírios", "Traço fino e pontilhismo, em composição criada sob medida para o braço.", "Ramo de lírios com sombreado em pontilhismo na parte interna do braço"], en: ["Lily branch", "Fine lines and dotwork, in a composition custom-made for the arm.", "Branch of lilies with dotwork shading on the inner arm"], es: ["Ramo de lirios", "Trazo fino y puntillismo, en una composición hecha a medida para el brazo.", "Ramo de lirios con sombreado en puntillismo en la parte interna del brazo"] },
    { foto: "assets/crisantemo-antebraco.webp", pt: ["Crisântemo", "Pétalas em traço fino e sombra, em desenho personalizado para o antebraço.", "Crisântemo em traço preto com sombreado, cobrindo o antebraço"], en: ["Chrysanthemum", "Petals in fine lines and shading, custom-drawn for the forearm.", "Chrysanthemum in black linework with shading, covering the forearm"], es: ["Crisantemo", "Pétalos en trazo fino y sombra, en un diseño personalizado para el antebrazo.", "Crisantemo en trazo negro con sombreado, cubriendo el antebrazo"] },
    { foto: "assets/pets-antebraco.webp", pt: ["Retratos de pets", "Traço fino em cada detalhe, em projeto personalizado com os pets da família.", "Retratos de um cachorro e três gatos com ramos e linhas geométricas no antebraço"], en: ["Pet portraits", "Fine lines in every detail, in a custom project with the family pets.", "Portraits of a dog and three cats with branches and geometric lines on the forearm"], es: ["Retratos de mascotas", "Trazo fino en cada detalle, en un proyecto personalizado con las mascotas de la familia.", "Retratos de un perro y tres gatos con ramas y líneas geométricas en el antebrazo"] },
  ],

  /* ---------- 5. PORTFÓLIO ----------
     O texto aparece embaixo da foto ampliada. Use 6, 12 ou 18 fotos: assim a grade
     fecha certinho no computador (3 por fileira) e no celular (2 por fileira).
     Não repita aqui as fotos de "Projetos recentes". */
  portfolio: [
    { foto: "assets/peonias-antebraco.webp", pt: "Peônias e folhas em preto e cinza, do cotovelo ao punho", en: "Black and grey peonies and leaves, from elbow to wrist", es: "Peonías y hojas en negro y gris, del codo a la muñeca" },
    { foto: "assets/andorinhas-antebraco.webp", pt: "Andorinhas, mãos que quase se tocam e a frase One life, one chance no antebraço", en: "Swallows, two hands almost touching and the phrase One life, one chance on the forearm", es: "Golondrinas, manos que casi se tocan y la frase One life, one chance en el antebrazo" },
    { foto: "assets/retrato-familia.webp", pt: "Retrato minimalista de casal de noivos com flores e nomes no antebraço", en: "Minimalist portrait of a bride and groom with flowers and names on the forearm", es: "Retrato minimalista de una pareja de novios con flores y nombres en el antebrazo" },
    { foto: "assets/nossa-senhora.webp", pt: "Nossa Senhora Aparecida em traço fino com auréola pontilhada no antebraço", en: "Fine line Our Lady of Aparecida with a dotted halo on the forearm", es: "Nuestra Señora Aparecida en línea fina con aureola punteada en el antebrazo" },
    { foto: "assets/flores-em-dupla.webp", pt: "Tatuagem em dupla: flores com datas no antebraço", en: "Matching tattoos: flowers with dates on the forearms", es: "Tatuaje en pareja: flores con fechas en el antebrazo" },
    { foto: "assets/escrita-homenagem.webp", pt: "Escrita à mão reproduzida do papel para a pele, em traço fino", en: "Handwriting reproduced from paper to skin in fine line", es: "Escritura a mano reproducida del papel a la piel, en línea fina" },
  ],

  /* ---------- 6. AVALIAÇÕES ----------
     Só avaliações reais, da página de avaliações da Kauhza.
     Opcionais: meses: 2 (há quantos meses) e fotos: ["assets/foto.webp"] (só a que o cliente enviou). */
  avaliacoes: {
    link:  "https://kauhza-tattoo.mysoftr.app/avaliacoes",
    nota:  "5,0",
    total: "27",
    lista: [
      { nome: "Maria Eduarda Kreusch de Andrade", texto: "Amo o trabalho da Kauana, todas as 9 tatuagens que tenho fiz com ela e com certeza quero fazer mais. O trabalho dela é impecável" },
      { nome: "Naiana Nagel", texto: "A Kau é super atenciosa! Fui muito bem recebida e acolhida desde o primeiro momento. Além de ser uma profissional incrível, transmite muito carinho e cuidado em cada detalhe. Amei a experiência e super recomendo!" },
      { nome: "Maiara Hoffmann", texto: "Profissional incrível. Depois que comecei a fazer minhas tattoos com ela, não troquei mais de estúdio. Super recomendo e indico." },
      { nome: "Cristina Natacha Marchi Julia", texto: "Ela foi super gentil e educada comigo, fiz a tatuagem na mão, doeu um pouco mas a mão dela é bem leve então não dói tanto. Gostei muito de conversar com ela, faria outra tatuagem com ela sim" },
    ],
  },

  /* ---------- 7. TEXTOS DO SITE ----------
     {nome} {marca} {estilo} {preco} {sessao} {nota} {total} são preenchidos com os dados acima. */
  textos: {
    pt: {
      descricao: "Tatuagens em traços finos, com riqueza de detalhes e projetos personalizados. Conheça o trabalho da tatuadora {nome} e solicite seu orçamento pelo WhatsApp.",
      letreiro: ["{estilo}", "Detalhismo", "Profundidade", "Contraste", "Projetos personalizados", "Exclusividade"],
      banner: "Tatuagens em traços finos, com delicadeza, precisão e riqueza de detalhes em cada projeto personalizado.",
      fotoBanner: "{nome} no sofá, com um tablet de desenho nas mãos",
      fotoSobre: "Retrato de {nome}, com tatuagens no pescoço e nos braços",
      sobre1: "Sou a {nome}, tatuadora especializada em traços finos.",
      sobre2: "Cada projeto é criado de forma personalizada, a partir da sua ideia e da sua história, com atenção a cada linha, textura e detalhe.",
      sobre3: "Vamos juntos transformar suas ideias em arte?",
      avaliacoes: "Avaliações reais de quem já tatuou com a {nome}.",
      local: "Estúdio privado. Atendimento somente com hora marcada.",
      orcamentoTitulo: "Qual o valor médio de uma tatuagem com a {nome}?",
      orcamentoTexto: "Uma tatuagem com a <strong>{nome}</strong> custa em média de <strong>{preco}</strong>, <strong>sessão de {sessao}</strong>.",
      orcamentoChamada: "Solicite seu orçamento se cadastrando abaixo",
      botao: "Quero receber meu orçamento",
      whatsapp: "Olá Kau, vim pelo site e gostaria de um orçamento!",
    },
    en: {
      descricao: "Fine line tattoos, rich in detail, with custom projects. Discover the work of tattoo artist {nome} and request your quote on WhatsApp.",
      letreiro: ["{estilo}", "Attention to detail", "Depth", "Contrast", "Custom projects", "Exclusivity"],
      banner: "Fine line tattoos with delicacy, precision and rich detail in every custom project.",
      fotoBanner: "{nome} on a sofa, holding a drawing tablet",
      fotoSobre: "Portrait of {nome}, with tattoos on the neck and arms",
      sobre1: "I'm {nome}, a tattoo artist specializing in fine line.",
      sobre2: "Every project is custom-made from your idea and your story, with attention to every line, texture and detail.",
      sobre3: "Shall we turn your ideas into art together?",
      avaliacoes: "Real reviews from people who got tattooed by {nome}. (Reviews shown in their original Portuguese.)",
      local: "Private studio. Visits by appointment only.",
      orcamentoTitulo: "What is the average price of a tattoo with {nome}?",
      orcamentoTexto: "A tattoo with <strong>{nome}</strong> costs on average <strong>{preco}</strong>, <strong>session length: {sessao}</strong>.",
      orcamentoChamada: "Request your quote by signing up below",
      botao: "Get my quote",
      whatsapp: "Hi Kau, I came from the website and I'd like a quote!",
    },
    es: {
      descricao: "Tatuajes de trazos finos, con gran riqueza de detalles y proyectos personalizados. Conoce el trabajo de la tatuadora {nome} y solicita tu presupuesto por WhatsApp.",
      letreiro: ["{estilo}", "Detallismo", "Profundidad", "Contraste", "Proyectos personalizados", "Exclusividad"],
      banner: "Tatuajes de trazos finos, con delicadeza, precisión y gran riqueza de detalles en cada proyecto personalizado.",
      fotoBanner: "{nome} en un sofá, con una tableta de dibujo en las manos",
      fotoSobre: "Retrato de {nome}, con tatuajes en el cuello y los brazos",
      sobre1: "Soy {nome}, tatuadora especializada en trazos finos.",
      sobre2: "Cada proyecto se crea de forma personalizada, a partir de tu idea y tu historia, con atención a cada línea, textura y detalle.",
      sobre3: "¿Transformamos juntos tus ideas en arte?",
      avaliacoes: "Reseñas reales de quienes ya se tatuaron con {nome}. (Reseñas en su portugués original.)",
      local: "Estudio privado. Atención solo con cita previa.",
      orcamentoTitulo: "¿Cuál es el precio promedio de un tatuaje con {nome}?",
      orcamentoTexto: "Un tatuaje con <strong>{nome}</strong> cuesta en promedio <strong>{preco}</strong>, <strong>sesión de {sessao}</strong>.",
      orcamentoChamada: "Solicita tu presupuesto registrándote abajo",
      botao: "Quiero recibir mi presupuesto",
      whatsapp: "¡Hola Kau! Vengo del sitio web y me gustaría un presupuesto.",
    },
  },
};
