/* =====================================================================
   DADOS DO TATUADOR: para trocar de tatuador, edite SÓ este arquivo,
   as fotos da pasta assets/ e o bloco marcado no topo do index.html.

   Regras: altere apenas o que está entre "aspas" e não apague as vírgulas.
   Tudo que está entre [colchetes] ainda precisa ser preenchido.
   ===================================================================== */
const DADOS = {

  /* ---------- 1. IDENTIDADE ---------- */
  nome:   "Kauhza",                     // como aparece nas frases. Ex.: "João Silva"
  marca:  "Kauhza Tattoo",              // topo, rodapé e aba. Ex.: "João Silva Tattoo"
  genero: "m",                          // "m" = o tatuador   |   "f" = a tatuadora

  logo: "",                             // vazio = nome do estúdio em texto no banner. Com logo: "assets/logo.webp"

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
     Cada linha de idioma é: ["título", "frase do card", "descrição da foto ampliada"]. Pode ter mais ou menos projetos (mínimo 4). */
  projetos: [
    { foto: "assets/rosas-quadril.webp", pt: ["Rosas no quadril", "Traço fino que acompanha a curva do corpo, em projeto personalizado.", "Rosas em preto e cinza no quadril e na coxa, com botão e folhagens"], en: ["Roses on the hip", "Fine lines that follow the curve of the body, in a custom project.", "Black and grey roses on the hip and thigh, with a bud and foliage"], es: ["Rosas en la cadera", "Trazo fino que acompaña la curva del cuerpo, en un proyecto personalizado.", "Rosas en negro y gris en la cadera y el muslo, con capullo y follaje"] },
    { foto: "assets/lirios-braco.webp", pt: ["Ramo de lírios", "Traço fino e pontilhismo, em composição criada sob medida para o braço.", "Ramo de lírios com sombreado em pontilhismo na parte interna do braço"], en: ["Lily branch", "Fine lines and dotwork, in a composition custom-made for the arm.", "Branch of lilies with dotwork shading on the inner arm"], es: ["Ramo de lirios", "Trazo fino y puntillismo, en una composición hecha a medida para el brazo.", "Ramo de lirios con sombreado en puntillismo en la parte interna del brazo"] },
    { foto: "assets/crisantemo-antebraco.webp", pt: ["Crisântemo", "Pétalas em traço fino e sombra, em desenho personalizado para o antebraço.", "Crisântemo em traço preto com sombreado, cobrindo o antebraço"], en: ["Chrysanthemum", "Petals in fine lines and shading, custom-drawn for the forearm.", "Chrysanthemum in black linework with shading, covering the forearm"], es: ["Crisantemo", "Pétalos en trazo fino y sombra, en un diseño personalizado para el antebrazo.", "Crisantemo en trazo negro con sombreado, cubriendo el antebrazo"] },
    { foto: "assets/pets-antebraco.webp", pt: ["Retratos de pets", "Traço fino em cada detalhe, em projeto personalizado com os pets da família.", "Retratos de um cachorro e três gatos com ramos e linhas geométricas no antebraço"], en: ["Pet portraits", "Fine lines in every detail, in a custom project with the family pets.", "Portraits of a dog and three cats with branches and geometric lines on the forearm"], es: ["Retratos de mascotas", "Trazo fino en cada detalle, en un proyecto personalizado con las mascotas de la familia.", "Retratos de un perro y tres gatos con ramas y líneas geométricas en el antebrazo"] },
  ],

  /* ---------- 6. PORTFÓLIO ----------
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

  /* ---------- 7. AVALIAÇÕES DO GOOGLE ----------
     Use só avaliações reais, copiadas do perfil do tatuador no Google.
     meses = há quantos meses foi escrita. fotos é opcional (até 2) e deve ser a foto
     que o cliente publicou na avaliação, nunca uma do portfólio.
     Quebra de linha dentro do texto: \n
     Sem avaliações ainda? Deixe lista: [] e a seção inteira some do site. */
  avaliacoes: {
    link:  "",                          // link do perfil no Google
    nota:  "[0,0]",                     // Ex.: "5,0"
    total: "[00]",                      // Ex.: "31"
    lista: [
      { nome: "[Nome do cliente 1]", meses: 1, texto: "[Cole aqui o texto da avaliação do Google.]", fotos: ["assets/avaliacao-1.webp?v=8"] },
      { nome: "[Nome do cliente 2]", meses: 2, texto: "[Cole aqui o texto da avaliação do Google.]", fotos: ["assets/avaliacao-2.webp?v=8"] },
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
      descricao: "Tatuagens em {estilo}, com riqueza de detalhes e projetos personalizados. Conheça o trabalho de {nome} e solicite seu orçamento pelo WhatsApp.",
      letreiro: ["{estilo}", "Detalhismo", "Profundidade", "Contraste", "Projetos personalizados", "Exclusividade"],
      banner: "Tatuagens em {estilo}, com profundidade, contraste e riqueza de detalhes em cada projeto personalizado.",
      fotoBanner: "{nome} no sofá do estúdio, com um tablet de desenho nas mãos",
      fotoSobre: "Retrato de {nome}, com tatuagens no pescoço e nos braços",
      sobre1: "Sou {nome}, especialista em {estilo}.",
      sobre2: "Cada projeto é criado de forma personalizada, a partir da sua ideia e da sua história, com atenção a cada sombra, textura e detalhe.",
      sobre3: "Vamos juntos transformar suas ideias em arte?",
      avaliacoes: "Avaliações reais de quem já tatuou com {nome}, direto do Google.",
      local: "Estúdio privado. Atendimento somente com hora marcada.",
      precoTitulo: "Qual o valor médio de uma tatuagem com {nome}?",
      precoTexto: "Uma tatuagem com <strong>{nome}</strong> custa em média de <strong>{preco}</strong>, <strong>{sessao}</strong>.",
      precoChamada: "Solicite seu orçamento se cadastrando abaixo",
      botao: "Quero receber meu orçamento",
      whatsapp: "Olá, vim pelo site de {nome} e quero fazer minha tatuagem!",
    },
    en: {
      descricao: "Tattoos in {estilo}, rich in detail, with custom projects. Discover the work of tattoo artist {nome} and request your quote on WhatsApp.",
      letreiro: ["{estilo}", "Attention to detail", "Depth", "Contrast", "Custom projects", "Exclusivity"],
      banner: "Tattoos in {estilo}, with depth, contrast and rich detail in every custom project.",
      fotoBanner: "{nome} on the studio sofa, holding a drawing tablet",
      fotoSobre: "Portrait of {nome}, with tattoos on the neck and arms",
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
      fotoBanner: "{nome} en el sofá del estudio, con una tableta de dibujo en las manos",
      fotoSobre: "Retrato de {nome}, con tatuajes en el cuello y los brazos",
      sobre1: "Soy {nome}, especialista en {estilo}.",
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
