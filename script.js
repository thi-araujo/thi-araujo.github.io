// ============================================================
// Portfólio — Thiago Gomes Araújo
// HTML + CSS + JS puro, sem dependências externas
// ============================================================

// ------------------------------------------------------------
// Dados — certificações e projetos (renderizados via JS)
// ------------------------------------------------------------
const CERTIFICACOES = [
  { badge: "🛡️", nome: "Especialização em Blue Team", emissor: "Hackers do Bem", data: "Em andamento", emAndamento: true },
  { badge: "🔰", nome: "Hackers do Bem — Nivelamento (80h) + Básico (64h)", emissor: "RNP", data: "08/2025" },
  { badge: "🎓", nome: "Cybersecurity (120h)", emissor: "FIAP", data: "08/2025" },
  { badge: "☁️", nome: "Cloud Fundamentals, Administration and Solution Architect (80h)", emissor: "FIAP", data: "08/2025" },
  { badge: "⚙️", nome: "DevOps & Agile Culture (60h)", emissor: "FIAP", data: "09/2025" },
  { badge: "🐧", nome: "Linux Fundamentals (40h)", emissor: "FIAP", data: "08/2025" },
  { badge: "🐍", nome: "Python Development (80h)", emissor: "FIAP", data: "08/2025" },
  { badge: "🧩", nome: "Engenharia de Software (100h)", emissor: "FIAP", data: "08/2025" },
  { badge: "🗣️", nome: "Inglês Intermediário", emissor: "Microcamp", data: "2015" },
];

const MEDALHAS = [
  { nome: "AWS Certified Cloud Practitioner", emissor: "Amazon Web Services", data: "Válida até 12/2028", imagem: "aws-cloud-practitioner.png", url: "https://www.credly.com/badges/3614f8d6-2bbd-4b4d-b49a-b04eed9681b8/public_url" },
  { nome: "AWS re/Start Graduate", emissor: "Amazon Web Services", data: "Emitida em 11/2025", imagem: "aws-restart-graduate.png", url: "https://www.credly.com/badges/7fa98bc2-f4e8-40a7-87d4-9a9a9a54a335/public_url" },
  { nome: "Cyber Threat Management", emissor: "Cisco", data: "Emitida em 11/2026", imagem: "cisco-cyber-threat-management.png", url: "https://www.credly.com/badges/19e0ca9c-624b-4a24-a3e0-31a9d7f06647/public_url" },
  { nome: "Digital Safety and Security Awareness", emissor: "Cisco", data: "Emitida em 10/2026", imagem: "cisco-digital-safety.png", url: "https://www.credly.com/badges/3f4b891f-62dd-4481-8385-5256929d4f83/public_url" },
  { nome: "Endpoint Security", emissor: "Cisco", data: "Emitida em 08/2025", imagem: "cisco-endpoint-security.png", url: "https://www.credly.com/badges/d1c47d38-f47f-475f-b719-3520048bf31e/public_url" },
  { nome: "Introduction to Cybersecurity", emissor: "Cisco", data: "Emitida em 09/2025", imagem: "cisco-intro-cybersecurity.png", url: "https://www.credly.com/badges/b35c5f55-2882-4490-baa8-0453818bc95e/public_url" },
  { nome: "Junior Cybersecurity Analyst Career Path", emissor: "Cisco", data: "Emitida em 11/2026", imagem: "cisco-junior-cybersecurity-analyst.png", url: "https://www.credly.com/badges/bfa66503-e490-41ae-be5a-9e8b0acf00d3/public_url" },
  { nome: "Network Defense", emissor: "Cisco", data: "Emitida em 04/2026", imagem: "cisco-network-defense.png", url: "https://www.credly.com/badges/45715cf2-efcb-4865-b3c0-212c9c376d4a/public_url" },
  { nome: "Networking Basics", emissor: "Cisco", data: "Emitida em 09/2025", imagem: "cisco-networking-basics.png", url: "https://www.credly.com/badges/dd2dce9b-ea4e-4451-8642-72a3a961d9bd/public_url" },
  { nome: "Networking Devices and Initial Configuration", emissor: "Cisco", data: "Emitida em 09/2025", imagem: "cisco-networking-devices.png", url: "https://www.credly.com/badges/8f1c2d57-a488-4482-bc51-dc18bc189483/public_url" },
];

