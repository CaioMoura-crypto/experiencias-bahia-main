# Experiências Bahia

Plataforma independente de experiências turísticas na Ilha de Itaparica, Salvador, Baía de Todos-os-Santos e Morro de São Paulo. Site estático, sem build, preparado para o Cloudflare Pages.

## Estrutura

- `index.html` e pastas `experiencias/`, `experiencia/`, `roteiros/`, `sobre/`, `anfitrioes/`, `contato/` — páginas (HTML direto, sem framework)
- `assets/css/styles.css` — estilos
- `assets/js/app.js` — menu mobile e formulários que abrem o WhatsApp
- `assets/images/` — fotos próprias do anfitrião
- `CREDITOS-FOTOS.md` — fonte, autor e licença das fotos de lugares do Wikimedia Commons

## Como rodar

Sirva a pasta com qualquer servidor estático (ex.: `python3 -m http.server`) e abra no navegador. Não há dependências de build.

## Publicação (Cloudflare Pages)

Projeto Pages conectado a este repositório, branch `main`, framework preset **None**, build command vazio, output directory `/`.

## Reservas e contato

Botões de consulta e formulários abrem o WhatsApp comercial da plataforma com mensagem pré-preenchida. O site não processa pagamentos nem armazena cadastros. Nenhuma senha ou token deve ser colocado nos arquivos do site.
