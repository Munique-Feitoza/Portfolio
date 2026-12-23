'use strict';

/* ────────────────────────────────────────────────────────────────────────
 *  MUNUX FULL-PAGE MULTI-LANGUAGE ENGINE (PT | EN | DE | ES | FR | JA)
 * ──────────────────────────────────────────────────────────────────────── */

const MUNUX_I18N = {
  pt: {
    bootSkip: '[CLIQUE OU PRESSIONE TECLA PARA PULAR BOOT]',
    navDossier: '01. DOSSIÊ / BIO',
    navCerts: '02. CERTIFICAÇÕES',
    navContrib: '03. LINUX UPSTREAM',
    navBlog: '04. DESPACHOS TÉCNICOS',
    navBoard: '▮ CAMADA FÍSICA: PLACA-MÃE',
    boardReturn: '⮌ RETORNAR AO DOSSIÊ & BLOG',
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
    secCertsTitle: '// 02. COFRE CRIPTOGRÁFICO DE CERTIFICAÇÕES',
    secCertsDesc: 'Credenciais oficiais verificadas em arquitetura de missão crítica (IBM Z Xplore All-Star & Mainframe), tooling moderno, segurança ofensiva prática e engenharia espacial.',
    secContribTitle: '// 03. CONTRIBUIÇÕES AO KERNEL LINUX',
    secContribDesc: 'Correções enviadas e aceitas no desenvolvimento do kernel Linux, com foco em estabilidade de hardware e compatibilidade.',
    secBlogTitle: '// 04. DESPACHOS DE ENGENHARIA & KERNEL LOGS',
    secBlogDesc: 'Artigos aprofundados, notas de arquitetura e análises sem rodeios sobre desenvolvimento bare-metal, z/OS, kernels e pensamento ofensivo.',
    btnInspect: '▮ INSPECIONAR SPEC →',
    btnReadDispatch: '▮ ABRIR LOG COMPLETO [EXPAND] →',
    footerArticle: 'Artigo (DOI)',
    contribs: {
      'contrib-nouveau': [
        'NO KERNEL MAINLINE',
        'Corrige criação de canal Copy Engine em GPUs pré-Kepler',
        'Seleciona o canal privilegiado apenas nas gerações Kepler e posteriores, evitando falha -EINVAL em GPUs antigas e preservando o caminho compatível.',
        'Ver commit upstream ↗',
        'Integrado no mainline (v7.4-rc2+) e nas branches stable 6.6, 6.12, 6.18 e 7.3.',
      ],
      'contrib-usb-audio': [
        'NO KERNEL MAINLINE',
        'Corrige resolução de volume do microfone USB (32e6:9221)',
        'Adiciona QUIRK_FLAG_MIC_RES_384 em sound/usb/quirks.c para corrigir a contagem inválida de passos de volume (0/6144/1 → 16 passos de 1,5 dB).',
        'Ver commit upstream ↗',
        'Assinado por Takashi Iwai e integrado no repositório oficial do Linus Torvalds.',
      ],
      'contrib-acpi': [
        'NO KERNEL MAINLINE',
        'Adiciona DMI quirk para placa-mãe HA0QING A520',
        'Corrige comportamento de estados ociosos (C-states) via tabela DMI em drivers/acpi/processor_idle.c, evitando instabilidade em hardware bare-metal.',
        'Ver commit upstream ↗',
        'Integrado na árvore principal do Linux Kernel (torvalds/linux).',
      ],
      'contrib-feilong-1012': [
        'PR INTEGRADO',
        'PR #1012 — Fix zthin C build with GCC 14+ and C23',
        'Atualiza compatibilidade do código C da camada zthin no Open Mainframe Project Feilong (z/VM) para compilação estrita com GCC 14+ e padrão C23.',
        'Ver PR #1012 ↗',
        'Open Mainframe Project (Linux Foundation) · openmainframeproject/feilong.',
      ],
      'contrib-feilong-1006': [
        'PR INTEGRADO',
        'PR #1006 — Roll back guest on create_vm disk/db failure',
        'Implementa rollback transacional de guests z/VM quando ocorre falha de disco ou banco de dados durante create_vm, evitando recursos órfãos.',
        'Ver PR #1006 ↗',
        'Open Mainframe Project (Linux Foundation) · openmainframeproject/feilong.',
      ],
    },
    certs: {
      'ibm-z-allstar': ['IBM Z Xplore – All-Star', 'Maestria Enterprise Mainframe', 'Nível máximo de reconhecimento do programa IBM Z Xplore, comprovando domínio completo em z/OS, Enterprise COBOL, JCL, USS, REXX/Python e automação com Ansible.'],
      'ibm-hlasm': ['z/Architecture Assembler Language (Part 1 & 2)', 'Mainframe Low-Level & z/Architecture', 'Programação em High Level Assembler (HLASM) para arquitetura IBM z/Architecture, registradores de propósito geral, instruções de máquina, macros e manipulação de memória/EBCDIC.'],
      'ibm-z-advanced': ['IBM Z Xplore – Advanced', 'Mainframe & Automação Enterprise', 'Competências avançadas em Enterprise COBOL, automação de infraestrutura z/OS com Ansible, gestão de datasets corporativos e isolamento de segurança.'],
      'ibm-cobol-vscode': ['Enterprise COBOL with VSCode', 'Tooling Moderno & DX Mainframe', 'Desenvolvimento, compilação, testes e depuração de código Enterprise COBOL utilizando Zowe CLI, VS Code e esteiras Git.'],
      'hackersec-hcp': ['HCP V2 — HackerSec Certified Pentester', 'Segurança Ofensiva & Pentest', 'Certificação prática comprovando habilidades avançadas em testes de invasão de infraestrutura de redes, quebra de controles e hardening defensivo.'],
      'hackersec-ctf-top2': ['Top 2 Overall Ranking — HackerSec CTF', 'Engenharia Reversa & Binários', '2º Lugar geral nacional com 100% de conclusão em todos os desafios avançados da plataforma (Engenharia Reversa, Exploração de Binários, Forense e Cripto).'],
      'nasa-spaceapps': ['NASA Space Apps Challenge — Global Finalist', 'Ciência Espacial & Telemetria', '1º Lugar Regional (Santo André) e Top 40 Global entre milhares de equipes internacionais com o projeto Stellar Narrators (análise de clima espacial).'],
    },
    dispatches: {
      'dispatch-000': ['Análise de Causa Raiz e Correção de Regressão no Copy Engine (Linux nouveau)', 'Artigo científico publicado no Zenodo (DOI: 10.5281/zenodo.24641037) documentando o diagnóstico e o commit upstream a2b7b707d75e no kernel Linux.'],
      'dispatch-001': ['Por que o Mainframe z/OS e COBOL ainda dominam o mundo em 2026', 'Uma análise técnica sobre a arquitetura por trás de 90% das transações financeiras globais e o uso de JCL, COBOL, Zowe e Ansible no z/OS.'],
      'dispatch-002': ['Construindo um Kernel x86 do Zero: Da BIOS ao Modo Protegido e Rust no_std', 'Relato técnico de como projetei o MUNUX, um kernel educacional em C, Assembly e módulos críticos em Rust no_std.'],
      'dispatch-003': ['A Mentalidade Ofensiva na Engenharia de Baixo Nível: Lições do Top 2 no CTF', 'Como a engenharia reversa, análise de binários ELF e exploração de memória nos tornam engenheiros melhores.'],
    },
  },
  en: {
    bootSkip: '[CLICK OR PRESS ANY KEY TO SKIP BOOT]',
    navDossier: '01. DOSSIER / BIO',
    navCerts: '02. CERTIFICATIONS',
    navContrib: '03. LINUX UPSTREAM',
    navBlog: '04. TECH DISPATCHES',
    navBoard: '▮ HARDWARE LAYER: MAINBOARD',
    boardReturn: '⮌ RETURN TO DOSSIER & BLOG',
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
    secCertsTitle: '// 02. CRYPTOGRAPHIC CERTIFICATION VAULT',
    secCertsDesc: 'Verified official credentials in mission-critical IBM Mainframe architecture (IBM Z Xplore All-Star), modern tooling, practical offensive security, and space engineering.',
    secContribTitle: '// 03. LINUX KERNEL CONTRIBUTIONS',
    secContribDesc: 'Patches submitted and accepted in upstream Linux kernel development, focused on hardware stability and compatibility.',
    secBlogTitle: '// 04. TECHNISCHE BERICHTE & KERNEL-LOGS',
    secBlogDesc: 'In-depth articles, architecture notes, and no-fluff breakdowns on bare-metal development, z/OS, kernels, and offensive security.',
    btnInspect: '▮ INSPECT CREDENTIAL →',
    btnReadDispatch: '▮ READ FULL LOG [EXPAND] →',
    footerArticle: 'Paper (DOI)',
    contribs: {
      'contrib-nouveau': [
        'IN LINUX MAINLINE',
        'Fix Copy Engine channel creation on pre-Kepler GPUs',
        'Selects the privileged channel only on Kepler and newer generations, avoiding -EINVAL failures on legacy GPUs while preserving the compatible path.',
        'View upstream commit ↗',
        'Merged into mainline (v7.4-rc2+) and stable branches 6.6, 6.12, 6.18, and 7.3.',
      ],
      'contrib-usb-audio': [
        'IN LINUX MAINLINE',
        'Fix Mic Capture Volume resolution for USB WebCamera (32e6:9221)',
        'Adds QUIRK_FLAG_MIC_RES_384 in sound/usb/quirks.c to fix the invalid 6144-step volume range (0/6144/1 → 16 steps of 1.5 dB).',
        'View upstream commit ↗',
        'Signed off by Takashi Iwai and merged into Linus Torvalds’ mainline tree.',
      ],
      'contrib-acpi': [
        'IN LINUX MAINLINE',
        'Add DMI quirk for HA0QING A520 motherboard',
        'Fixes idle-state (C-state) behavior through a DMI table in drivers/acpi/processor_idle.c, avoiding instability on bare-metal hardware.',
        'View upstream commit ↗',
        'Merged into the main Linux Kernel tree (torvalds/linux).',
      ],
      'contrib-feilong-1012': [
        'MERGED PR',
        'PR #1012 — Fix zthin C build with GCC 14+ and C23',
        'Updates C code compatibility of the zthin layer in Open Mainframe Project Feilong (z/VM) for strict builds with GCC 14+ and the C23 standard.',
        'View PR #1012 ↗',
        'Open Mainframe Project (Linux Foundation) · openmainframeproject/feilong.',
      ],
      'contrib-feilong-1006': [
        'MERGED PR',
        'PR #1006 — Roll back guest on create_vm disk/db failure',
        'Implements transactional rollback of z/VM guests when a disk or database failure happens during create_vm, avoiding orphaned resources.',
        'View PR #1006 ↗',
        'Open Mainframe Project (Linux Foundation) · openmainframeproject/feilong.',
      ],
    },
    certs: {
      'ibm-z-allstar': ['IBM Z Xplore – All-Star', 'Top-Tier Enterprise Mainframe Mastery', 'Highest achievement tier of the IBM Z Xplore program, recognizing mastery across z/OS, Enterprise COBOL, JCL, USS, REXX/Python, and Ansible automation.'],
      'ibm-hlasm': ['z/Architecture Assembler Language (Part 1 & 2)', 'Low-Level Mainframe & z/Architecture', 'High Level Assembler (HLASM) programming for IBM z/Architecture, general-purpose registers, machine instructions, macros, and memory/EBCDIC manipulation.'],
      'ibm-z-advanced': ['IBM Z Xplore – Advanced', 'Enterprise Mainframe & Automation', 'Advanced hands-on competencies in Enterprise COBOL, z/OS infrastructure automation with Ansible, dataset management, and security isolation.'],
      'ibm-cobol-vscode': ['Enterprise COBOL with VSCode', 'Modern Mainframe Tooling & DX', 'Development, compilation, testing, and debugging of Enterprise COBOL using modern tooling (Zowe CLI, VS Code, and Git pipelines).'],
      'hackersec-hcp': ['HCP V2 — HackerSec Certified Pentester', 'Offensive Security & Infra Pentesting', 'Hands-on certification proving advanced skills in network infrastructure penetration testing, control bypass, and defensive hardening.'],
      'hackersec-ctf-top2': ['Top 2 Overall Ranking — HackerSec CTF', 'Competitive Binary & Reverse Engineering', '#2 overall national ranking with 100% completion across all advanced challenges (Reverse Engineering, Binary Exploitation, Forensics, Crypto).'],
      'nasa-spaceapps': ['NASA Space Apps Challenge — Global Finalist', 'Space Science & Real-time Telemetry', '1st Place Regional Winner and Top 40 Global Finalist among thousands of international teams with Stellar Narrators (space weather telemetry).'],
    },
    dispatches: {
      'dispatch-000': ['Root Cause Analysis and Fix of a Copy Engine Channel Regression on Pre-Kepler GPUs in the Linux nouveau Driver', 'Peer-archived paper on Zenodo (DOI: 10.5281/zenodo.24641037) documenting the root cause and upstream Linux kernel commit a2b7b707d75e.'],
      'dispatch-001': ['Why IBM Mainframe z/OS and COBOL Still Power the World in 2026', 'A technical breakdown of the architecture behind 90% of global financial transactions and modern JCL, COBOL, Zowe, and Ansible workflows on z/OS.'],
      'dispatch-002': ['Building an x86 Kernel from Scratch: From BIOS to Protected Mode & Rust no_std', 'Technical write-up on designing MUNUX, an educational kernel built in C, Assembly, and Rust no_std modules.'],
      'dispatch-003': ['The Offensive Mindset in Low-Level Engineering: Lessons from #2 National CTF', 'How reverse engineering, ELF binary analysis, and memory exploitation make us stronger systems engineers.'],
    },
  },
  de: {
    bootSkip: '[KLICKEN ODER TASTE DRÜCKEN ZUM ÜBERSPRINGEN]',
    navDossier: '01. DOSSIER / BIO',
    navCerts: '02. ZERTIFIKATE',
    navContrib: '03. LINUX UPSTREAM',
    navBlog: '04. TECH-BERICHTE',
    navBoard: '▮ HARDWARE-EBENE: MAINBOARD',
    boardReturn: '⮌ ZURÜCK ZUM DOSSIER & BLOG',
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
    secCertsTitle: '// 02. KRYPTOGRAPHISCHER ZERTIFIKATE-TRESOR',
    secCertsDesc: 'Offiziell verifizierte Zertifizierungen für geschäftskritische IBM-Mainframe-Architektur (IBM Z Xplore All-Star), modernes Tooling, praktische IT-Sicherheit und Raumfahrttechnik.',
    secContribTitle: '// 03. LINUX-KERNEL-BEITRÄGE (UPSTREAM)',
    secContribDesc: 'Eingereichte und akzeptierte Patches für den Linux-Kernel mit Fokus auf Hardware-Stabilität und Kompatibilität.',
    secBlogTitle: '// 04. TECHNISCHE BERICHTE & KERNEL-LOGS',
    secBlogDesc: 'Fundierte Artikel und Architekturanalysen über Bare-Metal-Entwicklung, z/OS, Kernel und IT-Sicherheit.',
    btnInspect: '▮ ZERTIFIKAT PRÜFEN →',
    btnReadDispatch: '▮ VOLLSTÄNDIGEN LOG LESEN →',
    footerArticle: 'Artikel (DOI)',
    contribs: {
      'contrib-nouveau': [
        'IM LINUX-MAINLINE',
        'Copy-Engine-Kanalerstellung auf Pre-Kepler-GPUs behoben',
        'Wählt den privilegierten Kanal nur ab Kepler-Generationen und verhindert -EINVAL-Fehler auf älteren GPUs.',
        'Upstream-Commit ansehen ↗',
        'In Mainline (v7.4-rc2+) und den Stable-Branches 6.6, 6.12, 6.18 und 7.3 integriert.',
      ],
      'contrib-usb-audio': [
        'IM LINUX-MAINLINE',
        'Mikrofon-Lautstärkeauflösung für USB-WebCamera (32e6:9221) korrigiert',
        'Fügt QUIRK_FLAG_MIC_RES_384 in sound/usb/quirks.c hinzu, um die fehlerhafte 6144-Stufen-Skalierung (0/6144/1 → 16 Stufen à 1,5 dB) zu beheben.',
        'Upstream-Commit ansehen ↗',
        'Von Takashi Iwai übernommen und in den Mainline-Tree von Linus Torvalds gemergt.',
      ],
      'contrib-acpi': [
        'IM LINUX-MAINLINE',
        'DMI-Quirk für HA0QING-A520-Mainboard hinzugefügt',
        'Korrigiert das Verhalten der Leerlaufzustände (C-States) über eine DMI-Tabelle in drivers/acpi/processor_idle.c und vermeidet Instabilität auf Bare-Metal-Hardware.',
        'Upstream-Commit ansehen ↗',
        'In den Haupt-Baum des Linux-Kernels (torvalds/linux) übernommen.',
      ],
      'contrib-feilong-1012': [
        'PR GEMERGT',
        'PR #1012 — Fix zthin C build with GCC 14+ and C23',
        'Aktualisiert die C-Kompatibilität der zthin-Schicht im Open Mainframe Project Feilong (z/VM) für strikte Builds mit GCC 14+ und dem C23-Standard.',
        'PR #1012 ansehen ↗',
        'Open Mainframe Project (Linux Foundation) · openmainframeproject/feilong.',
      ],
      'contrib-feilong-1006': [
        'PR GEMERGT',
        'PR #1006 — Roll back guest on create_vm disk/db failure',
        'Implementiert einen transaktionalen Rollback von z/VM-Gästen bei Platten- oder Datenbankfehlern während create_vm und vermeidet verwaiste Ressourcen.',
        'PR #1006 ansehen ↗',
        'Open Mainframe Project (Linux Foundation) · openmainframeproject/feilong.',
      ],
    },
    certs: {
      'ibm-z-allstar': ['IBM Z Xplore – All-Star', 'Höchste Enterprise-Mainframe-Stufe', 'Höchste Auszeichnungsstufe im IBM Z Xplore Programm für umfassende Beherrschung von z/OS, Enterprise COBOL, JCL, USS, REXX/Python und Ansible.'],
      'ibm-hlasm': ['z/Architecture Assembler Language (Part 1 & 2)', 'Low-Level Mainframe & z/Architecture', 'High Level Assembler (HLASM) Programmierung für IBM z/Architecture, Mehrzweckregister, Maschinenbefehle, Makros sowie Speicher- und EBCDIC-Verarbeitung.'],
      'ibm-z-advanced': ['IBM Z Xplore – Advanced', 'Enterprise Mainframe & Automatisierung', 'Fortgeschrittene Praxis in Enterprise COBOL, z/OS-Automatisierung mit Ansible, Dataset-Management und Sicherheit.'],
      'ibm-cobol-vscode': ['Enterprise COBOL with VSCode', 'Modernes Mainframe-Tooling & DX', 'Entwicklung, Kompilierung und Debugging von Enterprise COBOL mit Zowe CLI, VS Code und Git-Pipelines.'],
      'hackersec-hcp': ['HCP V2 — HackerSec Certified Pentester', 'Offensiv-Sicherheit & Pentesting', 'Praxiszertifikat für fortgeschrittene Penetrationstests von Netzwerkinfrastrukturen und defensives Hardening.'],
      'hackersec-ctf-top2': ['Top 2 Overall Ranking — HackerSec CTF', 'Reverse Engineering & Binäranalyse', 'Platz 2 landesweit mit 100 % Lösung aller fortgeschrittenen Aufgaben (Reverse Engineering, Binary Exploitation, Krypto).'],
      'nasa-spaceapps': ['NASA Space Apps Challenge — Global Finalist', 'Raumfahrt & Echtzeit-Telemetrie', '1. Platz Regional und Top 40 weltweit unter tausenden internationalen Teams mit Stellar Narrators.'],
    },
    dispatches: {
      'dispatch-000': ['Root Cause Analysis & Fix einer Copy-Engine-Regression im Linux-Treiber nouveau', 'Wissenschaftlicher Preprint auf Zenodo (DOI: 10.5281/zenodo.24641037) über den Upstream-Linux-Kernel-Commit a2b7b707d75e.'],
      'dispatch-001': ['Warum IBM Mainframe z/OS und COBOL 2026 immer noch die Welt antreiben', 'Technische Analyse der Architektur hinter 90 % der globalen Finanztransaktionen sowie moderner JCL-, COBOL- und Zowe-Workflows.'],
      'dispatch-002': ['Ein x86-Kernel von Grund auf: Vom BIOS zum Protected Mode & Rust no_std', 'Technischer Bericht über das Design von MUNUX in C, Assembly und Rust no_std.'],
      'dispatch-003': ['Offensives Denken im Low-Level-Engineering: Lehren aus Platz 2 beim CTF', 'Wie Reverse Engineering und ELF-Binäranalyse uns zu besseren Systemingenieuren machen.'],
    },
  },
  es: {
    bootSkip: '[HAZ CLIC O PULSA UNA TECLA PARA SALTAR]',
    navDossier: '01. DOSSIER / BIO',
    navCerts: '02. CERTIFICACIONES',
    navContrib: '03. LINUX UPSTREAM',
    navBlog: '04. ARTÍCULOS TÉCNICOS',
    navBoard: '▮ CAPA FÍSICA: PLACA BASE',
    boardReturn: '⮌ VOLVER AL DOSSIER Y BLOG',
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
    secCertsTitle: '// 02. BÓVEDA CRIPTOGRÁFICA DE CERTIFICACIONES',
    secCertsDesc: 'Credenciales oficiales verificadas en arquitectura de misión crítica (IBM Z Xplore All-Star), herramientas modernas, seguridad ofensiva e ingeniería espacial.',
    secContribTitle: '// 03. CONTRIBUCIONES AL KERNEL LINUX',
    secContribDesc: 'Parches enviados y aceptados en el desarrollo del kernel Linux, enfocados en estabilidad de hardware y compatibilidad.',
    secBlogTitle: '// 04. ARTÍCULOS DE INGENIERÍA & KERNEL LOGS',
    secBlogDesc: 'Artículos técnicos, notas de arquitectura y análisis sobre desarrollo bare-metal, z/OS, kernels y seguridad.',
    btnInspect: '▮ INSPECCIONAR CREDENCIAL →',
    btnReadDispatch: '▮ LEER ARTÍCULO COMPLETO →',
    footerArticle: 'Artículo (DOI)',
    contribs: {
      'contrib-nouveau': [
        'EN LINUX MAINLINE',
        'Corrige creación de canal Copy Engine en GPUs pre-Kepler',
        'Selecciona el canal privilegiado solo en generaciones Kepler y posteriores, evitando el error -EINVAL en GPUs antiguas.',
        'Ver commit upstream ↗',
        'Integrado en mainline (v7.4-rc2+) y en las ramas stable 6.6, 6.12, 6.18 y 7.3.',
      ],
      'contrib-usb-audio': [
        'EN LINUX MAINLINE',
        'Corrige resolución de volumen del micrófono USB (32e6:9221)',
        'Añade QUIRK_FLAG_MIC_RES_384 en sound/usb/quirks.c para corregir el conteo inválido de pasos de volumen (0/6144/1 → 16 pasos de 1,5 dB).',
        'Ver commit upstream ↗',
        'Firmado por Takashi Iwai e integrado en el árbol principal de Linus Torvalds.',
      ],
      'contrib-acpi': [
        'EN LINUX MAINLINE',
        'Añade DMI quirk para la placa base HA0QING A520',
        'Corrige el comportamiento de los estados de reposo (C-states) mediante una tabla DMI en drivers/acpi/processor_idle.c, evitando inestabilidad en hardware bare-metal.',
        'Ver commit upstream ↗',
        'Integrado en el árbol principal del kernel Linux (torvalds/linux).',
      ],
      'contrib-feilong-1012': [
        'PR INTEGRADO',
        'PR #1012 — Fix zthin C build with GCC 14+ and C23',
        'Actualiza la compatibilidad del código C de la capa zthin en Open Mainframe Project Feilong (z/VM) para compilación estricta con GCC 14+ y el estándar C23.',
        'Ver PR #1012 ↗',
        'Open Mainframe Project (Linux Foundation) · openmainframeproject/feilong.',
      ],
      'contrib-feilong-1006': [
        'PR INTEGRADO',
        'PR #1006 — Roll back guest on create_vm disk/db failure',
        'Implementa rollback transaccional de guests z/VM cuando ocurre un fallo de disco o de base de datos durante create_vm, evitando recursos huérfanos.',
        'Ver PR #1006 ↗',
        'Open Mainframe Project (Linux Foundation) · openmainframeproject/feilong.',
      ],
    },
    certs: {
      'ibm-z-allstar': ['IBM Z Xplore – All-Star', 'Máximo Dominio Enterprise Mainframe', 'Nivel máximo del programa IBM Z Xplore, acreditando dominio completo en z/OS, Enterprise COBOL, JCL, USS, REXX/Python y Ansible.'],
      'ibm-hlasm': ['z/Architecture Assembler Language (Part 1 & 2)', 'Mainframe Bajo Nivel y z/Architecture', 'Programación en High Level Assembler (HLASM) para IBM z/Architecture, registros de propósito general, instrucciones de máquina, macros y manipulación de memoria/EBCDIC.'],
      'ibm-z-advanced': ['IBM Z Xplore – Advanced', 'Mainframe & Automatización Enterprise', 'Competencias avanzadas en Enterprise COBOL, automatización z/OS con Ansible, gestión de datasets y seguridad.'],
      'ibm-cobol-vscode': ['Enterprise COBOL with VSCode', 'Herramientas Modernas Mainframe', 'Desarrollo, compilación y depuración de Enterprise COBOL con Zowe CLI, VS Code e integración Git.'],
      'hackersec-hcp': ['HCP V2 — HackerSec Certified Pentester', 'Seguridad Ofensiva & Pentesting', 'Certificación práctica que demuestra habilidades avanzadas en pruebas de penetración de redes y hardening defensivo.'],
      'hackersec-ctf-top2': ['Top 2 Overall Ranking — HackerSec CTF', 'Ingeniería Inversa & Binarios', '2º puesto nacional con 100% de desafíos avanzados completados (Ingeniería Inversa, Explotación de Binarios y Criptografía).'],
      'nasa-spaceapps': ['NASA Space Apps Challenge — Global Finalist', 'Ciencia Espacial & Telemetría', '1º Lugar Regional y Top 40 Mundial entre miles de equipos internacionales con Stellar Narrators.'],
    },
    dispatches: {
      'dispatch-000': ['Análisis de Causa Raíz y Corrección de Regresión en el Driver Linux nouveau', 'Artículo científico publicado en Zenodo (DOI: 10.5281/zenodo.24641037) sobre el commit upstream a2b7b707d75e en el kernel Linux.'],
      'dispatch-001': ['Por qué el Mainframe z/OS y COBOL siguen dominando el mundo en 2026', 'Análisis técnico de la arquitectura detrás del 90% de las transacciones financieras globales y el uso moderno de JCL, COBOL y Zowe.'],
      'dispatch-002': ['Construyendo un Kernel x86 desde Cero: De la BIOS al Modo Protegido y Rust no_std', 'Relato técnico sobre el diseño de MUNUX en C, Assembly y módulos en Rust no_std.'],
      'dispatch-003': ['Mentalidad Ofensiva en Ingeniería de Bajo Nivel: Lecciones del Top 2 en CTF', 'Cómo la ingeniería inversa y el análisis de binarios ELF nos hacen mejores ingenieros de sistemas.'],
    },
  },
  fr: {
    bootSkip: '[CLIQUEZ OU APPUYEZ SUR UNE TOUCHE POUR PASSER]',
    navDossier: '01. DOSSIER / BIO',
    navCerts: '02. CERTIFICATIONS',
    navContrib: '03. LINUX UPSTREAM',
    navBlog: '04. ARTICLES TECH',
    navBoard: '▮ COUCHE MATÉRIELLE : CARTE MÈRE',
    boardReturn: '⮌ RETOUR AU DOSSIER & BLOG',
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
    secCertsTitle: '// 02. COFFRE CRYPTOGRAPHIQUE DES CERTIFICATIONS',
    secCertsDesc: 'Certifications officielles vérifiées en architecture critique Mainframe IBM (IBM Z Xplore All-Star), outillage moderne, sécurité offensive et ingénierie spatiale.',
    secContribTitle: '// 03. CONTRIBUTIONS AU NOYAU LINUX',
    secContribDesc: 'Correctifs soumis et acceptés dans le noyau Linux upstream, axés sur la stabilité matérielle et la compatibilité.',
    secBlogTitle: '// 04. NOTES D’INGÉNIERIE & KERNEL LOGS',
    secBlogDesc: 'Articles approfondis et analyses d’architecture sur le développement bare-metal, z/OS, les noyaux et la sécurité.',
    btnInspect: '▮ INSPECTER LE CERTIFICAT →',
    btnReadDispatch: '▮ LIRE L’ARTICLE COMPLET →',
    footerArticle: 'Article (DOI)',
    contribs: {
      'contrib-nouveau': [
        'DANS LINUX MAINLINE',
        'Corrige la création de canal Copy Engine sur les GPU pré-Kepler',
        'Sélectionne le canal privilégié uniquement à partir de Kepler, évitant l’erreur -EINVAL sur les anciens GPU.',
        'Voir le commit upstream ↗',
        'Intégré dans mainline (v7.4-rc2+) et les branches stable 6.6, 6.12, 6.18 et 7.3.',
      ],
      'contrib-usb-audio': [
        'DANS LINUX MAINLINE',
        'Corrige la résolution du volume micro USB (32e6:9221)',
        'Ajoute QUIRK_FLAG_MIC_RES_384 dans sound/usb/quirks.c pour corriger les pas de volume invalides (0/6144/1 → 16 paliers de 1,5 dB).',
        'Voir le commit upstream ↗',
        'Approuvé par Takashi Iwai et intégré dans l’arbre principal de Linus Torvalds.',
      ],
      'contrib-acpi': [
        'DANS LINUX MAINLINE',
        'Ajoute un DMI quirk pour la carte mère HA0QING A520',
        'Corrige le comportement des états d’inactivité (C-states) via une table DMI dans drivers/acpi/processor_idle.c, évitant l’instabilité sur du matériel bare-metal.',
        'Voir le commit upstream ↗',
        'Intégré dans l’arbre principal du noyau Linux (torvalds/linux).',
      ],
      'contrib-feilong-1012': [
        'PR FUSIONNÉE',
        'PR #1012 — Fix zthin C build with GCC 14+ and C23',
        'Met à jour la compatibilité du code C de la couche zthin dans Open Mainframe Project Feilong (z/VM) pour une compilation stricte avec GCC 14+ et le standard C23.',
        'Voir la PR #1012 ↗',
        'Open Mainframe Project (Linux Foundation) · openmainframeproject/feilong.',
      ],
      'contrib-feilong-1006': [
        'PR FUSIONNÉE',
        'PR #1006 — Roll back guest on create_vm disk/db failure',
        'Implémente un rollback transactionnel des guests z/VM lors d’un échec disque ou base de données pendant create_vm, évitant les ressources orphelines.',
        'Voir la PR #1006 ↗',
        'Open Mainframe Project (Linux Foundation) · openmainframeproject/feilong.',
      ],
    },
    certs: {
      'ibm-z-allstar': ['IBM Z Xplore – All-Star', 'Maîtrise Mainframe Niveau Maximal', 'Plus haut niveau du programme IBM Z Xplore, validant la maîtrise de z/OS, Enterprise COBOL, JCL, USS, REXX/Python et Ansible.'],
      'ibm-hlasm': ['z/Architecture Assembler Language (Part 1 & 2)', 'Mainframe Bas Niveau & z/Architecture', 'Programmation en High Level Assembler (HLASM) pour IBM z/Architecture, registres généraux, instructions machine, macros et manipulation mémoire/EBCDIC.'],
      'ibm-z-advanced': ['IBM Z Xplore – Advanced', 'Mainframe & Automatisation', 'Compétences avancées en Enterprise COBOL, automatisation z/OS avec Ansible, gestion des datasets et sécurité.'],
      'ibm-cobol-vscode': ['Enterprise COBOL with VSCode', 'Outillage Moderne Mainframe', 'Développement, compilation et débogage Enterprise COBOL avec Zowe CLI, VS Code et Git.'],
      'hackersec-hcp': ['HCP V2 — HackerSec Certified Pentester', 'Sécurité Offensive & Pentest', 'Certification pratique validant des compétences avancées en tests d’intrusion réseau et durcissement défensif.'],
      'hackersec-ctf-top2': ['Top 2 Overall Ranking — HackerSec CTF', 'Rétro-ingénierie & Binaires', '2e place nationale avec 100 % des défis avancés résolus (Rétro-ingénierie, Exploitation binaire, Cryptographie).'],
      'nasa-spaceapps': ['NASA Space Apps Challenge — Global Finalist', 'Science Spatiale & Télémétrie', '1re place régionale et Top 40 mondial parmi des milliers d’équipes internationales avec Stellar Narrators.'],
    },
    dispatches: {
      'dispatch-000': ['Analyse et correction d’une régression Copy Engine dans le pilote Linux nouveau', 'Article scientifique publié sur Zenodo (DOI : 10.5281/zenodo.24641037) documentant le commit upstream a2b7b707d75e.'],
      'dispatch-001': ['Pourquoi le Mainframe z/OS et COBOL dominent encore le monde en 2026', 'Analyse technique de l’architecture derrière 90 % des transactions financières mondiales et des flux JCL, COBOL et Zowe.'],
      'dispatch-002': ['Construire un noyau x86 de zéro : Du BIOS au Mode Protégé et Rust no_std', 'Retour technique sur la conception de MUNUX en C, Assembleur et Rust no_std.'],
      'dispatch-003': ['L’état d’esprit offensif en ingénierie bas niveau : Leçons du Top 2 CTF', 'Comment la rétro-ingénierie et l’analyse binaire ELF forment de meilleurs ingénieurs système.'],
    },
  },
  ja: {
    bootSkip: '[クリックまたはキーを押してブートをスキップ]',
    navDossier: '01. プロフィール',
    navCerts: '02. 認定資格',
    navContrib: '03. LINUX カーネル貢献',
    navBlog: '04. 技術ブログ',
    navBoard: '▮ ハードウェア層：マザーボード',
    boardReturn: '⮌ プロフィール・ブログへ戻る',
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
    secCertsTitle: '// 02. 暗号化認定資格ボールト',
    secCertsDesc: 'ミッションクリティカルなIBMメインフレーム（IBM Z Xplore All-Star）、モダン開発ツール、実践セキュリティ、宇宙工学における公式認定資格。',
    secContribTitle: '// 03. LINUX カーネルへの貢献 (UPSTREAM)',
    secContribDesc: 'ハードウェアの安定性と互換性向上のためにLinuxカーネルへ提出・採択されたパッチ。',
    secBlogTitle: '// 04. エンジニアリング記録 & カーネルログ',
    secBlogDesc: 'ベアメタル開発、z/OS、OSカーネル、セキュリティに関する技術記事とアーキテクチャ解説。',
    btnInspect: '▮ 認定資格の詳細 →',
    btnReadDispatch: '▮ 記事全文を読む →',
    footerArticle: '論文 (DOI)',
    contribs: {
      'contrib-nouveau': [
        'LINUX MAINLINE マージ済み',
        'Pre-Kepler GPUにおけるCopy Engineチャネル生成バグの修正',
        '特権チャネルの選択をKepler世代以降に限定し、旧世代GPUでの-EINVALエラーを解消して互換パスを維持。',
        'アップストリームコミットを見る ↗',
        'mainline (v7.4-rc2+) および stableブランチ 6.6、6.12、6.18、7.3 に統合済み。',
      ],
      'contrib-usb-audio': [
        'LINUX MAINLINE マージ済み',
        'USB WebCamera (32e6:9221) のマイク音量分解能を修正',
        'sound/usb/quirks.c に QUIRK_FLAG_MIC_RES_384 を追加し、不正な6144段階の音量カウント（0/6144/1 → 1.5 dB刻み16段階）を修正。',
        'アップストリームコミットを見る ↗',
        'Takashi Iwai により署名され、Linus Torvalds のメインラインツリーに統合済み。',
      ],
      'contrib-acpi': [
        'LINUX MAINLINE マージ済み',
        'HA0QING A520 マザーボード向け DMI quirk を追加',
        'drivers/acpi/processor_idle.c の DMI テーブルでアイドル状態 (C-state) の挙動を修正し、ベアメタル環境での不安定さを防ぎます。',
        'アップストリームのコミットを見る ↗',
        'Linux カーネル本流 (torvalds/linux) に統合されました。',
      ],
      'contrib-feilong-1012': [
        'PR マージ済み',
        'PR #1012 — Fix zthin C build with GCC 14+ and C23',
        'Open Mainframe Project Feilong (z/VM) の zthin 層の C コードを、GCC 14+ と C23 規格での厳格なビルドに対応させます。',
        'PR #1012 を見る ↗',
        'Open Mainframe Project (Linux Foundation) · openmainframeproject/feilong.',
      ],
      'contrib-feilong-1006': [
        'PR マージ済み',
        'PR #1006 — Roll back guest on create_vm disk/db failure',
        'create_vm 中にディスクまたはデータベースの障害が起きた際に z/VM ゲストをトランザクション的にロールバックし、孤立リソースを防ぎます。',
        'PR #1006 を見る ↗',
        'Open Mainframe Project (Linux Foundation) · openmainframeproject/feilong.',
      ],
    },
    certs: {
      'ibm-z-allstar': ['IBM Z Xplore – All-Star', '最上位エンタープライズ・メインフレーム認定', 'IBM Z Xploreプログラムの最高位認定。z/OS、Enterprise COBOL、JCL、USS、REXX/Python、Ansible自動化における総合的な技術力を証明。'],
      'ibm-hlasm': ['z/Architecture Assembler Language (Part 1 & 2)', '低レイヤー・メインフレーム & z/Architecture', 'IBM z/Architecture向けHigh Level Assembler（HLASM）プログラミング、汎用レジスタ、機械語命令、マクロ、メモリおよびEBCDIC制御。'],
      'ibm-z-advanced': ['IBM Z Xplore – Advanced', 'メインフレーム & 自動化技術', 'Enterprise COBOL、Ansibleによるz/OSインフラ自動化、データセット管理、セキュリティ分離の実践的スキルを認定。'],
      'ibm-cobol-vscode': ['Enterprise COBOL with VSCode', 'モダン・メインフレーム開発環境', 'Zowe CLI、VS Code、Git連携を用いたEnterprise COBOLの開発・コンパイル・デバッグ技術を習得。'],
      'hackersec-hcp': ['HCP V2 — HackerSec Certified Pentester', '攻撃的セキュリティ & ペネトレーションテスト', 'ネットワーク侵入テスト、防御回避、システム堅牢化に関する高度な実践スキルを証明する実技認定。'],
      'hackersec-ctf-top2': ['Top 2 Overall Ranking — HackerSec CTF', 'リバースエンジニアリング & バイナリ解析', '国内総合ランキング2位（全上級課題100%完答：リバースエンジニアリング、バイナリ悪用、フォレンジック、暗号解読）。'],
      'nasa-spaceapps': ['NASA Space Apps Challenge — Global Finalist', '宇宙科学 & リアルタイムテレメトリ', '地域大会1位および世界数千チーム中のTop 40ファイナリストに選出（Stellar Narratorsプロジェクト）。'],
    },
    dispatches: {
      'dispatch-000': ['Linux nouveauドライバにおけるCopy Engine回帰バグの根本原因分析と修正', 'Zenodo公開論文（DOI: 10.5281/zenodo.24641037）。Linuxカーネルへのアップストリームコミット a2b7b707d75e を解説。'],
      'dispatch-001': ['2026年においてもIBMメインフレーム z/OS と COBOL が世界を支え続ける理由', '世界の金融取引の90%を支えるアーキテクチャと、z/OS上のモダンなJCL・COBOL・Zoweワークフローの技術解説。'],
      'dispatch-002': ['ゼロから作るx86カーネル：BIOSからプロテクトモード、Rust no_stdまで', 'C言語・アセンブリ・Rust no_stdで設計した教育用カーネルMUNUXの開発記録。'],
      'dispatch-003': ['低レイヤー開発における攻撃的思考：CTF国内2位からの教訓', 'リバースエンジニアリングやELFバイナリ解析がシステムエンジニアリング力をどう高めるか。'],
    },
  },
};