const PROJETOS = [
  {
    nome: "NET IP SCANNER",
    descricao:
      "Scanner de rede para aplicação web em FastAPI e Docker, publicada atrás do Traefik com HTTPS por CA interna. Varre 3 sub-redes (~760 hosts em ~20 s) identificando MAC, fabricante (OUI), portas e tipo de dispositivo, com o MAC das outras redes pela API do OPNsense. Mostra usuário logado e inventário via WinRM (conta de serviço sem admin) e tem terminal SSH no navegador, RDP, Wake-on-LAN, pastas compartilhadas e histórico em SQLite com alerta de dispositivos novos. Login com argon2, CSRF, rate limit e acesso restrito à rede de gerência.",
    stack: ["Python", "FastAPI", "Docker", "Traefik", "SQLite", "WinRM", "OPNsense API"],
    status: "Em desenvolvimento",
    statusType: "active",
  },
  {
    nome: "NetGuard",
    descricao:
      "Sistema web que orquestra o firewall OPNsense pela API REST para bloquear redes sociais por segmento de rede, com exceções por dispositivo e data de expiração. Segue o modelo estado desejado → reconciliação: mostra o plano (diff) antes de aplicar, opera de forma idempotente e usa savepoint com rollback automático para não trancar a rede. Bloqueio em camadas (DNS pelo Unbound e aliases de firewall) com anti-burla (DNS forçado no gateway, bloqueio de DoT e DoH), scanner de dispositivos pela tabela ARP e leases DHCP do firewall e log de auditoria. Login com argon2, CSRF e rate limit, rodando em Docker atrás do Traefik.",
    stack: ["Python", "FastAPI", "HTMX", "SQLite", "OPNsense API", "Docker", "Traefik"],
    status: "Em desenvolvimento",
    statusType: "active",
  },
  {
    nome: "Firewall OPNsense em Rede Segmentada",
    periodo: "2026 — Atual",
    descricao:
      "Instalação e configuração de firewall OPNsense com segmentação de rede em VLANs, regras de firewall entre segmentos, DHCP por VLAN e bloqueio de tráfego baseado em domínio, aplicando conceitos de defesa em profundidade, controle de acesso e monitoramento de tráfego em ambiente próprio de estudo.",
    stack: ["OPNsense", "VLANs", "DHCP", "Firewall"],
    status: "Em andamento",
    statusType: "active",
  },
  {
    nome: "Projeto de Automação com Python",
    periodo: "01/2023 — 03/2024",
    descricao:
      "Desenvolvimento de scripts Python para automação de tarefas de backup e monitoramento de sistemas, utilizando libs como os, subprocess e pandas para análise e tratamento de logs de servidores, gerando relatórios automatizados de disponibilidade e falhas.",
    stack: ["Python", "os", "subprocess", "pandas"],
    status: "Concluído",
    statusType: "done",
  },
  {
    nome: "Home Lab AWS",
    periodo: "09/2025 — Atual",
    descricao:
      "Implementação de ambiente AWS para estudos práticos, configurando EC2, S3, RDS e VPC, aplicando conceitos de segurança com IAM, políticas de acesso e monitoramento via CloudWatch.",
    stack: ["AWS EC2", "S3", "RDS", "VPC", "IAM", "CloudWatch"],
    status: "Em andamento",
    statusType: "active",
  },
  {
    nome: "ITSM ENTERPRISE",
    descricao:
      "Sistema ServiceDesk/ITSM inspirado no ServiceNow. Gestão de incidentes, SLA tracking, RBAC, CMDB, escalação N1→N2→N3 e dashboards interativos.",
    stack: ["Django", "SQLite", "Bootstrap 5", "Plotly", "Chart.js"],
    status: "Em desenvolvimento",
    statusType: "active",
    github: "https://github.com/thi-araujo/itsm-enterprise",
  },
  {
    nome: "Windows Toolkit",
    descricao:
      "Ferramenta GUI de administração Windows com 200+ comandos distribuídos em 16+ módulos: AD, Hyper-V, DISM/SFC, rede e muito mais. ~1.855 linhas de código.",
    stack: ["Python", "CustomTkinter", "PowerShell", "WMI"],
    status: "Concluído",
    statusType: "done",
  },
  {
    nome: "Home Lab — AD + File Server",
    descricao:
      "Lab Hyper-V com Domain Controller (araujo.corp), File Server com 5 volumes via passthrough, GPOs de logon e drives, RDP/NLA e OPNsense router-on-a-stick com VLANs.",
    stack: ["Hyper-V", "Windows Server", "OPNsense", "Active Directory"],
    status: "Concluído",
    statusType: "done",
  },
  {
    nome: "Website Bloker",
    periodo: "2022 · refeito em 2026",
    descricao:
      "Bloqueador de sites com interface gráfica para Windows, Linux e macOS. Bloqueia redes sociais pelo arquivo hosts em um horário de foco por dia da semana, alterando só o próprio bloco do arquivo (com backup do original), verificando permissão de administrador e limpando o cache de DNS. Lógica separada da interface e coberta por testes.",
    stack: ["Python", "Tkinter", "hosts / DNS", "unittest"],
    status: "Concluído",
    statusType: "done",
    github: "https://github.com/thi-araujo/Website_Bloker",
    imagem: "website-bloker.jpg",
  },
  {
    nome: "Cronômetro e Timer",
    periodo: "2022 · refeito em 2026",
    descricao:
      "Cronômetro com voltas e timer regressivo com alarme numa interface gráfica. Destaca a volta mais rápida e a mais lenta, tem atalhos de teclado, atalhos de Pomodoro e anel de progresso, e mede o tempo com relógio monotônico para não errar se o horário do sistema mudar. Lógica testada com relógio simulado.",
    stack: ["Python", "Tkinter", "unittest"],
    status: "Concluído",
    statusType: "done",
    github: "https://github.com/thi-araujo/Cronometro_",
    imagem: "cronometro.jpg",
  },
  {
    nome: "Despertador",
    periodo: "2022 · refeito em 2026",
    descricao:
      "Despertador para o computador com vários alarmes, nome e repetição por dia da semana, soneca e janela de alarme por cima das outras. Não perde alarmes se a verificação atrasar, ignora os que passaram com o computador suspenso e salva tudo em JSON. Regras testadas com datas fixas.",
    stack: ["Python", "Tkinter", "JSON", "unittest"],
    status: "Concluído",
    statusType: "done",
    github: "https://github.com/thi-araujo/Despertador",
    imagem: "despertador.jpg",
  },
  {
    nome: "Atualizador de Preços",
    periodo: "2022 · refeito em 2026",
    descricao:
      "Recalcula em reais os preços de produtos comprados em dólar, euro ou libra a partir de uma planilha Excel ou CSV. Busca a cotação do dia na AwesomeAPI, com a PTAX do Banco Central como reserva, aceita cotação digitada quando não há internet e exporta uma planilha formatada que registra a origem de cada cotação. Substituiu uma versão que lia o Google com Selenium.",
    stack: ["Python", "Tkinter", "openpyxl", "APIs REST"],
    status: "Concluído",
    statusType: "done",
    github: "https://github.com/thi-araujo/web_automation_and_information_search",
    imagem: "atualizador-precos.jpg",
  },
  {
    nome: "Bot para Bluesky",
    periodo: "2022 · refeito em 2026",
    descricao:
      "Aplicativo para publicar, agendar, buscar e automatizar ações numa conta do Bluesky: curtir e repostar por palavra-chave, responder menções e seguir de volta, com limite de ações por rodada. Cliente do AT Protocol escrito só com a biblioteca padrão (renovação de token, links, hashtags e menções clicáveis), login por senha de app e testes com servidor simulado. Evolução de um bot de Twitter de 2022.",
    stack: ["Python", "Tkinter", "AT Protocol", "REST"],
    status: "Concluído",
    statusType: "done",
    github: "https://github.com/thi-araujo/Twetter_Bot",
    imagem: "bot-bluesky.jpg",
  },
  {
    nome: "Jogo de Adivinhação",
    periodo: "2022 · refeito em 2026",
    descricao:
      "Jogo de adivinhação de números com três níveis de dificuldade, dica de maior ou menor, termômetro de proximidade, barra que mostra a faixa possível diminuindo a cada palpite e ranking salvo por nível. Regras separadas da interface e testadas, inclusive a prova de que a busca binária sempre vence no nível difícil.",
    stack: ["Python", "Tkinter", "unittest"],
    status: "Concluído",
    statusType: "done",
    github: "https://github.com/thi-araujo/NumberGuessingGame",
    imagem: "jogo-adivinhacao.jpg",
  },
  {
    nome: "Kit de Suporte TI",
    periodo: "2022 · refeito em 2026",
    descricao:
      "Ferramenta de suporte técnico para Windows que verifica firewall, UAC, SmartScreen, antivírus e atualizações e religa o que estiver desligado, gera relatório para chamados, aplica ajustes reversíveis (Numlock, pesquisa sem Bing, impressoras, extensões de arquivo) e mapeia unidades e atalhos a partir de um JSON. Versão segura de um menu .bat antigo que desativava proteções; testada com registro e PowerShell simulados.",
    stack: ["Python", "Tkinter", "winreg", "PowerShell"],
    status: "Concluído",
    statusType: "done",
    github: "https://github.com/thi-araujo/Script_Windows",
    imagem: "kit-suporte-ti.jpg",
  },
  {
    nome: "Calculadora Científica",
    periodo: "2022 · refeito em 2026",
    descricao:
      "Calculadora com teclado científico, histórico e escrita no padrão brasileiro, fórmulas prontas (equação do 2º grau com raízes complexas, Pitágoras, trigonometria, áreas, velocidade média) e conversor de seis categorias de unidades. As expressões são avaliadas por árvore sintática, sem eval(), com limites contra cálculos que travariam o programa.",
    stack: ["Python", "Tkinter", "ast", "unittest"],
    status: "Concluído",
    statusType: "done",
    github: "https://github.com/thi-araujo/Calculadora_Cientifica",
    imagem: "calculadora-cientifica.jpg",
  },
  {
    nome: "Visualizador de Dados",
    periodo: "2022 · refeito em 2026",
    descricao:
      "Abre planilhas CSV ou Excel e monta gráficos de dispersão, linha, histograma, barras, boxplot, violino e correlação sem escrever código, além de desenhar funções matemáticas. Paleta categórica validada para daltonismo, limite de cores com grupo Outros, exportação em PNG, SVG e PDF e dados de exemplo fictícios. Nasceu de uma aula de Matplotlib, Seaborn e Plotly.",
    stack: ["Python", "pandas", "Matplotlib", "Tkinter"],
    status: "Concluído",
    statusType: "done",
    github: "https://github.com/thi-araujo/Data_Visualization",
    imagem: "visualizador-dados.jpg",
  },
  {
    nome: "Leitor de NF-e",
    periodo: "2023 · refeito em 2026",
    descricao:
      "Lê XMLs de notas fiscais eletrônicas e valida a chave de acesso (dígito verificador e coerência com a nota), CNPJ/CPF, códigos EAN e totais. Confere a entrada de mercadoria com leitor de código de barras e exporta CSV e PDF de conferência. Recusa XML com DOCTYPE ou ENTITY para se proteger de billion laughs e XXE.",
    stack: ["Python", "Tkinter", "XML", "reportlab"],
    status: "Concluído",
    statusType: "done",
    github: "https://github.com/thi-araujo/LerXML",
    imagem: "leitor-nfe.jpg",
  },
  {
    nome: "Relatório de Vendas por E-mail",
    periodo: "2024 · refeito em 2026",
    descricao:
      "Lê a planilha de vendas, calcula faturamento, ticket médio e produtos campeões e envia o resumo por SMTP com TLS e senha de app (nunca salva), ou gera um .eml para abrir no Outlook. Tem modo de linha de comando para agendamento e testes que fazem um envio real a um servidor SMTP local. Substituiu uma automação com pyautogui que clicava em coordenadas fixas da tela.",
    stack: ["Python", "Tkinter", "SMTP", "openpyxl"],
    status: "Concluído",
    statusType: "done",
    github: "https://github.com/thi-araujo/Automazicao_de_tarefas_envio_email",
    imagem: "relatorio-vendas-email.jpg",
  },
];

