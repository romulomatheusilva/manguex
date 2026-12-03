# Histórico de versões

Formato: [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). Versões no padrão MAJOR.MINOR.PATCH.

## [3.2.2] - 2026-12-02
### Mudado
- Fotos de perfil de Rômulo e Júlio agora são circulares, com borda laranja, e mostram uma silhueta até as fotos reais entrarem (`assets/romulo.jpg` e `assets/julio.jpg`).

## [3.2.1] - 2026-12-02
### Mudado
- Painéis de Rômulo e Júlio bem menores: foto quadrada de 96 px ao lado do texto.

## [3.2.0] - 2026-12-02
### Adicionado
- Sobre: dois painéis lado a lado, um para Rômulo e outro para Júlio, com espaço para foto (por enquanto a inicial) e um texto curto. Textos provisórios até eles mandarem os próprios.

## [3.1.2] - 2026-12-02
### Mudado
- Sobre: o item "Quem responde" passou a se chamar "Desenvolvedores".

## [3.1.1] - 2026-12-02
### Mudado
- Botão de WhatsApp do menu menor, verde e com ícone de conversa; texto encurtado para "WhatsApp" (leitores de tela continuam ouvindo "Chamar no WhatsApp").

## [3.1.0] - 2026-12-02
### Mudado
- CSS e JavaScript saíram do `index.html` para `css/site.css` e `js/site.js` (diffs menores e cache melhor).
- CSP mais restrita: scripts só de arquivos do próprio site (`script-src 'self'`, sem `unsafe-inline`).
- Projeto passa a ser versionado com git; este histórico começa aqui.

## [3.0.0] - 2026-12-02
Primeira versão do novo site, com os ajustes pedidos nos comentários da prévia.
### Adicionado
- Abertura "Da lama ao digital." com o caranguejo vetorizado saindo da lama e a antena "conectando".
- Seção Sobre (Rômulo e Júlio, por que MangueX, como trabalhamos, para quem).
- Portfólio com prints reais: Sá+ Odontologia, Luk Tattoo, Elevavert, Mercadinho Confiança, Copa Patota e Painel de vendas.
- Serviços SIT.01–04 e SIS.01–04 com mini-prévia interativa e orçamento pelo WhatsApp.
- Modelos por ramo, Como trabalhamos, Perguntas frequentes e formulário que monta a mensagem do WhatsApp.
- Página 404, página de privacidade (LGPD), links curtos (/whatsapp, /orcamento…), cabeçalhos de segurança, SEO (Open Graph, JSON-LD, sitemap, robots) e ícones.
### Ajustes da revisão
- Menu infla ao passar o mouse.
- Caranguejo do topo vira botão para o Sobre, com pernas, garras e antena animadas.
- Caranguejo da abertura é puxado para a lama ao rolar a página, com efeito de mola.
- Botões da abertura com efeito de bolhas (gooey) nas cores da marca.
- Barras de janela do portfólio no estilo macOS.
- Como trabalhamos em 2×2 no celular; serviços em grade 2×2 no celular.
- Modelos por ramo em grade 3×3.
- Nova animação nos links dos projetos (linha se redesenha, seta voa).
