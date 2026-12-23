'use strict';

/* ══════════════════════════════════════════════════════════════════════
   MUNUX SYSTEM — Desktop FX, Motion, Scroll-Spy, Shortcuts & i18n (fx.js)
   ══════════════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ─── 1. 5-Language Dictionary for data-t Elements ───────────────────── */
  const FX_I18N = {
    pt: {
      cta_board: 'Explorar placa-mãe',
      cta_cv: 'Baixar CV',
      cta_contact: 'Falar comigo',
      stat_kernel: 'commits no Linux Kernel',
      stat_prs: 'PRs no Open Mainframe',
      stat_ctf: 'CTF HackerSec',
      stat_nasa: 'NASA Space Apps (global)',
      stat_paper: 'paper no Zenodo',
      contact_tag: '// 05. HANDSHAKE',
      contact_title: 'Vamos construir algo?',
      contact_sub: 'Aberta a oportunidades remotas, híbridas ou de realocação.',
      contact_email: 'E-mail',
      help_title: 'ATALHOS DE TECLADO',
      help_close: 'FECHAR [ESC]',
      help_sections: 'Ir para as seções',
      help_board: 'Alternar placa-mãe',
      help_cli: 'Focar no terminal',
      help_help: 'Mostrar / ocultar esta ajuda',
      help_esc: 'Fechar janelas'
    },
    en: {
      cta_board: 'Explore mainboard',
      cta_cv: 'Download CV (EN)',
      cta_contact: 'Get in touch',
      stat_kernel: 'Linux Kernel commits',
      stat_prs: 'Open Mainframe PRs',
      stat_ctf: 'HackerSec CTF',
      stat_nasa: 'NASA Space Apps (global)',
      stat_paper: 'Zenodo paper',
      contact_tag: '// 05. HANDSHAKE',
      contact_title: "Let's build something?",
      contact_sub: 'Open to remote, hybrid, or relocation opportunities.',
      contact_email: 'Email',
      help_title: 'KEYBOARD SHORTCUTS',
      help_close: 'CLOSE [ESC]',
      help_sections: 'Jump to sections',
      help_board: 'Toggle mainboard',
      help_cli: 'Focus terminal CLI',
      help_help: 'Show / hide this help',
      help_esc: 'Close dialogs'
    },
    de: {
      cta_board: 'Mainboard erkunden',
      cta_cv: 'Lebenslauf laden (EN)',
      cta_contact: 'Kontakt aufnehmen',
      stat_kernel: 'Linux-Kernel-Commits',
      stat_prs: 'Open-Mainframe-PRs',
      stat_ctf: 'HackerSec CTF',
      stat_nasa: 'NASA Space Apps (global)',
      stat_paper: 'Zenodo-Paper',
      contact_tag: '// 05. HANDSHAKE',
      contact_title: 'Lass uns etwas bauen?',
      contact_sub: 'Offen für Remote-, Hybrid- oder Umzugsangebote.',
      contact_email: 'E-Mail',
      help_title: 'TASTENKÜRZEL',
      help_close: 'SCHLIESSEN [ESC]',
      help_sections: 'Zu den Bereichen springen',
      help_board: 'Mainboard umschalten',
      help_cli: 'Terminal fokussieren',
      help_help: 'Hilfe ein-/ausblenden',
      help_esc: 'Fenster schließen'
    },
    es: {
      cta_board: 'Explorar placa base',
      cta_cv: 'Descargar CV (EN)',
      cta_contact: 'Hablemos',
      stat_kernel: 'commits en Linux Kernel',
      stat_prs: 'PRs en Open Mainframe',
      stat_ctf: 'CTF HackerSec',
      stat_nasa: 'NASA Space Apps (global)',
      stat_paper: 'paper en Zenodo',
      contact_tag: '// 05. HANDSHAKE',
      contact_title: '¿Construimos algo?',
      contact_sub: 'Abierta a oportunidades remotas, híbridas o de reubicación.',
      contact_email: 'Correo',
      help_title: 'ATAJOS DE TECLADO',
      help_close: 'CERRAR [ESC]',
      help_sections: 'Ir a las secciones',
      help_board: 'Alternar placa base',
      help_cli: 'Enfocar terminal',
      help_help: 'Mostrar / ocultar ayuda',
      help_esc: 'Cerrar ventanas'
    },
    ja: {
      cta_board: 'マザーボードを見る',
      cta_cv: '履歴書をダウンロード (EN)',
      cta_contact: 'お問い合わせ',
      stat_kernel: 'Linux Kernel コミット',
      stat_prs: 'Open Mainframe PR',
      stat_ctf: 'HackerSec CTF',
      stat_nasa: 'NASA Space Apps (世界)',
      stat_paper: 'Zenodo 論文',
      contact_tag: '// 05. HANDSHAKE',
      contact_title: '一緒に何か作りませんか？',
      contact_sub: 'リモート、ハイブリッド、移住の機会に対応可能です。',
      contact_email: 'メール',
      help_title: 'キーボードショートカット',
      help_close: '閉じる [ESC]',
      help_sections: '各セクションへ移動',
      help_board: 'マザーボード切替',
      help_cli: 'ターミナルにフォーカス',
      help_help: 'ヘルプを表示 / 非表示',
      help_esc: 'ウィンドウを閉じる'
    }
  };

  function resolveLang() {
    const raw = (document.documentElement.lang || 'pt').toLowerCase();
    if (raw.startsWith('pt')) return 'pt';
    if (raw.startsWith('de')) return 'de';
    if (raw.startsWith('es')) return 'es';
    if (raw.startsWith('ja')) return 'ja';
    return 'en';
  }

  function applyFxLang() {
    const lang = resolveLang();
    const dict = FX_I18N[lang] || FX_I18N.en;
    document.querySelectorAll('[data-t]').forEach((el) => {
      const key = el.getAttribute('data-t');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    const cvBtn = document.getElementById('cta-cv');
    if (cvBtn) {
      cvBtn.setAttribute('href', lang === 'pt'
        ? './assets/curriculo-munique-feitoza.pdf'
        : './assets/curriculo-munique-feitoza-en.pdf');
    }
  }

  applyFxLang();
  new MutationObserver(applyFxLang).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['lang']
  });

  /* ─── 2. Hero CTA & Board Switch ─────────────────────────────────────── */
  const ctaBoard = document.getElementById('cta-board');
  if (ctaBoard) {
    ctaBoard.addEventListener('click', () => document.getElementById('nav-btn-board')?.click());
  }

  /* ─── 3. Marquee Populate ────────────────────────────────────────────── */
  const marquee = document.getElementById('marquee');
  if (marquee) {
    const rowLeft = [
      'IBM z/OS', 'Enterprise COBOL', 'HLASM', 'JCL', 'DB2 / VSAM',
      'IBM LinuxONE', 'Zowe CLI', 'Ansible for z/OS', 'Open Mainframe Feilong'
    ];
    const rowRight = [
      'Linux Kernel', 'drm/nouveau', 'Rust no_std', 'C99 / C23',
      'x86_64 Assembly', 'ELF Reverse Engineering', 'HCP v2 Pentest',
      'Bare-Metal SRE', 'Docker', 'PostgreSQL'
    ];
    const renderRow = (el, items) => {
      if (!el) return;
      const html = items.map((t) => `<span class="mq-item">${t}</span>`).join('');
      el.innerHTML = html + html;
    };
    renderRow(marquee.querySelector('[data-dir="left"]'), rowLeft);
    renderRow(marquee.querySelector('[data-dir="right"]'), rowRight);
  }

  /* ─── 4. Hero Terminal Typewriter ────────────────────────────────────── */
  const typedEl = document.getElementById('hero-typed');
  if (typedEl) {
    const cmds = [
      'cat /dev/mainframe',
      'cargo build --release',
      'make menuconfig',
      'submit JCL -> z/OS',
      'gdb ./exploit',
      'git push upstream'
    ];
    if (prefersReduced) {
      typedEl.textContent = cmds[0];
    } else {
      let ci = 0, ch = cmds[0].length, deleting = true;
      function stepType() {
        const cur = cmds[ci];
        if (deleting) {
          ch--;
          typedEl.textContent = cur.slice(0, ch);
          if (ch <= 0) {
            deleting = false;
            ci = (ci + 1) % cmds.length;
            setTimeout(stepType, 280);
            return;
          }
          setTimeout(stepType, 26);
        } else {
          ch++;
          typedEl.textContent = cur.slice(0, ch);
          if (ch >= cur.length) {
            deleting = true;
            setTimeout(stepType, 1750);
            return;
          }
          setTimeout(stepType, 52);
        }
      }
      setTimeout(stepType, 1600);
    }
  }

  /* ─── 5. PCB Data Pulses Background Canvas ───────────────────────────── */
  const bgCanvas = document.getElementById('fx-bg');
  if (bgCanvas && !prefersReduced) {
    const ctx = bgCanvas.getContext('2d');
    const GRID = 48;
    const COLORS = ['#d4a857', '#ffb000', '#00ff66', '#4ad5ff'];
    let w = 0, h = 0, dpr = 1, raf = null;
    const pulses = [];

    function resizeBg() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      bgCanvas.width = Math.floor(w * dpr);
      bgCanvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawnPulse(x, y, burst = false) {
      const gx = x !== undefined ? Math.round(x / GRID) * GRID : Math.floor(Math.random() * (w / GRID + 1)) * GRID;
      const gy = y !== undefined ? Math.round(y / GRID) * GRID : Math.floor(Math.random() * (h / GRID + 1)) * GRID;
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      const d = dirs[Math.floor(Math.random() * dirs.length)];
      pulses.push({
        x: gx, y: gy,
        dx: d[0], dy: d[1],
        speed: burst ? 3.4 : (1.6 + Math.random() * 1.4),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        trail: [],
        life: 0,
        maxLife: burst ? 95 : (140 + Math.random() * 120)
      });
    }

    resizeBg();
    for (let i = 0; i < 22; i++) spawnPulse();

    function tickBg() {
      if (document.body.classList.contains('board-mode') || document.hidden) {
        raf = null;
        return;
      }

      ctx.clearRect(0, 0, w, h);

      // Subtle orthogonal grid dots
      ctx.fillStyle = 'rgba(212, 168, 87, 0.08)';
      for (let gx = GRID; gx < w; gx += GRID) {
        for (let gy = GRID; gy < h; gy += GRID) {
          ctx.fillRect(gx - 0.5, gy - 0.5, 1.5, 1.5);
        }
      }

      while (pulses.length < 22) spawnPulse();

      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 14) p.trail.shift();

        p.x += p.dx * p.speed;
        p.y += p.dy * p.speed;
        p.life++;

        // Orthogonal 90-degree turn at grid intersections
        if (Math.abs(p.x % GRID) < p.speed && Math.abs(p.y % GRID) < p.speed && Math.random() < 0.07) {
          p.x = Math.round(p.x / GRID) * GRID;
          p.y = Math.round(p.y / GRID) * GRID;
          if (p.dx !== 0) { p.dx = 0; p.dy = Math.random() < 0.5 ? 1 : -1; }
          else { p.dy = 0; p.dx = Math.random() < 0.5 ? 1 : -1; }
        }

        // Draw trail
        for (let t = 0; t < p.trail.length - 1; t++) {
          const alpha = ((t + 1) / p.trail.length) * 0.45 * (1 - p.life / p.maxLife);
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = Math.max(0, alpha);
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(p.trail[t].x, p.trail[t].y);
          ctx.lineTo(p.trail[t + 1].x, p.trail[t + 1].y);
          ctx.stroke();
        }

        // Draw head
        ctx.globalAlpha = Math.max(0, 0.85 * (1 - p.life / p.maxLife));
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        if (p.life >= p.maxLife || p.x < -50 || p.x > w + 50 || p.y < -50 || p.y > h + 50) {
          pulses.splice(i, 1);
        }
      }

      raf = requestAnimationFrame(tickBg);
    }

    raf = requestAnimationFrame(tickBg);

    window.addEventListener('resize', resizeBg, { passive: true });
    window.addEventListener('click', (e) => {
      if (document.body.classList.contains('board-mode')) return;
      for (let i = 0; i < 4; i++) spawnPulse(e.clientX, e.clientY, true);
    }, { passive: true });

    const resumeBg = () => {
      if (!raf && !document.hidden && !document.body.classList.contains('board-mode')) {
        raf = requestAnimationFrame(tickBg);
      }
    };
    document.addEventListener('visibilitychange', resumeBg);
    new MutationObserver(resumeBg).observe(document.body, {
      attributes: true,
      attributeFilter: ['class']
    });
  }

  /* ─── 6. Cursor Glow & Hero Die 3D Tilt ──────────────────────────────── */
  const cursorGlow = document.getElementById('cursor-glow');
  const chipScene = document.getElementById('chip-scene');
  const heroVisual = document.getElementById('hero-visual');

  if (!prefersReduced) {
    window.addEventListener('mousemove', (e) => {
      if (cursorGlow && !document.body.classList.contains('board-mode')) {
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
        cursorGlow.classList.add('on');
      }
    }, { passive: true });

    if (heroVisual && chipScene) {
      heroVisual.addEventListener('mousemove', (e) => {
        const r = heroVisual.getBoundingClientRect();
        const dx = (e.clientX - r.left) / r.width - 0.5;
        const dy = (e.clientY - r.top) / r.height - 0.5;
        chipScene.style.setProperty('--rx', `${(-dy * 14).toFixed(2)}deg`);
        chipScene.style.setProperty('--ry', `${(dx * 14).toFixed(2)}deg`);
      }, { passive: true });
      heroVisual.addEventListener('mouseleave', () => {
        chipScene.style.setProperty('--rx', '0deg');
        chipScene.style.setProperty('--ry', '0deg');
      }, { passive: true });
    }
  }

  /* ─── 7. Card Spotlight & Cert 3D Tilt ───────────────────────────────── */
  function bindCardFx() {
    const cards = document.querySelectorAll('.arsenal-pillar, .cert-card, .contribution-card, .dispatch-card, .contact-btn, .stat');
    cards.forEach((card) => {
      if (card.dataset.fxBound) return;
      card.dataset.fxBound = '1';
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
        if (card.classList.contains('cert-card') && !prefersReduced) {
          const dx = (e.clientX - r.left) / r.width - 0.5;
          const dy = (e.clientY - r.top) / r.height - 0.5;
          card.style.setProperty('--rx', `${(-dy * 6).toFixed(2)}deg`);
          card.style.setProperty('--ry', `${(dx * 6).toFixed(2)}deg`);
        }
      }, { passive: true });
      if (card.classList.contains('cert-card')) {
        card.addEventListener('mouseleave', () => {
          card.style.setProperty('--rx', '0deg');
          card.style.setProperty('--ry', '0deg');
        }, { passive: true });
      }
    });
  }
  bindCardFx();

  /* ─── 8. Scroll Reveal, Stat Counters & Scroll Progress / Spy ─────────── */
  const scrollProg = document.getElementById('scroll-progress');
  const navMap = [
    ['sec-bio', 'nav-btn-dossier'],
    ['sec-certs', 'nav-btn-certs'],
    ['sec-contributions', 'nav-btn-contributions'],
    ['sec-dispatches', 'nav-btn-blog']
  ];

  function updateScrollFx() {
    if (document.body.classList.contains('board-mode')) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProg && max > 0) {
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      scrollProg.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    let activeNavId = 'nav-btn-dossier';
    const marker = window.innerHeight * 0.35;
    for (const [secId, navId] of navMap) {
      const sec = document.getElementById(secId);
      if (sec && sec.getBoundingClientRect().top <= marker) {
        activeNavId = navId;
      }
    }
    document.querySelectorAll('.hud-nav .hud-pill').forEach((b) => {
      if (b.id !== 'nav-btn-board') b.classList.toggle('active', b.id === activeNavId);
    });
  }
  window.addEventListener('scroll', updateScrollFx, { passive: true });
  updateScrollFx();

  // Staggered Scroll Reveal + Stat Counters
  const revealTargets = document.querySelectorAll(
    '.arsenal-pillar, .cert-card, .contribution-card, .dispatch-card, .stats-strip .stat, .contact-card'
  );
  revealTargets.forEach((el, idx) => {
    el.setAttribute('data-reveal', '');
    el.style.transitionDelay = `${(idx % 4) * 50}ms`;
  });

  if ('IntersectionObserver' in window && !prefersReduced) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        const counter = entry.target.querySelector('[data-count]');
        if (counter && !counter.dataset.animated) {
          counter.dataset.animated = '1';
          const target = parseInt(counter.dataset.count, 10) || 0;
          const start = performance.now();
          const dur = 650;
          function tickCount(now) {
            const p = Math.min(1, (now - start) / dur);
            counter.textContent = String(Math.round(p * target));
            if (p < 1) requestAnimationFrame(tickCount);
          }
          requestAnimationFrame(tickCount);
        }
        io.unobserve(entry.target);
      });
    }, { threshold: 0.1 });
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('in'));
  }

  /* ─── 9. Keyboard Shortcuts & Help Overlay ───────────────────────────── */
  const helpBtn = document.getElementById('help-btn');
  const helpOverlay = document.getElementById('help-overlay');
  const helpClose = helpOverlay?.querySelector('.help-close');

  function toggleHelp(force) {
    if (!helpOverlay) return;
    const show = force !== undefined ? force : helpOverlay.hidden;
    helpOverlay.hidden = !show;
  }

  if (helpBtn) helpBtn.addEventListener('click', () => toggleHelp(true));
  if (helpClose) helpClose.addEventListener('click', () => toggleHelp(false));
  if (helpOverlay) {
    helpOverlay.addEventListener('click', (e) => {
      if (e.target === helpOverlay) toggleHelp(false);
    });
  }

  window.addEventListener('keydown', (e) => {
    const activeTag = document.activeElement?.tagName;
    const typing = activeTag === 'INPUT' || activeTag === 'TEXTAREA';
    const anyDialogOpen = Boolean(document.querySelector('dialog[open]'));

    if (e.key === 'Escape') {
      if (helpOverlay && !helpOverlay.hidden) toggleHelp(false);
      return;
    }

    if (typing || anyDialogOpen) return;

    if (e.key === '?') {
      e.preventDefault();
      toggleHelp();
    } else if (e.key === '/') {
      e.preventDefault();
      if (document.body.classList.contains('board-mode')) {
        document.getElementById('board-return-btn')?.click();
      }
      document.getElementById('cli-input')?.focus();
    } else if (e.key === 'b' || e.key === 'B') {
      if (document.body.classList.contains('board-mode')) {
        document.getElementById('board-return-btn')?.click();
      } else {
        document.getElementById('nav-btn-board')?.click();
      }
    } else if (['1', '2', '3', '4'].includes(e.key)) {
      const btnIds = ['nav-btn-dossier', 'nav-btn-certs', 'nav-btn-contributions', 'nav-btn-blog'];
      document.getElementById(btnIds[parseInt(e.key, 10) - 1])?.click();
    }
  });
});