// ------------------------------------------------------------
// Renderização de cards de projeto
// ------------------------------------------------------------
const ICON_EXTERNAL = `
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" />
  </svg>`;

const ICON_GITHUB = `
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.461-1.11-1.461-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.268 2.75 1.026A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.026 2.747-1.026.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
  </svg>`;

function projectCardHTML(proj) {
  const statusBadgeClass = proj.statusType === "active" ? "badge-amber" : "badge-green";
  const statusIcon = proj.statusType === "active" ? "⬤" : "✓";
  const stackBadges = proj.stack
    .map((s) => `<span class="badge badge-accent">${s}</span>`)
    .join("");
  const periodoHTML = proj.periodo ? `<p class="project-periodo">${proj.periodo}</p>` : "";
  const imagemHTML = proj.imagem
    ? `<img class="project-image" src="projetos/${proj.imagem}" alt="Tela do projeto ${proj.nome}" width="640" height="400" loading="lazy" />`
    : "";
  const githubIconLink = proj.github
    ? `<a href="${proj.github}" class="project-link" aria-label="Ver código de ${proj.nome} no GitHub" target="_blank" rel="noopener noreferrer">${ICON_EXTERNAL}</a>`
    : "";
  const githubBtn = proj.github
    ? `<a href="${proj.github}" class="btn btn-ghost project-github-btn" aria-label="Abrir ${proj.nome} no GitHub" target="_blank" rel="noopener noreferrer">${ICON_GITHUB}Ver no GitHub</a>`
    : "";

  return `
    <article class="project-card" role="listitem">
      ${imagemHTML}
      <div class="project-header">
        <div>
          ${periodoHTML}
          <h3 class="project-name">${proj.nome}</h3>
        </div>
        ${githubIconLink}
      </div>
      <p class="project-desc">${proj.descricao}</p>
      <div class="project-footer">
        <div class="badges-row" style="margin-top:0">
          <span class="badge ${statusBadgeClass}">${statusIcon}&nbsp;${proj.status}</span>
        </div>
        <div class="badges-row">${stackBadges}</div>
        ${githubBtn}
      </div>
    </article>
  `;
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (grid) grid.innerHTML = PROJETOS.map(projectCardHTML).join("");

  const preview = document.getElementById("home-projects-preview");
  if (preview) preview.innerHTML = PROJETOS.slice(0, 3).map(projectCardHTML).join("");
}