window.MUNUX_CLI_I18N = {
  pt: {
    help: `\nComandos disponíveis no terminal MUNUX:\n  [bio]         - Exibe o dossiê profissional de Munique Feitoza\n  [certs]       - Lista as certificações e credenciais verificadas\n  [blog]        - Lista os despachos técnicos e artigos de engenharia\n  [read 1|2|3]  - Abre o despacho correspondente para leitura\n  [pcb]         - Alterna para o modo de hardware interativo (Placa-mãe)\n  [neofetch]    - Exibe o status da arquitetura do sistema\n  [matrix]      - Executa sequência de rastreamento de pacotes\n  [contact]     - Informações de contato e links diretos\n  [clear]       - Limpa o terminal de comando\n`,
    bio: `\nOPERADOR: Munique Feitoza\nPAPEL:    Engenheira de Software & Sistemas\nFOCO:     Mainframe (IBM z/OS, COBOL, JCL) · Low-Level (Rust, C, Assembly) · Pentest (HCP V2) · SRE\nRESUMO:   Engenheira solo e fundadora com histórico comprovado em sistemas de missão crítica,\n          daemons bare-metal, IBM Z Xplore All-Star, Top 2 CTF e finalista global NASA Space Apps.\n`,
    contact: `\nE-MAIL:   muniquefeitoz4@gmail.com\nLINKEDIN: linkedin.com/in/muniquefeitoza/\nGITHUB:   github.com/Munique-Feitoza\nDOI:      https://doi.org/10.5281/zenodo.24641037\nLATTES:   https://lattes.cnpq.br/3682328283763894\nTEL:      +55 (21) 99408-9964\nLOCAL:    Rio de Janeiro, RJ (Disponível para Remoto / Híbrido / Realocação)\n`,
    opening: 'Abrindo despacho',
    readUsage: 'Uso: read 1, read 2, read 3 ou read 4',
    pcbSwitch: 'Chaveando barramento para CAMADA FÍSICA (PCB)...',
    unknownCmd: 'Comando não reconhecido: "{cmd}". Digite \'help\'.',
  },
  en: {
    help: `\nAvailable commands in MUNUX terminal:\n  [bio]         - Show Munique Feitoza's engineering dossier\n  [certs]       - List verified certifications & credentials\n  [blog]        - List technical dispatches & articles\n  [read 1|2|3]  - Open the corresponding article\n  [pcb]         - Switch to interactive hardware mode (Mainboard)\n  [neofetch]    - Display system architecture status\n  [matrix]      - Run packet trace sequence\n  [contact]     - Contact info & direct links\n  [clear]       - Clear terminal output\n`,
    bio: `\nOPERATOR: Munique Feitoza\nROLE:     Software & Systems Engineer\nFOCUS:    Mainframe (IBM z/OS, COBOL, JCL) · Low-Level (Rust, C, Assembly) · Pentest (HCP V2) · SRE\nSUMMARY:  Founding systems engineer with proven track record in mission-critical systems,\n          bare-metal daemons, IBM Z Xplore All-Star, #2 CTF, and NASA Space Apps Global Finalist.\n`,
    contact: `\nEMAIL:    muniquefeitoz4@gmail.com\nLINKEDIN: linkedin.com/in/muniquefeitoza/\nGITHUB:   github.com/Munique-Feitoza\nDOI:      https://doi.org/10.5281/zenodo.24641037\nLATTES:   https://lattes.cnpq.br/3682328283763894\nPHONE:    +55 (21) 99408-9964\nLOCATION: Rio de Janeiro, Brazil (Open to Remote / Hybrid / Relocation)\n`,
    opening: 'Opening dispatch',
    readUsage: 'Usage: read 1, read 2, read 3, or read 4',
    pcbSwitch: 'Switching bus to HARDWARE LAYER (PCB)...',
    unknownCmd: 'Unknown command: "{cmd}". Type \'help\'.',
  },
  de: {
    help: `\nVerfügbare Befehle im MUNUX-Terminal:\n  [bio]         - Zeigt das Ingenieur-Dossier von Munique Feitoza\n  [certs]       - Listet verifizierte Zertifikate auf\n  [blog]        - Listet technische Berichte & Artikel auf\n  [read 1|2|3]  - Öffnet den entsprechenden Artikel\n  [pcb]         - Wechselt zur interaktiven Hardware-Ansicht (Mainboard)\n  [neofetch]    - Zeigt System- & Architekturstatus\n  [matrix]      - Führt Paket-Trace-Sequenz aus\n  [contact]     - Kontaktinformationen & Links\n  [clear]       - Terminal leeren\n`,
    bio: `\nOPERATOR: Munique Feitoza\nROLLE:    Software- & Systemingenieurin\nFOKUS:    Mainframe (IBM z/OS, COBOL, JCL) · Low-Level (Rust, C, Assembly) · Pentest (HCP V2) · SRE\nPROFIL:   Systemingenieurin mit Erfahrung in geschäftskritischen Systemen, Bare-Metal-Daemons,\n          IBM Z Xplore All-Star, Platz 2 CTF und NASA Space Apps Global Finalist.\n`,
    contact: `\nE-MAIL:   muniquefeitoz4@gmail.com\nLINKEDIN: linkedin.com/in/muniquefeitoza/\nGITHUB:   github.com/Munique-Feitoza\nDOI:      https://doi.org/10.5281/zenodo.24641037\nLATTES:   https://lattes.cnpq.br/3682328283763894\nTELEFON:  +55 (21) 99408-9964\nSTANDORT: Rio de Janeiro, Brasilien (Verfügbar für Remote / Hybrid / Umzug)\n`,
    opening: 'Öffne Bericht',
    readUsage: 'Verwendung: read 1, read 2, read 3 oder read 4',
    pcbSwitch: 'Wechsle zur HARDWARE-EBENE (PCB)...',
    unknownCmd: 'Unbekannter Befehl: "{cmd}". Tippe \'help\'.',
  },
  es: {
    help: `\nComandos disponibles en la terminal MUNUX:\n  [bio]         - Muestra el dossier profesional de Munique Feitoza\n  [certs]       - Lista las certificaciones verificadas\n  [blog]        - Lista los artículos técnicos\n  [read 1|2|3]  - Abre el artículo correspondiente\n  [pcb]         - Cambia al modo hardware interactivo (Placa base)\n  [neofetch]    - Muestra el estado de la arquitectura\n  [matrix]      - Ejecuta secuencia de rastreo de paquetes\n  [contact]     - Información de contacto y enlaces\n  [clear]       - Limpia la terminal\n`,
    bio: `\nOPERADOR: Munique Feitoza\nROL:      Ingeniera de Software y Sistemas\nENFOQUE:  Mainframe (IBM z/OS, COBOL, JCL) · Bajo Nivel (Rust, C, Assembly) · Pentest (HCP V2) · SRE\nRESUMEN:  Ingeniera fundadora con experiencia en sistemas críticos, daemons bare-metal,\n          IBM Z Xplore All-Star, Top 2 CTF y Finalista Global NASA Space Apps.\n`,
    contact: `\nEMAIL:    muniquefeitoz4@gmail.com\nLINKEDIN: linkedin.com/in/muniquefeitoza/\nGITHUB:   github.com/Munique-Feitoza\nDOI:      https://doi.org/10.5281/zenodo.24641037\nLATTES:   https://lattes.cnpq.br/3682328283763894\nTEL:      +55 (21) 99408-9964\nLUGAR:    Río de Janeiro, Brasil (Disponible para Remoto / Híbrido / Reubicación)\n`,
    opening: 'Abriendo artículo',
    readUsage: 'Uso: read 1, read 2, read 3 o read 4',
    pcbSwitch: 'Cambiando a CAPA FÍSICA (PCB)...',
    unknownCmd: 'Comando no reconocido: "{cmd}". Escribe \'help\'.',
  },
  fr: {
    help: `\nCommandes disponibles dans le terminal MUNUX :\n  [bio]         - Affiche le dossier professionnel de Munique Feitoza\n  [certs]       - Liste les certifications vérifiées\n  [blog]        - Liste les articles techniques\n  [read 1|2|3]  - Ouvre l'article correspondant\n  [pcb]         - Passe en mode matériel interactif (Carte mère)\n  [neofetch]    - Affiche l'état de l'architecture système\n  [matrix]      - Exécute une trace réseau\n  [contact]     - Coordonnées et liens directs\n  [clear]       - Efface le terminal\n`,
    bio: `\nOPÉRATEUR : Munique Feitoza\nRÔLE :      Ingénieure Logiciel & Systèmes\nFOCUS :     Mainframe (IBM z/OS, COBOL, JCL) · Bas Niveau (Rust, C, Assembly) · Pentest (HCP V2) · SRE\nRÉSUMÉ :    Ingénieure systèmes experte en architectures critiques, daemons bare-metal,\n            IBM Z Xplore All-Star, Top 2 CTF et Finaliste Mondiale NASA Space Apps.\n`,
    contact: `\nEMAIL :    muniquefeitoz4@gmail.com\nLINKEDIN : linkedin.com/in/muniquefeitoza/\nGITHUB :   github.com/Munique-Feitoza\nDOI :      https://doi.org/10.5281/zenodo.24641037\nLATTES :   https://lattes.cnpq.br/3682328283763894\nTÉL :      +55 (21) 99408-9964\nLIEU :     Rio de Janeiro, Brésil (Télétravail / Hybride / Mobilité)\n`,
    opening: 'Ouverture de l’article',
    readUsage: 'Utilisation : read 1, read 2, read 3 ou read 4',
    pcbSwitch: 'Basculement vers COUCHE MATÉRIELLE (PCB)...',
    unknownCmd: 'Commande inconnue : "{cmd}". Tapez \'help\'.',
  },
  ja: {
    help: `\nMUNUXターミナル 利用可能コマンド:\n  [bio]         - Munique Feitoza の経歴・プロフィールを表示\n  [certs]       - 公式認定資格一覧を表示\n  [blog]        - 技術記事一覧を表示\n  [read 1|2|3]  - 指定した記事を開く\n  [pcb]         - インタラクティブ・ハードウェアモード（マザーボード）へ切替\n  [neofetch]    - システムアーキテクチャ状態を表示\n  [matrix]      - パケットトレースを実行\n  [contact]     - 連絡先・リンクを表示\n  [clear]       - ターミナル出力をクリア\n`,
    bio: `\nオペレーター: Munique Feitoza\n職種:         ソフトウェア＆システムエンジニア\n専門領域:     メインフレーム (IBM z/OS, COBOL, JCL) · 低レイヤー (Rust, C, ASM) · Pentest · SRE\n概要:         ミッションクリティカルシステム、Bare-Metalデーモン開発、IBM Z Xplore All-Star取得、\n              国内CTF 2位、NASA Space Apps グローバルファイナリスト。\n`,
    contact: `\nE-MAIL:   muniquefeitoz4@gmail.com\nLINKEDIN: linkedin.com/in/muniquefeitoza/\nGITHUB:   github.com/Munique-Feitoza\nDOI:      https://doi.org/10.5281/zenodo.24641037\nLATTES:   https://lattes.cnpq.br/3682328283763894\nTEL:      +55 (21) 99408-9964\n所在地:   ブラジル・リオデジャネイロ（リモート / 移住可）\n`,
    opening: '記事を開いています',
    readUsage: '使い方: read 1, read 2, read 3 または read 4',
    pcbSwitch: 'ハードウェア層（PCB）へ切り替え中...',
    unknownCmd: '不明なコマンドです: "{cmd}"。\'help\' を入力してください。',
  },
};

