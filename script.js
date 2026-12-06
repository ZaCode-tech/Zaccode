document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. PRELOADER + INÍCIO DO TEXT MASK & STAGGERED TEXT
     ======================================================================== */
  const preloader = document.getElementById('preloader');
  const preloaderCounter = document.getElementById('preloader-counter');
  const preloaderBarFill = document.getElementById('preloader-bar-fill');

  // Prepara Staggered Text dividindo o parágrafo em palavras
  const heroLead = document.getElementById('hero-lead');
  if (heroLead) {
    const words = heroLead.textContent.trim().split(/\s+/);
    heroLead.innerHTML = words
      .map((word, idx) => `<span class="stagger-word" style="--word-index:${idx}">${word}</span>`)
      .join(' ');
  }

  let progress = 0;
  const loaderInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 18) + 14;
    if (progress >= 100) {
      progress = 100;
      clearInterval(loaderInterval);
      preloaderCounter.textContent = '100%';
      preloaderBarFill.style.width = '100%';

      setTimeout(() => {
        preloader.classList.add('loaded');
        document.body.classList.add('hero-ready');
      }, 200);
    } else {
      preloaderCounter.textContent = `${progress}%`;
      preloaderBarFill.style.width = `${progress}%`;
    }
  }, 50);

  /* ========================================================================
     2. BARRA DE PROGRESSO DE LEITURA + HEADER STICKY + 21. PARALLAX
     ======================================================================== */
  const readingProgress = document.getElementById('reading-progress');
  const siteHeader = document.getElementById('site-header');
  const parallaxElements = document.querySelectorAll('[data-parallax]');

  function handleScrollEffects() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (readingProgress) {
      readingProgress.style.width = `${Math.min(100, Math.max(0, scrollPercent))}%`;
    }

    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', scrollTop > 28);
    }

    // Parallax
    parallaxElements.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax || '0.15');
      const rect = el.parentElement.getBoundingClientRect();
      const offset = rect.top * speed;
      el.style.transform = `translate3d(0, ${offset}px, 0)`;
    });
  }

  window.addEventListener('scroll', handleScrollEffects, { passive: true });
  handleScrollEffects();

  /* ========================================================================
     INTERAÇÃO DA VITRINE SPARK (CARDS EXPANSÍVEIS NUMERADOS 01 A 06)
     ======================================================================== */
  const sparkPanels = document.querySelectorAll('.spark-panel');
  sparkPanels.forEach((panel) => {
    const activatePanel = () => {
      sparkPanels.forEach((p) => p.classList.remove('active'));
      panel.classList.add('active');
    };

    panel.addEventListener('click', activatePanel);
    panel.addEventListener('mouseenter', () => {
      if (window.innerWidth > 768) {
        activatePanel();
      }
    });
  });

  /* ========================================================================
     SPOTLIGHT BORDER INTERATIVO (LUZ SEGUINDO O MOUSE NOS CARDS)
     ======================================================================== */
  document.addEventListener('mousemove', (e) => {
    document.querySelectorAll('.spotlight-card').forEach((card) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  /* ========================================================================
     4. PARTÍCULAS INTERATIVAS NO HERO (CANVAS AZUL & AMARELO)
     ======================================================================== */
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const mouse = { x: null, y: null, radius: 120 };

    function resizeCanvas() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    window.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2.2 + 1;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.isYellow = Math.random() > 0.78;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < mouse.radius && dist > 0) {
            const force = (mouse.radius - dist) / mouse.radius;
            this.x += (dx / dist) * force * 2.4;
            this.y += (dy / dist) * force * 2.4;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.isYellow
          ? 'rgba(255, 217, 0, 0.72)'
          : 'rgba(19, 82, 255, 0.75)';
        ctx.fill();
      }
    }

    const count = Math.min(54, Math.floor((canvas.width * canvas.height) / 16000));
    particles = Array.from({ length: count }, () => new Particle());

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dist = Math.hypot(
            particles[i].x - particles[j].x,
            particles[i].y - particles[j].y
          );
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(19, 82, 255, ${0.22 * (1 - dist / 120)})`;
            ctx.lineWidth = 1;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animateParticles);
    }

    animateParticles();
  }

  /* ========================================================================
     8. TYPEWRITER
     ======================================================================== */
  const typewriterEl = document.getElementById('typewriter-text');
  if (typewriterEl) {
    const roles = [
      'SUPORTE TÉCNICO & CPD',
      'INFRAESTRUTURA & REDES LAN',
      'AUTOMAÇÃO PYTHON & EXCEL',
      'DESENVOLVEDOR WEB & MOBILE'
    ];
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let isDeleting = true;

    function typeLoop() {
      const current = roles[roleIdx];
      if (isDeleting) {
        charIdx--;
        typewriterEl.textContent = current.substring(0, charIdx);
      } else {
        charIdx++;
        typewriterEl.textContent = current.substring(0, charIdx);
      }

      let delay = isDeleting ? 35 : 65;

      if (!isDeleting && charIdx === current.length) {
        delay = 1800;
        isDeleting = true;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        delay = 300;
      }

      setTimeout(typeLoop, delay);
    }

    setTimeout(typeLoop, 2200);
  }

  /* ========================================================================
     9. MAGNETIC BUTTON & 10. RIPPLE
     ======================================================================== */
  document.querySelectorAll('.magnetic-btn').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.22}px, ${y * 0.28}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });

  document.addEventListener('click', (e) => {
    const rippleTarget = e.target.closest('.ripple-btn');
    if (!rippleTarget) return;

    const rect = rippleTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const wave = document.createElement('span');
    wave.className = 'ripple-wave';
    wave.style.width = `${size}px`;
    wave.style.height = `${size}px`;
    wave.style.left = `${e.clientX - rect.left - size / 2}px`;
    wave.style.top = `${e.clientY - rect.top - size / 2}px`;

    rippleTarget.appendChild(wave);
    wave.addEventListener('animationend', () => wave.remove());
  });

  /* ========================================================================
     14. FADE-IN, 15. SLIDE-UP / SLIDE-IN & 20. ZOOM-IN / SCALE
     ======================================================================== */
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document
    .querySelectorAll('.reveal-fade, .reveal-slide-up, .reveal-slide-left, .reveal-slide-right, .reveal-zoom')
    .forEach((el) => revealObserver.observe(el));

  /* ========================================================================
     17. SCROLL HORIZONTAL (DESKTOP)
     ======================================================================== */
  const horizontalSection = document.querySelector('.horizontal-scroll-section');
  const horizontalTrack = document.getElementById('horizontal-track');

  function updateHorizontalScroll() {
    if (!horizontalSection || !horizontalTrack) return;
    if (window.innerWidth <= 1024) {
      horizontalTrack.style.transform = 'none';
      return;
    }

    const rect = horizontalSection.getBoundingClientRect();
    const scrollableDistance = horizontalSection.offsetHeight - window.innerHeight;
    if (scrollableDistance <= 0) return;

    const scrolled = Math.min(Math.max(-rect.top, 0), scrollableDistance);
    const progressRatio = scrolled / scrollableDistance;
    const maxTranslate = horizontalTrack.scrollWidth - window.innerWidth + 80;

    if (maxTranslate > 0) {
      horizontalTrack.style.transform = `translate3d(${-progressRatio * maxTranslate}px, 0, 0)`;
    }
  }

  window.addEventListener('scroll', updateHorizontalScroll, { passive: true });
  window.addEventListener('resize', updateHorizontalScroll);

  /* ========================================================================
     18. TILT 3D NOS CARDS DE FOTO E PROJETOS
     ======================================================================== */
  document.querySelectorAll('.tilt-card').forEach((card) => {
    const glare = card.querySelector('.tilt-glare');

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;

      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;

      if (glare) {
        glare.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255, 217, 0, 0.16), rgba(19, 82, 255, 0.12) 45%, transparent 70%)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
    });
  });

  /* ========================================================================
     22. SKELETON SCREEN + FILTRO DE COMPETÊNCIAS
     ======================================================================== */
  const skillsData = [
    {
      category: 'infra',
      tag: 'Suporte & Hardware',
      origin: 'Prática + CPD',
      title: 'Diagnóstico e Manutenção de PCs',
      desc: 'Montagem completa, testes de placa-mãe, memória DDR4, fontes, refrigeração, formatação e estabilidade de estações de trabalho.'
    },
    {
      category: 'infra',
      tag: 'Redes & Sistemas',
      origin: 'Tids & Vianense',
      title: 'Redes Locais (LAN) & Suporte Corporativo',
      desc: 'Configuração de conectividade, compartilhamento de periféricos, impressoras térmicas/fiscais e resolução de incidentes em ERPs.'
    },
    {
      category: 'infra',
      tag: 'Segurança',
      origin: 'Certificado Santander',
      title: 'Cibersegurança & Boas Práticas',
      desc: 'Proteção de estações, controle de acessos, prevenção contra phishing e integridade de dados operacionais.'
    },
    {
      category: 'dados',
      tag: 'Automação',
      origin: 'Certificado Udemy',
      title: 'Programação em Python Avançado',
      desc: 'Scripts de automação, web scraping com Selenium, manipulação de arquivos e eliminação de tarefas manuais repetitivas.'
    },
    {
      category: 'dados',
      tag: 'Análise & Gestão',
      origin: 'Certificado Udemy',
      title: 'Excel Avançado & Pacote Office',
      desc: 'Planilhas gerenciais, cruzamento de inventários, controle de quebras de estoque e relatórios diários de indicadores.'
    },
    {
      category: 'dados',
      tag: 'Operação Fiscal',
      origin: 'Experiência Real',
      title: 'DANFe, Notas Fiscais & Auditoria',
      desc: 'Emissão e lançamento de notas, organização de arquivos fiscais, conferência documental e fechamento de frente de caixa.'
    },
    {
      category: 'dev',
      tag: 'Front-End & Web',
      origin: 'Certificado Udemy',
      title: 'JavaScript, HTML5 & CSS3',
      desc: 'Interfaces responsivas, consumo de APIs, animações modernas, Three.js e hospedagem estática no GitHub Pages.'
    },
    {
      category: 'dev',
      tag: 'Mobile',
      origin: 'Apps Publicados',
      title: 'Kotlin & Dart / Flutter',
      desc: 'Desenvolvimento de aplicativos Android reais (ZacPoint, ZacLens, ZacVôlei) com Firebase, CameraX e ML Kit.'
    },
    {
      category: 'dev',
      tag: 'Back-End & Banco',
      origin: 'Graduação UVA',
      title: 'SQL, PHP & C++',
      desc: 'Modelagem relacional, consultas estruturadas para relatórios e lógica de programação aplicada a sistemas.'
    }
  ];

  const skillsGrid = document.getElementById('skills-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const triggerSkeletonBtn = document.getElementById('trigger-skeleton-btn');
  let activeFilter = 'all';

  function renderSkeletons(count = 6) {
    if (!skillsGrid) return;
    skillsGrid.innerHTML = Array.from({ length: count })
      .map(
        () => `
        <div class="skeleton-card" aria-hidden="true">
          <div class="sk-line sk-sm"></div>
          <div class="sk-line sk-lg"></div>
          <div class="sk-line sk-full"></div>
          <div class="sk-line sk-mid"></div>
        </div>
      `
      )
      .join('');
  }

  function renderSkills(filter = 'all', withSkeleton = true) {
    if (!skillsGrid) return;
    const filtered =
      filter === 'all'
        ? skillsData
        : skillsData.filter((item) => item.category === filter);

    const drawCards = () => {
      skillsGrid.innerHTML = filtered
        .map(
          (item) => `
          <article class="skill-card lift-card spotlight-card">
            <div class="skill-card-head">
              <span class="skill-cat">${item.tag}</span>
              <span class="skill-origin">${item.origin}</span>
            </div>
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
          </article>
        `
        )
        .join('');
    };

    if (withSkeleton) {
      renderSkeletons(filtered.length);
      setTimeout(drawCards, 260);
    } else {
      drawCards();
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderSkills(activeFilter, true);
    });
  });

  if (triggerSkeletonBtn) {
    triggerSkeletonBtn.addEventListener('click', () => {
      renderSkills(activeFilter, true);
    });
  }

  renderSkills('all', false);

  /* ========================================================================
     23. ACCORDION SUAVE (FAQ PARA O RH)
     ======================================================================== */
  document.querySelectorAll('.accordion-header').forEach((header) => {
    header.addEventListener('click', () => {
      const currentItem = header.parentElement;
      const isOpen = currentItem.classList.contains('open');

      document.querySelectorAll('.accordion-item').forEach((item) => {
        item.classList.remove('open');
        item.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        currentItem.classList.add('open');
        header.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ========================================================================
     MENU MOBILE & COPIAR E-MAIL COM TOAST
     ======================================================================== */
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const expanded = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(expanded));
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const toast = document.getElementById('toast');
  document.querySelectorAll('.copy-email-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.dataset.email || 'isacgoncalves2022@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        if (toast) {
          toast.classList.add('show');
          setTimeout(() => toast.classList.remove('show'), 2800);
        }
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  });
});