function renderCertifications() {
  const grid = document.querySelector("#page-skills .cert-grid");
  if (!grid) return;

  grid.innerHTML = CERTIFICACOES.map((cert) => {
    const emAndamentoTag = cert.emAndamento
      ? '<span class="badge badge-amber" style="margin-top:var(--space-sm)">Em andamento</span>'
      : "";

    return `
      <div class="cert-card">
        <span class="cert-card-badge" aria-hidden="true">${cert.badge}</span>
        <div>
          <p class="cert-card-nome">${cert.nome}</p>
          <p class="cert-card-emissor">${cert.emissor}</p>
          <p class="cert-card-data">${cert.data}</p>
          ${emAndamentoTag}
        </div>
      </div>
    `;
  }).join("");
}

function renderMedalhas() {
  const grid = document.getElementById("medal-grid");
  if (!grid) return;

  grid.innerHTML = MEDALHAS.map((medalha) => `
    <a href="${medalha.url}" class="medal-card" role="listitem" target="_blank" rel="noopener noreferrer" aria-label="Verificar medalha ${medalha.nome} no Credly">
      <img class="medal-card-imagem" src="medalhas/${medalha.imagem}" alt="" width="96" height="96" loading="lazy" />
      <p class="cert-card-nome">${medalha.nome}</p>
      <p class="cert-card-emissor">${medalha.emissor}</p>
      <p class="cert-card-data">${medalha.data}</p>
    </a>
  `).join("");
}

