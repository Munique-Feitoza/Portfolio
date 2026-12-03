'use strict';

/* ────────────────────────────────────────────────────────────────────────
 *  MUNUX MULTI-LANGUAGE ENGINE (PT | EN | DE | ES | FR | JA)
 * ──────────────────────────────────────────────────────────────────────── */

const MUNUX_I18N = {
  pt: {
    navDossier: '01. DOSSIÊ / BIO',
    navCerts: '02. CERTIFICAÇÕES',
    navBlog: '03. DESPACHOS TÉCNICOS',
    navBoard: '▮ CAMADA FÍSICA: PLACA-MÃE',
    heroRole: 'ENGENHEIRA DE SOFTWARE & SISTEMAS',
    heroSubrole: 'Mainframe (z/OS & COBOL) · Baixo Nível (Rust / C / ASM) · Segurança Ofensiva & Pentest',
    statusTag: 'STATUS: DISPONÍVEL (REMOTO / REALOCAÇÃO)',
    localTag: 'LOCAL: RIO DE JANEIRO, BR',
    bioLead:
      'Engenheira de software focada em <strong>computação de baixo nível, resiliência de backends e arquiteturas de Mainframe</strong>, com a certificação máxima <strong>IBM Z Xplore – All-Star</strong>. Histórico comprovado no desenvolvimento de agentes de telemetria nativos (Rust), sistemas empresariais essenciais (Python, C, x86 Assembly) e aplicações corporativas em IBM z/OS (Enterprise COBOL, JCL, z/Architecture). Experiência em diagnóstico de gargalos de baixo nível, vazão de sockets, isolamento de processos, integridade transacional estrita e segurança defensiva.',
    p1Head: '<span>⚡</span> Mainframe & Enterprise',
    p1Items: 'IBM Z Xplore All-Star, Enterprise COBOL, IBM z/OS, JCL, ISPF, USS, Zowe, Ansible for z/OS, Emulador Hercules, HLASM.',
    p2Head: '<span>⚙️</span> Baixo Nível & Sistemas',
    p2Items: 'Rust (no_std / async), C (C99 freestanding), x86/ARM Assembly, Linux Kernel Internals, Sockets, Seccomp.',
    p3Head: '<span>🛡️</span> Segurança Ofensiva & CTF',
    p3Items: 'HCP V2 (Pentester Certificada), Top 2 CTF Nacional (100% resolvido), Engenharia Reversa, Exploração de Binários ELF/PE.',
    p4Head: '<span>🚀</span> Espaço & Confiabilidade',
    p4Items: 'NASA Space Apps Global Finalist (Top 40 Mundial), Telemetria Bare-Metal, SRE, Docker, PostgreSQL, Hardware Bare-Metal.',
    cliPlaceholder: "digite 'help', 'bio', 'certs', 'blog' ou 'pcb'...",
    cliHintsLabel: 'Atalhos rápidos:',
    secCertsDesc: 'Credenciais oficiais verificadas em arquitetura de missão crítica (IBM Z Xplore All-Star & Mainframe), tooling moderno, segurança ofensiva prática e engenharia espacial.',
    secBlogTitle: '// 03. DESPACHOS DE ENGENHARIA & KERNEL LOGS',
    secBlogDesc: 'Artigos aprofundados, notas de arquitetura e análises sem rodeios sobre desenvolvimento bare-metal, z/OS, kernels e pensamento ofensivo.',
    footerArticle: 'Artigo (DOI)',
    certAllStarSummary: 'Nível máximo de reconhecimento do programa IBM Z Xplore, comprovando domínio completo em todos os desafios Concepts, Advanced e avançados em z/OS, Enterprise COBOL, JCL, USS, REXX/Python e automação com Ansible.',
  },
  en: {
    navDossier: '01. DOSSIER / BIO',
    navCerts: '02. CERTIFICATIONS',
    navBlog: '03. TECH DISPATCHES',
    navBoard: '▮ HARDWARE LAYER: MAINBOARD',
    heroRole: 'SOFTWARE & SYSTEMS ENGINEER',
    heroSubrole: 'Mainframe (z/OS & COBOL) · Low-Level (Rust / C / ASM) · Offensive Security & Pentest',
    statusTag: 'STATUS: AVAILABLE (REMOTE / RELOCATION)',
    localTag: 'LOCATION: RIO DE JANEIRO, BRAZIL',
    bioLead:
      'Systems-focused Software Engineer specialized in <strong>low-level computing, backend resilience, and IBM Mainframe architectures</strong>, holding the top-tier <strong>IBM Z Xplore – All-Star</strong> credential. Proven track record building native telemetry agents (Rust), core business platforms (Python, C, x86 Assembly), and enterprise workloads on IBM z/OS (Enterprise COBOL, JCL, z/Architecture). Skilled at diagnosing low-level bottlenecks, socket throughput, process isolation, strict transactional integrity, and defensive security.',
    p1Head: '<span>⚡</span> Mainframe & Enterprise',
    p1Items: 'IBM Z Xplore All-Star, Enterprise COBOL, IBM z/OS, JCL, ISPF, USS, Zowe, Ansible for z/OS, Hercules Emulator, HLASM.',
    p2Head: '<span>⚙️</span> Low-Level & Systems',
    p2Items: 'Rust (no_std / async), C (C99 freestanding), x86/ARM Assembly, Linux Kernel Internals, Sockets, Seccomp.',
    p3Head: '<span>🛡️</span> Offensive Security & CTF',
    p3Items: 'HCP V2 (Certified Pentester), #2 National CTF Ranking (100% completion), Reverse Engineering, ELF/PE Binary Exploitation.',
    p4Head: '<span>🚀</span> Space & Reliability',
    p4Items: 'NASA Space Apps Global Finalist (Top 40 Worldwide), Bare-Metal Telemetry, SRE, Docker, PostgreSQL, Bare-Metal Hardware.',
    cliPlaceholder: "type 'help', 'bio', 'certs', 'blog' or 'pcb'...",
    cliHintsLabel: 'Quick commands:',
    secCertsDesc: 'Verified official credentials in mission-critical IBM Mainframe architecture (IBM Z Xplore All-Star), modern tooling, practical offensive security, and space engineering.',
    secBlogTitle: '// 03. ENGINEERING DISPATCHES & KERNEL LOGS',
    secBlogDesc: 'In-depth articles, architecture notes, and no-fluff breakdowns on bare-metal development, z/OS, kernels, and offensive security.',
    footerArticle: 'Paper (DOI)',
    certAllStarSummary: 'Highest achievement tier of the IBM Z Xplore program, recognizing mastery across all Concepts, Advanced, and specialized mainframe challenges in z/OS, Enterprise COBOL, JCL, USS, REXX/Python, and Ansible automation.',
  },
  de: {
    navDossier: '01. DOSSIER / BIO',
    navCerts: '02. ZERTIFIKATE',
    navBlog: '03. TECH-BERICHTE',
    navBoard: '▮ HARDWARE-EBENE: MAINBOARD',
    heroRole: 'SOFTWARE- & SYSTEMINGENIEURIN',
    heroSubrole: 'Mainframe (z/OS & COBOL) · Low-Level (Rust / C / ASM) · IT-Sicherheit & Pentest',
    statusTag: 'STATUS: VERFÜGBAR (REMOTE / UMZUG)',
    localTag: 'STANDORT: RIO DE JANEIRO, BRASILIEN',
    bioLead:
      'Systemorientierte Software-Ingenieurin mit Fokus auf <strong>systemnahe Programmierung, Backend-Resilienz und IBM-Mainframe-Architekturen</strong>, ausgezeichnet mit dem höchsten Zertifikat <strong>IBM Z Xplore – All-Star</strong>. Nachgewiesene Erfahrung mit nativen Telemetrie-Daemons (Rust), geschäftskritischen Plattformen (Python, C, x86 Assembly) und Enterprise-Anwendungen auf IBM z/OS (Enterprise COBOL, JCL, z/Architecture).',
    p1Head: '<span>⚡</span> Mainframe & Enterprise',
    p1Items: 'IBM Z Xplore All-Star, Enterprise COBOL, IBM z/OS, JCL, ISPF, USS, Zowe, Ansible for z/OS, Hercules Emulator, HLASM.',
    p2Head: '<span>⚙️</span> Low-Level & Systeme',
    p2Items: 'Rust (no_std / async), C (C99 freestanding), x86/ARM Assembly, Linux Kernel Internals, Sockets, Seccomp.',
    p3Head: '<span>🛡️</span> Offensiv-Sicherheit & CTF',
    p3Items: 'HCP V2 (Zertifizierte Pentesterin), Platz 2 Nationales CTF-Ranking (100%), Reverse Engineering, ELF/PE Binary Exploitation.',
    p4Head: '<span>🚀</span> Raumfahrt & Zuverlässigkeit',
    p4Items: 'NASA Space Apps Global Finalist (Top 40 Weltweit), Bare-Metal-Telemetrie, SRE, Docker, PostgreSQL.',
    cliPlaceholder: "eingeben: 'help', 'bio', 'certs', 'blog' oder 'pcb'...",
    cliHintsLabel: 'Schnellbefehle:',
    secCertsDesc: 'Offiziell verifizierte Zertifizierungen für geschäftskritische IBM-Mainframe-Architektur (IBM Z Xplore All-Star), modernes Tooling, praktische IT-Sicherheit und Raumfahrttechnik.',
    secBlogTitle: '// 03. ENGINEERING DISPATCHES & KERNEL LOGS',
    secBlogDesc: 'Fundierte Artikel und Architekturanalysen über Bare-Metal-Entwicklung, z/OS, Kernel und IT-Sicherheit.',
    footerArticle: 'Artikel (DOI)',
    certAllStarSummary: 'Höchste Auszeichnungsstufe im IBM Z Xplore Programm für umfassende Beherrschung von z/OS, Enterprise COBOL, JCL, USS, REXX/Python und Ansible-Automatisierung.',
  },
  es: {
    navDossier: '01. DOSSIER / BIO',
    navCerts: '02. CERTIFICACIONES',
    navBlog: '03. ARTÍCULOS TÉCNICOS',
    navBoard: '▮ CAPA FÍSICA: PLACA BASE',
    heroRole: 'INGENIERA DE SOFTWARE Y SISTEMAS',
    heroSubrole: 'Mainframe (z/OS & COBOL) · Bajo Nivel (Rust / C / ASM) · Seguridad Ofensiva & Pentest',
    statusTag: 'ESTADO: DISPONIBLE (REMOTO / REUBICACIÓN)',
    localTag: 'UBICACIÓN: RÍO DE JANEIRO, BRASIL',
    bioLead:
      'Ingeniera de software enfocada en <strong>computación de bajo nivel, resiliencia de backends y arquitecturas Mainframe</strong>, con la certificación máxima <strong>IBM Z Xplore – All-Star</strong>. Experiencia comprobada en agentes nativos de telemetría (Rust), plataformas empresariales (Python, C, x86 Assembly) y aplicaciones corporativas en IBM z/OS (Enterprise COBOL, JCL, z/Architecture).',
    p1Head: '<span>⚡</span> Mainframe & Enterprise',
    p1Items: 'IBM Z Xplore All-Star, Enterprise COBOL, IBM z/OS, JCL, ISPF, USS, Zowe, Ansible for z/OS, Emulador Hercules, HLASM.',
    p2Head: '<span>⚙️</span> Bajo Nivel & Sistemas',
    p2Items: 'Rust (no_std / async), C (C99 freestanding), x86/ARM Assembly, Linux Kernel Internals, Sockets, Seccomp.',
    p3Head: '<span>🛡️</span> Seguridad Ofensiva & CTF',
    p3Items: 'HCP V2 (Pentester Certificada), Top 2 CTF Nacional (100% resuelto), Ingeniería Inversa, Explotación de Binarios ELF/PE.',
    p4Head: '<span>🚀</span> Espacio & Confiabilidad',
    p4Items: 'Finalista Global NASA Space Apps (Top 40 Mundial), Telemetría Bare-Metal, SRE, Docker, PostgreSQL.',
    cliPlaceholder: "escribe 'help', 'bio', 'certs', 'blog' o 'pcb'...",
    cliHintsLabel: 'Atajos rápidos:',
    secCertsDesc: 'Credenciales oficiales verificadas en arquitectura de misión crítica (IBM Z Xplore All-Star), herramientas modernas, seguridad ofensiva e ingeniería espacial.',
    secBlogTitle: '// 03. ARTÍCULOS DE INGENIERÍA & KERNEL LOGS',
    secBlogDesc: 'Artículos técnicos, notas de arquitectura y análisis sobre desarrollo bare-metal, z/OS, kernels y seguridad.',
    footerArticle: 'Artículo (DOI)',
    certAllStarSummary: 'Nivel máximo de reconocimiento del programa IBM Z Xplore, acreditando dominio completo en z/OS, Enterprise COBOL, JCL, USS, REXX/Python y automatización con Ansible.',
  },
  fr: {
    navDossier: '01. DOSSIER / BIO',
    navCerts: '02. CERTIFICATIONS',
    navBlog: '03. ARTICLES TECH',
    navBoard: '▮ COUCHE MATÉRIELLE : CARTE MÈRE',
    heroRole: 'INGÉNIEURE LOGICIEL & SYSTÈMES',
    heroSubrole: 'Mainframe (z/OS & COBOL) · Bas Niveau (Rust / C / ASM) · Sécurité Offensive & Pentest',
    statusTag: 'STATUT : DISPONIBLE (TÉLÉTRAVAIL / MOBILITÉ)',
    localTag: 'LIEU : RIO DE JANEIRO, BRÉSIL',
    bioLead:
      'Ingénieure logiciel spécialisée en <strong>informatique bas niveau, résilience backend et architectures Mainframe IBM</strong>, titulaire de la certification maximale <strong>IBM Z Xplore – All-Star</strong>. Expérience confirmée dans la conception de daemons de télémétrie (Rust), systèmes critiques (Python, C, Assembleur x86) et applications d’entreprise sur IBM z/OS (Enterprise COBOL, JCL, z/Architecture).',
    p1Head: '<span>⚡</span> Mainframe & Entreprise',
    p1Items: 'IBM Z Xplore All-Star, Enterprise COBOL, IBM z/OS, JCL, ISPF, USS, Zowe, Ansible for z/OS, Émulateur Hercules, HLASM.',
    p2Head: '<span>⚙️</span> Bas Niveau & Systèmes',
    p2Items: 'Rust (no_std / async), C (C99 freestanding), Assembleur x86/ARM, Linux Kernel Internals, Sockets, Seccomp.',
    p3Head: '<span>🛡️</span> Sécurité Offensive & CTF',
    p3Items: 'HCP V2 (Pentester Certifiée), Top 2 National CTF (100% résolu), Rétro-ingénierie, Exploitation binaire ELF/PE.',
    p4Head: '<span>🚀</span> Espace & Fiabilité',
    p4Items: 'Finaliste Mondiale NASA Space Apps (Top 40), Télémétrie Bare-Metal, SRE, Docker, PostgreSQL.',
    cliPlaceholder: "tapez 'help', 'bio', 'certs', 'blog' ou 'pcb'...",
    cliHintsLabel: 'Raccourcis :',
    secCertsDesc: 'Certifications officielles vérifiées en architecture critique Mainframe IBM (IBM Z Xplore All-Star), outillage moderne, sécurité offensive et ingénierie spatiale.',
    secBlogTitle: '// 03. NOTES D’INGÉNIERIE & KERNEL LOGS',
    secBlogDesc: 'Articles approfondis et analyses d’architecture sur le développement bare-metal, z/OS, les noyaux et la sécurité.',
    footerArticle: 'Article (DOI)',
    certAllStarSummary: 'Plus haut niveau de reconnaissance du programme IBM Z Xplore, validant la maîtrise de z/OS, Enterprise COBOL, JCL, USS, REXX/Python et de l’automatisation Ansible.',
  },
  ja: {
    navDossier: '01. プロフィール',
    navCerts: '02. 認定資格',
    navBlog: '03. 技術ブログ',
    navBoard: '▮ ハードウェア層：マザーボード',
    heroRole: 'ソフトウェア＆システムエンジニア',
    heroSubrole: 'メインフレーム (z/OS & COBOL) · 低レイヤー (Rust / C / ASM) · セキュリティ / ペネトレーションテスト',
    statusTag: 'ステータス：対応可能（リモート / 移住可）',
    localTag: '所在地：ブラジル・リオデジャネイロ',
    bioLead:
      '<strong>低レイヤー開発、高可用性バックエンド、およびIBMメインフレームアーキテクチャ</strong>を専門とするソフトウェアエンジニア。IBM公式プログラム最高位 <strong>IBM Z Xplore – All-Star</strong> を取得。Rust製ネイティブテレメトリ、Python/C/x86アセンブリによる基幹システム、およびIBM z/OS（Enterprise COBOL、JCL、z/Architecture）のエンタープライズ開発実績を有します。',
    p1Head: '<span>⚡</span> メインフレーム & エンタープライズ',
    p1Items: 'IBM Z Xplore All-Star, Enterprise COBOL, IBM z/OS, JCL, ISPF, USS, Zowe, Ansible for z/OS, Hercules, HLASM.',
    p2Head: '<span>⚙️</span> 低レイヤー & システム',
    p2Items: 'Rust (no_std / async), C (C99 freestanding), x86/ARM Assembly, Linux Kernel Internals, Sockets, Seccomp.',
    p3Head: '<span>🛡️</span> セキュリティ & CTF',
    p3Items: 'HCP V2 (認定ペンテスター), 国内CTFランキング2位 (全問完答), リバースエンジニアリング, ELF/PEバイナリ解析.',
    p4Head: '<span>🚀</span> 宇宙開発 & 信頼性',
    p4Items: 'NASA Space Apps グローバルファイナリスト (世界Top 40), Bare-Metalテレメトリ, SRE, Docker, PostgreSQL.',
    cliPlaceholder: "'help', 'bio', 'certs', 'blog', 'pcb' を入力...",
    cliHintsLabel: 'クイックコマンド:',
    secCertsDesc: 'ミッションクリティカルなIBMメインフレーム（IBM Z Xplore All-Star）、モダン開発ツール、実践セキュリティ、宇宙工学における公式認定資格。',
    secBlogTitle: '// 03. エンジニアリング記録 & カーネルログ',
    secBlogDesc: 'ベアメタル開発、z/OS、OSカーネル、セキュリティに関する技術記事とアーキテクチャ解説。',
    footerArticle: '論文 (DOI)',
    certAllStarSummary: 'IBM Z Xploreプログラムの最高位認定。z/OS、Enterprise COBOL、JCL、USS、REXX/Python、Ansible自動化における総合的な技術力を証明。',
  },
};