function detectDefaultLang() {
  const saved = localStorage.getItem('munux_lang');
  if (saved && MUNUX_I18N[saved]) return saved;
  const nav = (navigator.language || 'en').toLowerCase();
  if (nav.startsWith('pt')) return 'pt';
  if (nav.startsWith('de')) return 'de';
  if (nav.startsWith('es')) return 'es';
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

  setText('#boot > div', dict.bootSkip);
  setText('#nav-btn-dossier', dict.navDossier);
  setText('#nav-btn-certs', dict.navCerts);
  setText('#nav-btn-contributions', dict.navContrib);
  setText('#nav-btn-blog', dict.navBlog);
  setText('#nav-btn-board', dict.navBoard);
  setText('#board-return-btn', dict.boardReturn);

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

  setText('#sec-certs .section-tag', dict.secCertsTitle);
  setText('#sec-certs .section-desc', dict.secCertsDesc);
  setText('#sec-contributions .section-tag', dict.secContribTitle);
  setText('#sec-contributions .section-desc', dict.secContribDesc);
  setText('#sec-dispatches .section-tag', dict.secBlogTitle);
  setText('#sec-dispatches .section-desc', dict.secBlogDesc);
  setText('.dossier-footer-links a[href*="zenodo"]', dict.footerArticle);

  Object.entries(dict.contribs || {}).forEach(([id, [status, title, body, linkTxt, note]]) => {
    const card = document.getElementById(id);
    if (!card) return;
    const st = card.querySelector('.contribution-status');
    const h3 = card.querySelector('h3');
    const p = card.querySelector('p');
    const a = card.querySelector('a');
    const sm = card.querySelector('small');
    if (st) st.textContent = status;
    if (h3) h3.textContent = title;
    if (p) p.textContent = body;
    if (a) a.textContent = linkTxt;
    if (sm) sm.textContent = note;
  });

  Object.entries(dict.certs || {}).forEach(([id, [title, cat, sum]]) => {
    const card = document.querySelector(`.cert-card[data-id="${id}"]`);
    if (!card) return;
    const tEl = card.querySelector('.cert-title');
    const cEl = card.querySelector('.cert-category');
    const sEl = card.querySelector('.cert-summary');
    const bEl = card.querySelector('.btn-cert-inspect');
    const badgeEl = card.querySelector('.cert-badge');
    if (tEl) tEl.textContent = title;
    if (cEl) cEl.textContent = cat;
    if (sEl) sEl.textContent = sum;
    if (bEl) bEl.textContent = dict.btnInspect;
    if (badgeEl && id === 'hackersec-ctf-top2') {
      const badgeMap = { pt: 'TOP 2 NACIONAL', en: 'TOP 2 NATIONAL', de: 'PLATZ 2 NATIONAL', es: 'TOP 2 NACIONAL', fr: 'TOP 2 NATIONAL', ja: '国内2位' };
      badgeEl.textContent = badgeMap[lang] || 'TOP 2 NATIONAL';
    }
    if (badgeEl && id === 'nasa-spaceapps') {
      const badgeMap = { pt: 'NASA · FINALISTA GLOBAL', en: 'NASA · GLOBAL FINALIST', de: 'NASA · WELTFINALIST', es: 'NASA · FINALISTA GLOBAL', fr: 'NASA · FINALISTE MONDIAL', ja: 'NASA · 世界ファイナリスト' };
      badgeEl.textContent = badgeMap[lang] || 'NASA · GLOBAL FINALIST';
    }
  });

  Object.entries(dict.dispatches || {}).forEach(([id, [title, sum]]) => {
    const card = document.getElementById(id);
    if (!card) return;
    const tEl = card.querySelector('.dispatch-title');
    const sEl = card.querySelector('.dispatch-summary');
    const bEl = card.querySelector('.btn-read-dispatch');
    if (tEl) tEl.textContent = title;
    if (sEl) sEl.textContent = sum;
    if (bEl) bEl.textContent = dict.btnReadDispatch;
  });

  const trigger = document.getElementById('lang-trigger');
  const labelsMap = { pt: '🇧🇷 PT ▾', en: '🇺🇸 EN ▾', de: '🇩🇪 DE ▾', es: '🇪🇸 ES ▾', fr: '🇫🇷 FR ▾', ja: '🇯🇵 JA ▾' };
  if (trigger) trigger.textContent = labelsMap[lang] || '🇧🇷 PT ▾';
  document.querySelectorAll('.lang-option').forEach((opt) => {
    opt.classList.toggle('active', opt.dataset.lang === lang);
  });

  const ui = window.MUNUX_UI_LABELS?.[lang] || window.MUNUX_UI_LABELS?.en;
  if (ui) {
    setText('#cert-modal .modal-body h4', ui.verifiedSkills);
    setText('#cm-link', ui.verifyCredential);
    setText('#cert-modal footer span', ui.cryptoValid);
    setText('#dispatch-modal footer span', ui.authorLogs);
    setText('#dispatch-modal footer .modal-close-btn', ui.closeRead);
    document.querySelectorAll('#cert-modal .modal-close-btn, #dispatch-modal .modal-head .modal-close-btn').forEach((b) => {
      b.textContent = ui.closeModal;
    });
  }
}

