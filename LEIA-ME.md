# Site da MangueX — como publicar

Versão atual: veja o `CHANGELOG.md`.

## Estrutura
```
index.html          página principal (só o HTML)
css/site.css        estilos
js/site.js          menu, serviços, caranguejo, formulário
404.html            página de erro
privacidade.html    política de privacidade
painel.*            demonstração do painel de vendas
assets/             fontes e prints do portfólio
og.jpg, favicon*    imagem de compartilhamento e ícones
_redirects, _headers, netlify.toml   Netlify
vercel.json         Vercel
```

## Versionamento
O projeto é um repositório git. Para cada mudança: edite, anote no `CHANGELOG.md`, faça o commit e, ao publicar, crie uma tag (`git tag v3.1.1`).
Para voltar a uma versão anterior: `git checkout v3.0.0` (ou `git revert` do commit).

Site estático: não tem build. Suba a pasta inteira como está.

## Netlify
Arraste a pasta em app.netlify.com → "Deploy manually", ou conecte o repositório com a pasta de publicação `.`.
Usa `_redirects`, `_headers` e `netlify.toml`. A `404.html` é usada sozinha.

## Vercel
`vercel deploy --prod` dentro da pasta, ou importe o repositório. Usa `vercel.json`.
A `404.html` é usada sozinha.

## Endereços
| Endereço | Vai para |
|---|---|
| `/` | página principal |
| `/privacidade` | política de privacidade |
| `/painel` | demonstração do painel de vendas (fora do Google: `noindex`) |
| `/whatsapp` e `/zap` | WhatsApp (81) 99992-7862 |
| `/orcamento` e `/contato` | formulário de contato |
| `/projetos` e `/portfolio` | portfólio |
| `/servicos` | serviços |
| qualquer outro | página 404 ("Essa toca está vazia.") |

## Antes de ligar o domínio
O domínio usado em `canonical`, `og:url`, `og:image`, JSON-LD, `sitemap.xml` e `robots.txt` é **https://manguex.com.br**.
Se for outro, procure e troque `manguex.com.br` nesses arquivos: `index.html`, `privacidade.html`, `sitemap.xml`, `robots.txt`.
Quando o domínio estiver ligado, descomente a regra do `www` no `_redirects` (Netlify) ou configure o redirecionamento no painel da Vercel.

## Segurança
Os cabeçalhos bloqueiam o site dentro de iframes, ativam HTTPS obrigatório (HSTS) e limitam scripts, fontes e imagens ao próprio domínio (CSP).
Se um dia entrar Google Analytics, Meta Pixel ou fonte externa, o domínio deles precisa ser adicionado na `Content-Security-Policy`.