function detectDefaultLang() {
  const saved = localStorage.getItem('munux_lang');
  if (saved && MUNUX_I18N[saved]) return saved;
  const nav = (navigator.language || 'en').toLowerCase();
  if (nav.startsWith('pt')) return 'pt';
  if (nav.startsWith('de')) return 'de';
  if (nav.startsWith('es')) return 'es';
  if (nav.startsWith('fr')) return 'fr';
  if (nav.startsWith('ja')) return 'ja';
  return 'en';
}

function applyMunuxLang(lang) {
  const dict = MUNUX_I18N[lang] || MUNUX_I18N.en;
  localStorage.setItem('munux_lang', lang);
  document.documentElement.lang = lang === 'pt' ? 'pt-br' : lang;

  const setText = (sel, txt) => {
    const el = document.querySelector(sel);
    if (el && txt !== undefined) el.textContent = txt;
  };
  const setHtml = (sel, html) => {
    const el = document.querySelector(sel);
    if (el && html !== undefined) el.innerHTML = html;
  };

  setText('#nav-btn-dossier', dict.navDossier);
  setText('#nav-btn-certs', dict.navCerts);
  setText('#nav-btn-blog', dict.navBlog);
  setText('#nav-btn-board', dict.navBoard);

  setText('.hero-role', dict.heroRole);
  setText('.hero-subrole', dict.heroSubrole);
  const tags = document.querySelectorAll('.hero-badges-col .sys-tag');
  if (tags[1]) tags[1].textContent = dict.statusTag;
  if (tags[2]) tags[2].textContent = dict.localTag;
  setHtml('.hero-bio-lead', dict.bioLead);

  const pillars = document.querySelectorAll('.arsenal-pillar');
  const pData = [
    [dict.p1Head, dict.p1Items],
    [dict.p2Head, dict.p2Items],
    [dict.p3Head, dict.p3Items],
    [dict.p4Head, dict.p4Items],
  ];
  pillars.forEach((p, idx) => {
    if (!pData[idx]) return;
    const h = p.querySelector('.pillar-head');
    const it = p.querySelector('.pillar-items');
    if (h) h.innerHTML = pData[idx][0];
    if (it) it.textContent = pData[idx][1];
  });

  const cliInput = document.getElementById('cli-input');
  if (cliInput) cliInput.placeholder = dict.cliPlaceholder;
  setText('.cli-chips-hint span', dict.cliHintsLabel);

  setText('#sec-certs .section-desc', dict.secCertsDesc);
  setText('#sec-dispatches .section-tag', dict.secBlogTitle);
  setText('#sec-dispatches .section-desc', dict.secBlogDesc);
  setText('.dossier-footer-links a[href*="zenodo"]', dict.footerArticle);

  const allStarCardSummary = document.querySelector('[data-id="ibm-z-allstar"] .cert-summary');
  if (allStarCardSummary) allStarCardSummary.textContent = dict.certAllStarSummary;

  const sel = document.getElementById('lang-select');
  if (sel) sel.value = lang;
}

document.addEventListener('DOMContentLoaded', () => {
  const initialLang = detectDefaultLang();
  const sel = document.getElementById('lang-select');
  if (sel) {
    sel.value = initialLang;
    sel.addEventListener('change', (e) => applyMunuxLang(e.target.value));
  }
  applyMunuxLang(initialLang);
});
