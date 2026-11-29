# CLAUDE.md

Orientações para o Claude Code (claude.ai/code) ao trabalhar neste repositório.

## Visão geral

Portfólio pessoal estático (Thiago Gomes Araújo, cibersegurança / SOC N1), publicado no GitHub Pages em **https://thi-araujo.github.io**. HTML + CSS + JavaScript puro: sem build, sem dependências, sem testes.

Todo o texto visível, comentários e identificadores estão em **português do Brasil** — mantenha novos conteúdos e nomes no mesmo padrão (`PROJETOS`, `CERTIFICACOES`, `descricao`, `emAndamento`, etc.).

O site são três arquivos (`index.html`, `style.css`, `script.js`) mais as imagens: `foto-perfil.jpg` (avatar da home, a mesma foto do perfil no GitHub), `medalhas/` e `projetos/` (capturas de tela dos projetos).

## Executando localmente

Abra `index.html` direto no navegador ou sirva a pasta:

```
python -m http.server 8000
```

## Publicação

Esta pasta é um clone de `https://github.com/thi-araujo/thi-araujo.github.io` (remote `origin`, branch `main`). O GitHub Pages serve a raiz da `main`, então **todo `git push` vai ao ar em ~1 minuto** — commit e push só quando o usuário pedir. `.idea/` (PyCharm) fica fora do git via `.gitignore`.

**Cache:** o GitHub Pages manda o navegador guardar CSS/JS por 10 minutos, então o HTML novo pode rodar com o CSS antigo (já deixou a foto do avatar esticada). Por isso `index.html` carrega `style.css?v=AAAAMMDD` e `script.js?v=AAAAMMDD` — **ao mudar `style.css` ou `script.js`, troque o `?v=` dos dois pela data do dia** antes do commit.

## Arquitetura

**SPA com roteamento por hash.** `index.html` contém todas as páginas como blocos `<main class="page-view" data-page="...">` (`home`, `sobre`, `skills`, `projetos`, `contato`). `script.js` lê `location.hash` (`#/home`, `#/sobre`, …), alterna a classe `.active` no `.page-view` e no `.nav-link[data-route]` correspondentes, e cai em `home` para hashes desconhecidos. Adicionar uma página exige três coisas: um novo bloco `page-view` no HTML, um link de navegação com `data-route` e o nome da rota em `VALID_ROUTES` no `script.js`.

**Seções guiadas por dados.** Projetos, certificações e medalhas não ficam no HTML — são os arrays `PROJETOS`, `CERTIFICACOES` e `MEDALHAS` no topo do `script.js`, renderizados em `#projects-grid`, `#home-projects-preview` (os 3 primeiros projetos), `#page-skills .cert-grid` e `#medal-grid`. Para mudar esse conteúdo, edite os arrays.
- Projeto: `periodo`, `github` e `imagem` são opcionais; `imagem` é o nome de uma captura de tela em `projetos/` (JPEG com 640 px de largura, mostrada no topo do card em 16:10, cortando a parte de baixo); `statusType: "active"` gera badge âmbar, qualquer outro valor gera badge verde "concluído". O texto do badge vem de `status`.
- Certificação: `emAndamento: true` adiciona o badge "Em andamento".
- Medalha: `imagem` é o nome do arquivo em `medalhas/` e `url` é a página de verificação no Credly (`https://www.credly.com/badges/<id>/public_url`). Quem aparece em `MEDALHAS` não se repete em `CERTIFICACOES`. Perfil público: `https://www.credly.com/users/thiago-araujo.af7d51d1` (a lista com os ids está no mesmo endereço, em `/badges.json`).
- Os valores são interpolados direto em `innerHTML` — não use `<`/`&` crus nos textos.

O restante (experiência, formação, skills, contato, certificação em destaque, métricas da home, palavras do efeito de digitação em `data-words` do `#typing-text`) é marcação estática no `index.html`.

**Animações de fade-in.** Elementos com `data-fade` recebem `.visible` via IntersectionObserver, reativado a cada troca de rota apenas na página ativa. Conteúdo renderizado dinamicamente precisa estar dentro de um container `data-fade` (ou não depender dele) para aparecer.

**Estilo.** `style.css` usa design tokens em `:root` (`--color-*`, `--space-*`, `--radius-*`, `--font-sans`/`--font-mono`, `--transition-*`, etc.) — use-os em vez de valores fixos. Tema escuro único estilo "terminal", mobile-first com breakpoints em 768px e 1280px. As fontes (Inter, JetBrains Mono) do Google Fonts são o único recurso externo.