window.MUNUX_UI_LABELS = {
  pt: { close: '▮ FECHAR', closeModal: '▮ FECHAR [ESC]', openRepo: 'ABRIR REPO →', comingSoon: 'EM BREVE', verifiedSkills: 'Competências Verificadas', verifyCredential: 'VERIFICAR CREDENCIAL OFICIAL →', cryptoValid: 'CRIPTO-VERIFICAÇÃO: VÁLIDA', authorLogs: 'AUTORA: MUNIQUE FEITOZA // MUNUX KERNEL LOGS', closeRead: '▮ FECHAR LEITURA' },
  en: { close: '▮ CLOSE', closeModal: '▮ CLOSE [ESC]', openRepo: 'OPEN REPO →', comingSoon: 'COMING SOON', verifiedSkills: 'Verified Skills', verifyCredential: 'VERIFY OFFICIAL CREDENTIAL →', cryptoValid: 'CRYPTO-VERIFICATION: VALID', authorLogs: 'AUTHOR: MUNIQUE FEITOZA // MUNUX KERNEL LOGS', closeRead: '▮ CLOSE READER' },
  de: { close: '▮ SCHLIESSEN', closeModal: '▮ SCHLIESSEN [ESC]', openRepo: 'REPO ÖFFNEN →', comingSoon: 'BALD VERFÜGBAR', verifiedSkills: 'Verifizierte Kompetenzen', verifyCredential: 'OFFIZIELLES ZERTIFIKAT PRÜFEN →', cryptoValid: 'KRYPTO-VERIFIZIERUNG: GÜLTIG', authorLogs: 'AUTORIN: MUNIQUE FEITOZA // MUNUX KERNEL LOGS', closeRead: '▮ ARTIKEL SCHLIESSEN' },
  es: { close: '▮ CERRAR', closeModal: '▮ CERRAR [ESC]', openRepo: 'ABRIR REPO →', comingSoon: 'PRÓXIMAMENTE', verifiedSkills: 'Competencias Verificadas', verifyCredential: 'VERIFICAR CREDENCIAL OFICIAL →', cryptoValid: 'CRIPTO-VERIFICACIÓN: VÁLIDA', authorLogs: 'AUTORA: MUNIQUE FEITOZA // MUNUX KERNEL LOGS', closeRead: '▮ CERRAR LECTURA' },
  fr: { close: '▮ FERMER', closeModal: '▮ FERMER [ESC]', openRepo: 'OUVRIR REPO →', comingSoon: 'BIENTÔT', verifiedSkills: 'Compétences Vérifiées', verifyCredential: 'VÉRIFIER LA CERTIFICATION →', cryptoValid: 'VÉRIFICATION CRYPTO: VALIDE', authorLogs: 'AUTEURE : MUNIQUE FEITOZA // MUNUX KERNEL LOGS', closeRead: '▮ FERMER' },
  ja: { close: '▮ 閉じる', closeModal: '▮ 閉じる [ESC]', openRepo: 'リポジトリを開く →', comingSoon: '準備中', verifiedSkills: '認定スキル', verifyCredential: '公式認定を確認 →', cryptoValid: '暗号検証：有効', authorLogs: '著者：MUNIQUE FEITOZA // MUNUX KERNEL LOGS', closeRead: '▮ 記事を閉じる' },
};

