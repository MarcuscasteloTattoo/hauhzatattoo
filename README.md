# Kauhza Tattoo

Site estático de Kauhza: banner, projetos recentes, portfólio, "Quem sou eu", avaliações do Google, localização e formulário de orçamento que abre o WhatsApp. Em português, inglês e espanhol (`?lang=en` e `?lang=es` abrem direto no idioma). Não precisa de build.

## Onde editar

- `dados.js`: nome, estilo, WhatsApp, Instagram, endereço, preço, projetos, portfólio, avaliações, textos, Pixel, webhook e planilha.
- `assets/`: fotos. `banner.webp` 1400 x 2100 (computador), `banner-celular.webp` 800 x 1333 (celular, rosto no terço de cima), `logo.webp` branco com fundo transparente, retrato 800 x 1000, projetos e portfólio 900 x 1125, até 300 KB cada. Cada foto de projeto ou portfólio precisa de uma cópia menor com `-480` no nome (480 x 600), usada no celular.
- Topo do `index.html`, bloco "TROCAR POR TATUADOR": título e texto da prévia do link no WhatsApp.

O que está entre `[colchetes]` ainda precisa ser preenchido.

## Vídeo do banner

`assets/banner-video.mp4`: vertical, sem áudio, H.264, até uns 2 MB. A foto (`banner.webp` e `banner-celular.webp`) aparece enquanto ele carrega, ou no lugar dele se o navegador bloquear o vídeo ou o visitante pedir menos movimento.

## Formulário e tracking

Campos em `dados.js`; vazio = desligado.

- `whatsapp`: obrigatório. Sem ele, o formulário avisa e não envia nada.
- `webhook` (Make): recebe `event_id`, `nome`, `whatsapp`, `whatsapp_numero`, `idioma`, `pagina`, `data_envio`, UTMs, `fbclid`, `gclid`, `fbp` e `fbc`. Se demorar mais de 4 segundos, o WhatsApp abre mesmo assim.
- `planilha` (Apps Script): recebe os mesmos dados em JSON, em paralelo.
- `pixel`: `PageView` ao abrir; `Lead` uma vez, só depois do formulário válido e do webhook responder (sem webhook, vale o formulário válido); `Contact` em link de WhatsApp ou telefone fora do formulário. O mesmo contato em 24 horas não gera outro `Lead`.

## Publicar no GitHub Pages

Settings → Pages → *Deploy from a branch* → `main` / `(root)`.

## Cache

Ao mudar `dados.js` ou trocar uma foto mantendo o nome, aumente o número `?v=` no `index.html` (ou no caminho da foto). Assim o navegador busca a versão nova na hora.