// ------------------------------------------------------------
// Roteamento simples via hash (#/home, #/sobre, ...)
// ------------------------------------------------------------
const VALID_ROUTES = ["home", "sobre", "skills", "projetos", "contato"];

function getRouteFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, "");
  return VALID_ROUTES.includes(raw) ? raw : "home";
}

function renderRoute() {
  const route = getRouteFromHash();

  document.querySelectorAll(".page-view").forEach((page) => {
    page.classList.toggle("active", page.dataset.page === route);
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    const isActive = link.dataset.route === route;
    link.classList.toggle("active", isActive);
    if (isActive) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  window.scrollTo({ top: 0, behavior: "instant" });
  closeMobileMenu();
  observeFadeTargets();
}

// ------------------------------------------------------------
// Menu mobile (hambúrguer)
// ------------------------------------------------------------
function closeMobileMenu() {
  const burger = document.getElementById("nav-burger");
  const links = document.getElementById("nav-links");
  if (!burger || !links) return;
  links.classList.remove("open");
  burger.classList.remove("open");
  burger.setAttribute("aria-expanded", "false");
  burger.setAttribute("aria-label", "Abrir menu");
}

function setupMobileMenu() {
  const burger = document.getElementById("nav-burger");
  const links = document.getElementById("nav-links");
  if (!burger || !links) return;

  burger.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    burger.classList.toggle("open", isOpen);
    burger.setAttribute("aria-expanded", String(isOpen));
    burger.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) closeMobileMenu();
  });
}