window.MUNUX_CHIPS_I18N = {
  pt: {
    cpu: { sub: 'ENGENHEIRA DE SOFTWARE & SISTEMAS', desc: 'Engenheira de Software & Sistemas com foco em sistemas de missão crítica, Mainframe (IBM z/OS, COBOL, JCL), programação de baixo nível (Linux Internals, Rust, C, Assembly), telemetria bare-metal e confiabilidade operacional (SRE/Platform).' },
    ram: { sub: 'memória alta velocidade · 6400MT/s', desc: 'Barramento de memória de alta velocidade com ECC e baixa latência para cargas críticas de sistemas operacionais, emulação de mainframes e processamento concorrente em tempo real.' },
    'munux-os': { sub: 'OS & Mainframe · C/Rust/COBOL/z/OS', desc: 'Sistema operacional e ambiente low-level feito do zero com kernel monolítico próprio x86 e laboratório integrado de arquiteturas enterprise e Mainframe IBM z/OS (COBOL, JCL, HLASM).' },
    'munux-books': { sub: 'leitura & tradução · Kotlin', desc: 'App Android (Kotlin + Jetpack Compose) para leitura e tradução inteligente de livros (EPUB e PDF). Traduz capítulos automaticamente com interface ergonômica.' },
    'reactive-workspace': { sub: 'terminal gamificado · Rust', desc: 'Terminal gamificado para Linux feito em Rust com Ratatui. Combina shell interativo completo com progressão por XP, níveis e painéis de telemetria adaptativa.' },
    'server-controller': { sub: 'pocket NOC · Rust+Kotlin', desc: 'Pocket NOC: monitoramento e segurança remota com agente leve em Rust (<15MB RAM) e app Android nativo em Kotlin/Jetpack Compose para controle em tempo real.' },
    obscura: { sub: 'sentinela de segurança · Rust', desc: 'Sentinela de segurança para Linux em Rust com daemon inotify em tempo real e analisador estático de binários ELF x86_64: entropia de Shannon e extração de IoCs.' },
    spectrum: { sub: 'apoio neurodivergente · Java/Android', desc: 'Aplicativo nativo Android em Java para suporte e autorregulação neurodivergente (TEA/TDAH/ansiedade) com prancha CAA, roda das emoções e widgets.' },
    'net-tools-py': { sub: 'analisador de rede · Python', desc: 'Suite de ferramentas de rede, scanner de portas TCP/UDP e análise de pacotes com sockets puros em Python para diagnóstico e automação.' },
    contact: { sub: 'header de contato · 115200 baud', desc: 'Quer falar comigo? Cada pino do header tem seu protocolo — escolha o canal abaixo.' },
  },
  en: {
    cpu: { sub: 'SOFTWARE & SYSTEMS ENGINEER', desc: 'Software & Systems Engineer focused on mission-critical systems, Mainframe (IBM z/OS, COBOL, JCL), low-level architecture (Linux internals, Rust, C, Assembly), bare-metal telemetry, and operational resilience (SRE/Platform).' },
    ram: { sub: 'high-speed memory · 6400MT/s', desc: 'High-speed memory bus with ECC and low latency for critical OS workloads, mainframe emulation, and real-time concurrent systems.' },
    'munux-os': { sub: 'OS & Mainframe · C/Rust/COBOL/z/OS', desc: 'Educational OS and low-level system built from scratch with a custom x86 monolithic kernel and an integrated enterprise Mainframe IBM z/OS lab (COBOL, JCL, HLASM).' },
    'munux-books': { sub: 'read & translate · Kotlin', desc: 'Android app (Kotlin + Jetpack Compose) to read and translate EPUB and PDF books with automated chapter translation and ergonomic reader typography.' },
    'reactive-workspace': { sub: 'gamified terminal · Rust', desc: 'Gamified terminal for Linux built in Rust with Ratatui. Features an interactive shell with XP progression, quests, and adaptive telemetry panels.' },
    'server-controller': { sub: 'pocket NOC · Rust+Kotlin', desc: 'Pocket NOC: lightweight infrastructure monitoring and security solution featuring a low-footprint Rust server agent (<15MB RAM) and native Android Jetpack Compose controller.' },
    obscura: { sub: 'security sentinel · Rust', desc: 'Linux security sentinel in Rust with real-time inotify monitoring and static x86_64 ELF binary analysis: Shannon entropy check, IoC extraction, and threat isolation.' },
    spectrum: { sub: 'neurodivergent aide · Java/Android', desc: 'Native Android application in Java for neurodivergent support and self-regulation (ASD/ADHD/anxiety) with AAC board, emotion wheel, and glanceable widgets.' },
    'net-tools-py': { sub: 'network analyzer · Python', desc: 'Network tooling suite, TCP/UDP port scanner, and packet analyzer built with raw Python sockets for route diagnostics and automation.' },
    contact: { sub: 'contact header · 115200 baud', desc: 'Want to reach me? Each header pin has its own protocol — pick a channel below.' },
  },
  de: {
    cpu: { sub: 'SOFTWARE- & SYSTEMINGENIEURIN', desc: 'Software- & Systemingenieurin mit Fokus auf geschäftskritische Systeme, Mainframe (IBM z/OS, COBOL, JCL), systemnahe Architektur (Linux Internals, Rust, C, Assembly) und SRE/Platform.' },
    ram: { sub: 'Hochgeschwindigkeitsspeicher · 6400MT/s', desc: 'Schneller ECC-Speicherbus mit geringer Latenz für kritische OS-Workloads, Mainframe-Emulation und Echtzeit-Systeme.' },
    'munux-os': { sub: 'OS & Mainframe · C/Rust/COBOL/z/OS', desc: 'Von Grund auf entwickeltes Betriebssystem mit eigenem x86-Kernel und integriertem IBM z/OS Mainframe-Labor (COBOL, JCL, HLASM).' },
    'munux-books': { sub: 'Lesen & Übersetzen · Kotlin', desc: 'Android-App (Kotlin + Jetpack Compose) zum Lesen und automatischen Übersetzen von EPUB- und PDF-Büchern mit ergonomischer Lesedarstellung.' },
    'reactive-workspace': { sub: 'Gamifiziertes Terminal · Rust', desc: 'Gamifiziertes Linux-Terminal in Rust mit Ratatui: interaktive Shell mit XP-System, Leveln und adaptiven Telemetrie-Panels.' },
    'server-controller': { sub: 'Pocket NOC · Rust+Kotlin', desc: 'Leichtgewichtiges Server-Monitoring in Rust (<15MB RAM) kombiniert mit einer nativen Android-App (Kotlin/Jetpack Compose) für Echtzeitkontrolle.' },
    obscura: { sub: 'Sicherheits-Sentinel · Rust', desc: 'Linux-Sicherheitsdaemon in Rust mit Echtzeit-inotify-Überwachung und statischer x86_64-ELF-Binäranalyse (Shannon-Entropie, IoCs).' },
    spectrum: { sub: 'Neurodivergenz-Hilfe · Java/Android', desc: 'Native Android-App in Java zur Unterstützung bei ASS/ADHS/Angst mit AAC-Kommunikationstafel, Emotionsrad und Widgets.' },
    'net-tools-py': { sub: 'Netzwerkanalyse · Python', desc: 'Netzwerk-Suite mit TCP/UDP-Portscanner und Paketanalyse auf Basis reiner Python-Sockets.' },
    contact: { sub: 'Kontakt-Header · 115200 Baud', desc: 'Möchten Sie Kontakt aufnehmen? Wählen Sie unten den gewünschten Kanal.' },
  },
  es: {
    cpu: { sub: 'INGENIERA DE SOFTWARE Y SISTEMAS', desc: 'Ingeniera de Software y Sistemas enfocada en sistemas críticos, Mainframe (IBM z/OS, COBOL, JCL), bajo nivel (Linux Internals, Rust, C, Assembly) y confiabilidad SRE.' },
    ram: { sub: 'memoria alta velocidad · 6400MT/s', desc: 'Bus de memoria ECC de alta velocidad y baja latencia para cargas críticas de SO, emulación mainframe y sistemas concurrentes.' },
    'munux-os': { sub: 'OS & Mainframe · C/Rust/COBOL/z/OS', desc: 'Sistema operativo educativo hecho desde cero con kernel monolítico x86 propio y laboratorio integrado IBM z/OS (COBOL, JCL, HLASM).' },
    'munux-books': { sub: 'leer y traducir · Kotlin', desc: 'App Android (Kotlin + Jetpack Compose) para leer y traducir libros EPUB y PDF automáticamente con tipografía ergonómica.' },
    'reactive-workspace': { sub: 'terminal gamificada · Rust', desc: 'Terminal gamificada para Linux en Rust con Ratatui: shell interactiva con progresión XP y paneles de telemetría.' },
    'server-controller': { sub: 'pocket NOC · Rust+Kotlin', desc: 'Pocket NOC: agente ligero en Rust (<15MB RAM) y app Android nativa en Kotlin/Jetpack Compose para control de servidores en tiempo real.' },
    obscura: { sub: 'centinela de seguridad · Rust', desc: 'Centinela de seguridad Linux en Rust con monitoreo inotify en tiempo real y análisis estático de binarios ELF x86_64.' },
    spectrum: { sub: 'apoyo neurodivergente · Java/Android', desc: 'App nativa Android en Java para soporte y autorregulación neurodivergente (TEA/TDAH) con tablero CAA, rueda de emociones y widgets.' },
    'net-tools-py': { sub: 'analizador de red · Python', desc: 'Suite de red, escáner TCP/UDP y analizador de paquetes con sockets puros en Python.' },
    contact: { sub: 'header de contacto · 115200 baud', desc: '¿Quieres contactarme? Elige el canal que prefieras abajo.' },
  },
  fr: {
    cpu: { sub: 'INGÉNIEURE LOGICIEL & SYSTÈMES', desc: 'Ingénieure Logiciel & Systèmes spécialisée en systèmes critiques, Mainframe (IBM z/OS, COBOL, JCL), bas niveau (Linux, Rust, C, Assembly) et fiabilité SRE.' },
    ram: { sub: 'mémoire haute vitesse · 6400MT/s', desc: 'Bus mémoire ECC haute vitesse et faible latence pour charges système critiques, émulation mainframe et systèmes temps réel.' },
    'munux-os': { sub: 'OS & Mainframe · C/Rust/COBOL/z/OS', desc: 'Système d’exploitation éducatif conçu de zéro avec noyau monolithique x86 et laboratoire intégré IBM z/OS (COBOL, JCL, HLASM).' },
    'munux-books': { sub: 'lecture & traduction · Kotlin', desc: 'Application Android (Kotlin + Jetpack Compose) pour lire et traduire automatiquement des livres EPUB et PDF.' },
    'reactive-workspace': { sub: 'terminal gamifié · Rust', desc: 'Terminal gamifié pour Linux en Rust avec Ratatui : shell interactif, progression XP et panneaux de télémétrie.' },
    'server-controller': { sub: 'pocket NOC · Rust+Kotlin', desc: 'Pocket NOC : agent serveur léger en Rust (<15 Mo RAM) et application Android native Kotlin/Jetpack Compose.' },
    obscura: { sub: 'sentinelle sécurité · Rust', desc: 'Sentinelle de sécurité Linux en Rust avec surveillance inotify en temps réel et analyse statique de binaires ELF x86_64.' },
    spectrum: { sub: 'aide neurodivergente · Java/Android', desc: 'Application Android native en Java pour le soutien neurodivergent (TSA/TDAH) avec tableau CAA et widgets.' },
    'net-tools-py': { sub: 'analyseur réseau · Python', desc: 'Suite réseau, scanner TCP/UDP et analyseur de paquets en Python pur.' },
    contact: { sub: 'connecteur de contact · 115200 baud', desc: 'Vous souhaitez me contacter ? Choisissez un canal ci-dessous.' },
  },
  ja: {
    cpu: { sub: 'ソフトウェア＆システムエンジニア', desc: 'ミッションクリティカルシステム、メインフレーム（IBM z/OS、COBOL、JCL）、低レイヤー開発（Linux、Rust、C、Assembly）、SREを専門とするエンジニア。' },
    ram: { sub: '高速ECCメモリ · 6400MT/s', desc: 'OSカーネル処理、メインフレームエミュレーション、リアルタイム並列処理向けの低遅延・高速ECCメモリバス。' },
    'munux-os': { sub: 'OS & メインフレーム · C/Rust/COBOL/z/OS', desc: '独自x86モノリシックカーネルとIBM z/OS（COBOL、JCL、HLASM）学習ラボを統合したゼロから構築のOS研究プロジェクト。' },
    'munux-books': { sub: '読書＆翻訳 · Kotlin', desc: 'EPUB・PDF書籍を章ごとに自動翻訳しながら快適に読めるAndroidアプリ（Kotlin + Jetpack Compose）。' },
    'reactive-workspace': { sub: 'ゲーミフィケーション端末 · Rust', desc: 'RustとRatatuiで作られたLinux向けゲーミフィケーションターミナル。XP成長システムとテレメトリ表示を搭載。' },
    'server-controller': { sub: 'ポケットNOC · Rust+Kotlin', desc: '超軽量Rustサーバーエージェント（<15MB RAM）とKotlin/Jetpack Compose製Android管理アプリによるリアルタイム監視ツール。' },
    obscura: { sub: 'セキュリティ監視 · Rust', desc: 'inotifyによるリアルタイム監視とx86_64 ELFバイナリ静的解析（エントロピー計算・IoC抽出）を備えたRust製Linux防御ツール。' },
    spectrum: { sub: 'ニューロダイバーシティ支援 · Java/Android', desc: 'ASD/ADHD等の自己調整を支援するJava製ネイティブAndroidアプリ（AACコミュニケーションボード、感情ホイール、ウィジェット搭載）。' },
    'net-tools-py': { sub: 'ネットワーク解析 · Python', desc: '生Pythonソケットで構築したTCP/UDPポートスキャナおよびパケット・経路診断スイート。' },
    contact: { sub: '連絡先ヘッダー · 115200 baud', desc: 'ご連絡は以下のチャネルからお気軽にどうぞ。' },
  },
};

document.addEventListener('DOMContentLoaded', () => {
  const initialLang = detectDefaultLang();
  const trigger = document.getElementById('lang-trigger');
  const menu = document.getElementById('lang-menu');

  if (trigger && menu) {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = menu.hidden;
      menu.hidden = !willOpen;
      trigger.setAttribute('aria-expanded', String(willOpen));
    });

    menu.querySelectorAll('.lang-option').forEach((opt) => {
      opt.addEventListener('click', () => {
        applyMunuxLang(opt.dataset.lang);
        menu.hidden = true;
        trigger.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (!menu.hidden && !e.target.closest('#lang-dropdown')) {
        menu.hidden = true;
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  applyMunuxLang(initialLang);
});
