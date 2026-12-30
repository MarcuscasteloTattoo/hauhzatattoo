/* =====================================================================
   DADOS DO SITE: quase todo o conteúdo muda aqui.
   Altere apenas o que está entre "aspas" e não apague as vírgulas.
   O título e a prévia do link (WhatsApp, Google) ficam no topo do index.html.
   ===================================================================== */
const DADOS = {

  /* ---------- 1. IDENTIDADE ---------- */
  nome:   "Kauhza",
  marca:  "Kauhza Tattoo",
  titulo: "Kauhza Tattoo | Traços Finos em Florianópolis",   // aba do navegador
  logo: "",                             // vazio = nome do estúdio em texto no banner. Com logo: "assets/logo.webp"
  estilo: { pt: "Traços Finos", en: "Fine Line", es: "Trazos Finos" },   // título grande do banner

  /* ---------- 2. CONTATO E LINKS ---------- */
  whatsapp:  "5547989210345",           // só números, com 55 + DDD
  instagram: "kauhza_tattoo",           // só o usuário, sem @

  /* ---------- LEADS E ANÚNCIOS (vazio = desligado) ----------
     Use sempre os endereços deste cliente, nunca os de outro site. */
  pixel:    "",                         // ID do Meta Pixel, só números
  webhook:  "",                         // webhook do Make
  planilha: "",                         // Apps Script da planilha de backup

  /* ---------- 3. ENDEREÇO ---------- */
  endereco: ["Loom Tattoo Gallery", "Av. Hercílio Luz, 639, sala 801", "Centro, Florianópolis/SC"],
  regiao:   "Loom Tattoo Gallery · Centro, Florianópolis/SC",   // dentro do quadro do mapa
  cidade:   "Centro, Florianópolis/SC",                          // rodapé
  linkMapa: "https://www.google.com/maps/search/?api=1&query=Av.%20Herc%C3%ADlio%20Luz%2C%20639%2C%20Centro%2C%20Florian%C3%B3polis%20-%20SC",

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

  /* ---------- 6. AVALIAÇÕES DO GOOGLE ----------
     lista: só avaliações reais, com o texto copiado do Google. Modelo de uma linha:
       { nome: "Cliente Google", meses: 2, texto: "texto copiado do Google" },
     (fotos: ["assets/foto.webp"] é opcional: só a foto que o cliente publicou, nunca uma do portfólio)
     Enquanto a lista estiver vazia, o site mostra os destaques no lugar dos depoimentos. */
  avaliacoes: {
    link:  "",                          // link do perfil no Google. Vazio = o link não aparece
    nota:  "5,0",
    total: "27",
    lista: [],
    destaques: {
      pt: ["Atendimento atencioso", "Mão leve", "Clientes que voltam"],
      en: ["Attentive service", "A light hand", "Clients who come back"],
      es: ["Atención cuidadosa", "Mano ligera", "Clientes que vuelven"],
    },
  },

  /* ---------- 7. TEXTOS DO SITE ----------
     {nome} {marca} {estilo} {nota} {total} são preenchidos com os dados acima. */
  textos: {
    pt: {
      descricao: "Tatuagens em traços finos, projetos personalizados a partir da sua ideia, com atendimento atencioso e mão leve, no Centro de Florianópolis.",
      letreiro: ["{estilo}", "Projetos personalizados", "Mão leve", "Atendimento atencioso", "Hora marcada", "Florianópolis"],
      banner: "Tatuagens em traços finos, projetos personalizados a partir da sua ideia, com atendimento atencioso e mão leve, no Centro de Florianópolis.",
      fotoBanner: "{nome} no sofá, com um tablet de desenho nas mãos",
      fotoSobre: "Retrato de {nome}, com tatuagens no pescoço e nos braços",
      sobre1: "Especialista em traços finos, com 8 anos de experiência.",
      sobre2: "Projetos personalizados a partir da ideia e da história de cada cliente, com atenção a cada detalhe.",
      avaliacoes: "O que clientes destacam nas avaliações do Google.",
      local: "Estúdio privado. Atendimento somente com hora marcada.",
      orcamentoTitulo: "Peça seu orçamento",
      orcamentoTexto: "Cada projeto é único. Envie sua ideia, tamanho aproximado e local do corpo para receber seu orçamento.",
      orcamentoChamada: "Preencha abaixo e continue pelo WhatsApp",
      botao: "Quero receber meu orçamento",
      whatsapp: "Olá Kau, vim pelo site e gostaria de um orçamento!",
    },
    en: {
      descricao: "Fine line tattoos, custom projects based on your idea, with attentive service and a light hand, in downtown Florianópolis.",
      letreiro: ["{estilo}", "Custom projects", "Light hand", "Attentive service", "By appointment", "Florianópolis"],
      banner: "Fine line tattoos, custom projects based on your idea, with attentive service and a light hand, in downtown Florianópolis.",
      fotoBanner: "{nome} on a sofa, holding a drawing tablet",
      fotoSobre: "Portrait of {nome}, with tattoos on the neck and arms",
      sobre1: "Fine line specialist with 8 years of experience.",
      sobre2: "Custom projects based on each client's idea and story, with attention to every detail.",
      avaliacoes: "What clients highlight in their Google reviews.",
      local: "Private studio. Visits by appointment only.",
      orcamentoTitulo: "Get your quote",
      orcamentoTexto: "Every project is unique. Send your idea, approximate size and body placement to get your quote.",
      orcamentoChamada: "Fill in below and continue on WhatsApp",
      botao: "Get my quote",
      whatsapp: "Hi Kau, I came from the website and I'd like a quote!",
    },
    es: {
      descricao: "Tatuajes de trazos finos, proyectos personalizados a partir de tu idea, con atención cuidadosa y mano ligera, en el Centro de Florianópolis.",
      letreiro: ["{estilo}", "Proyectos personalizados", "Mano ligera", "Atención cuidadosa", "Con cita previa", "Florianópolis"],
      banner: "Tatuajes de trazos finos, proyectos personalizados a partir de tu idea, con atención cuidadosa y mano ligera, en el Centro de Florianópolis.",
      fotoBanner: "{nome} en un sofá, con una tableta de dibujo en las manos",
      fotoSobre: "Retrato de {nome}, con tatuajes en el cuello y los brazos",
      sobre1: "Especialista en trazos finos, con 8 años de experiencia.",
      sobre2: "Proyectos personalizados a partir de la idea y la historia de cada cliente, con atención a cada detalle.",
      avaliacoes: "Lo que los clientes destacan en las reseñas de Google.",
      local: "Estudio privado. Atención solo con cita previa.",
      orcamentoTitulo: "Pide tu presupuesto",
      orcamentoTexto: "Cada proyecto es único. Envía tu idea, el tamaño aproximado y la zona del cuerpo para recibir tu presupuesto.",
      orcamentoChamada: "Completa abajo y continúa por WhatsApp",
      botao: "Quiero recibir mi presupuesto",
      whatsapp: "¡Hola Kau! Vengo del sitio web y me gustaría un presupuesto.",
    },
  },
};