// ------------------------------------------------------------
// Efeito de digitação (typing) no hero
// ------------------------------------------------------------
function setupTyping() {
  const el = document.getElementById("typing-text");
  if (!el) return;

  let words = [];
  try {
    words = JSON.parse(el.getAttribute("data-words") || "[]");
  } catch (e) {
    words = [];
  }
  if (!words.length) return;

  const VELOCIDADE = 70;
  const PAUSA = 1800;
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const word = words[wordIndex];

    if (!deleting && charIndex < word.length) {
      charIndex += 1;
      el.textContent = word.slice(0, charIndex);
      setTimeout(tick, VELOCIDADE);
    } else if (!deleting && charIndex === word.length) {
      deleting = true;
      setTimeout(tick, PAUSA);
    } else if (deleting && charIndex > 0) {
      charIndex -= 1;
      el.textContent = word.slice(0, charIndex);
      setTimeout(tick, VELOCIDADE / 2);
    } else {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      setTimeout(tick, VELOCIDADE);
    }
  }

  tick();
}

// ------------------------------------------------------------
// Fade-in progressivo (Intersection Observer)
// ------------------------------------------------------------
let fadeObserver = null;

function observeFadeTargets() {
  const activePage = document.querySelector(".page-view.active");
  if (!activePage) return;

  const targets = activePage.querySelectorAll("[data-fade]:not(.visible)");
  if (!targets.length) return;

  if (!("IntersectionObserver" in window)) {
    targets.forEach((t) => t.classList.add("visible"));
    return;
  }

  if (!fadeObserver) {
    fadeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            fadeObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
  }

  targets.forEach((t) => fadeObserver.observe(t));
}

// ------------------------------------------------------------
// Inicialização
// ------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("footer-year").textContent = new Date().getFullYear();

  renderProjects();
  renderCertifications();
  renderMedalhas();
  setupMobileMenu();
  setupTyping();

  if (!window.location.hash) window.location.hash = "#/home";
  renderRoute();

  window.addEventListener("hashchange", renderRoute);
});
