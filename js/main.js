/* ==========================================================================
   ZACODE TECH // ISAC SILVA PORTFOLIO — INTERACTIVE MOTION & ENGINE (23 EFFECTS)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. PRELOADER BOOT SEQUENCE
     ------------------------------------------------------------------------ */
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloader-bar');
  const preloaderPct = document.getElementById('preloader-pct');
  const preloaderLog = document.getElementById('preloader-log');

  const bootSteps = [
    '[BIOS] Verificando CPU AMD Ryzen & Memória DDR4...',
    '[KERNEL] Carregando motores Kotlin, Python, Dart, C++, PHP & SQL...',
    '[WEBGL] Inicializando Aurora Mesh, Partículas & Tilt 3D...',
    '[ZACODE] Portfólio de Isac Silva pronto.'
  ];

  let progress = 0;
  const bootInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 18) + 12;
    if (progress > 100) progress = 100;
    if (preloaderBar) preloaderBar.style.width = `${progress}%`;
    if (preloaderPct) preloaderPct.textContent = `${progress}%`;
    const stepIdx = Math.min(Math.floor((progress / 100) * bootSteps.length), bootSteps.length - 1);
    if (preloaderLog) preloaderLog.textContent = bootSteps[stepIdx];

    if (progress >= 100) {
      clearInterval(bootInterval);
      setTimeout(() => {
        if (preloader) preloader.classList.add('hidden');
        document.body.classList.remove('loading');
        triggerHeroAnimations();
      }, 320);
    }
  }, 110);

  /* ------------------------------------------------------------------------
     2. READING PROGRESS BAR (BARRA DE PROGRESSO DE LEITURA) & 16. PARALLAX
     ------------------------------------------------------------------------ */
  const readingBar = document.getElementById('reading-progress');
  const parallaxItems = document.querySelectorAll('[data-parallax]');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
    if (readingBar) {
      readingBar.style.transform = `scaleX(${ratio})`;
    }

    parallaxItems.forEach((el) => {
      const speed = parseFloat(el.getAttribute('data-parallax')) || 0.12;
      const rect = el.getBoundingClientRect();
      const offset = (rect.top - window.innerHeight * 0.5) * speed;
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    });
  }, { passive: true });

  /* ------------------------------------------------------------------------
     4. INTERACTIVE PARTICLE CONSTELLATION CANVAS
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let particles = [];
  let particleSpeedMult = 1;
  const mouse = { x: -9999, y: -9999, radius: 140 };

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * (canvas ? canvas.width : window.innerWidth);
      this.y = Math.random() * (canvas ? canvas.height : window.innerHeight);
      this.vx = (Math.random() - 0.5) * 0.65;
      this.vy = (Math.random() - 0.5) * 0.65;
      this.size = Math.random() * 2 + 1;
      this.color = Math.random() > 0.45 ? 'rgba(0, 240, 255, 0.55)' : 'rgba(16, 185, 129, 0.5)';
    }
    update() {
      this.x += this.vx * particleSpeedMult;
      this.y += this.vy * particleSpeedMult;

      if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
      if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.hypot(dx, dy);
      if (dist < mouse.radius && dist > 0) {
        const force = (mouse.radius - dist) / mouse.radius;
        this.x -= (dx / dist) * force * 2.2;
        this.y -= (dy / dist) * force * 2.2;
      }
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
    }
  }

  function initParticles(count = 64) {
    if (!canvas) return;
    particles = Array.from({ length: count }, () => new Particle());
  }
  initParticles(window.innerWidth < 768 ? 34 : 68);

  function animateParticles() {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particles.length; i++) {
      const p1 = particles[i];
      p1.update();
      p1.draw();
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
        if (dist < 125) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(0, 240, 255, ${(1 - dist / 125) * 0.16})`;
          ctx.lineWidth = 0.8;
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  /* ------------------------------------------------------------------------
     6. STAGGERED TEXT SPLITTER
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.stagger-text').forEach((el) => {
    const rawText = el.textContent.trim();
    el.innerHTML = '';
    let charIndex = 0;
    rawText.split(' ').forEach((word) => {
      const wordSpan = document.createElement('span');
      wordSpan.className = 'stagger-word';
      [...word].forEach((ch) => {
        const charSpan = document.createElement('span');
        charSpan.className = 'stagger-char';
        charSpan.textContent = ch;
        charSpan.style.transitionDelay = `${charIndex * 24}ms`;
        charIndex++;
        wordSpan.appendChild(charSpan);
      });
      el.appendChild(wordSpan);
    });
  });

  function triggerHeroAnimations() {
    document.querySelectorAll('.hero .stagger-text, .hero .text-mask-reveal, .hero .anim-fade-in, .hero .anim-slide-up, .hero .anim-zoom-in').forEach((el) => {
      el.classList.add('is-visible');
    });
  }

  /* ------------------------------------------------------------------------
     7. TYPEWRITER LOOP
     ------------------------------------------------------------------------ */
  const typewriterEl = document.getElementById('typewriter-text');
  const phrases = [
    'Desenvolvedor Full-Stack, Mobile & Jogos',
    'Técnico de Hardware & Montagem PC Custom',
    'Fundador & Lead Dev da ZaCode tech',
    'Especialista em Kotlin, Python, Dart, C++, PHP & WebGL'
  ];
  let phraseIdx = 0;
  let letterIdx = 0;
  let isDeleting = false;

  function runTypewriter() {
    if (!typewriterEl) return;
    const current = phrases[phraseIdx];
    typewriterEl.textContent = current.substring(0, letterIdx);

    if (!isDeleting && letterIdx < current.length) {
      letterIdx++;
      setTimeout(runTypewriter, 48);
    } else if (!isDeleting && letterIdx === current.length) {
      isDeleting = true;
      setTimeout(runTypewriter, 1850);
    } else if (isDeleting && letterIdx > 0) {
      letterIdx--;
      setTimeout(runTypewriter, 26);
    } else {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      setTimeout(runTypewriter, 320);
    }
  }
  runTypewriter();

  /* ------------------------------------------------------------------------
     8, 13, 14, 15. INTERSECTION OBSERVER (MASK, FADE, SLIDE, ZOOM, STAGGER)
     ------------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.14 });

  document.querySelectorAll('.anim-fade-in, .anim-slide-up, .anim-slide-left, .anim-slide-right, .anim-zoom-in, .text-mask-reveal, .stagger-text').forEach((el) => {
    revealObserver.observe(el);
  });

  /* ------------------------------------------------------------------------
     9. MAGNETIC BUTTON PHYSICS
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.magnetic-btn').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.26}px, ${y * 0.26}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0px, 0px)';
    });
  });

  /* ------------------------------------------------------------------------
     12. RIPPLE CLICK EFFECT
     ------------------------------------------------------------------------ */
  document.addEventListener('click', (e) => {
    const target = e.target.closest('.ripple-trigger');
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const circle = document.createElement('span');
    const diameter = Math.max(rect.width, rect.height);
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - rect.left - diameter / 2}px`;
    circle.style.top = `${e.clientY - rect.top - diameter / 2}px`;
    circle.classList.add('ripple-circle');
    const old = target.querySelector('.ripple-circle');
    if (old) old.remove();
    target.appendChild(circle);
  });

  /* ------------------------------------------------------------------------
     19. TILT 3D WITH DYNAMIC SPECULAR GLARE
     ------------------------------------------------------------------------ */
  function bindTilt3D(root = document) {
    root.querySelectorAll('.tilt-3d').forEach((card) => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = 'true';

      let glare = card.querySelector('.tilt-glare');
      if (!glare) {
        glare = document.createElement('div');
        glare.className = 'tilt-glare';
        card.appendChild(glare);
      }

      card.addEventListener('mousemove', (e) => {
        const mult = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tilt-multiplier')) || 1;
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rotY = (px - 0.5) * 14 * mult;
        const rotX = (0.5 - py) * 14 * mult;
        card.style.transform = `perspective(950px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
        glare.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(0, 240, 255, 0.22), transparent 65%)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      });
    });
  }
  bindTilt3D();

  /* ------------------------------------------------------------------------
     17. HORIZONTAL SCROLL GALLERY (BUTTONS + DRAG + WHEEL ASSIST)
     ------------------------------------------------------------------------ */
  const hTrack = document.getElementById('projects-track');
  const hPrev = document.getElementById('h-prev');
  const hNext = document.getElementById('h-next');

  if (hTrack) {
    if (hPrev) hPrev.addEventListener('click', () => hTrack.scrollBy({ left: -390, behavior: 'smooth' }));
    if (hNext) hNext.addEventListener('click', () => hTrack.scrollBy({ left: 390, behavior: 'smooth' }));

    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    hTrack.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - hTrack.offsetLeft;
      scrollLeft = hTrack.scrollLeft;
    });
    window.addEventListener('mouseup', () => { isDown = false; });
    hTrack.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - hTrack.offsetLeft;
      const walk = (x - startX) * 1.4;
      hTrack.scrollLeft = scrollLeft - walk;
    });
  }

  /* ------------------------------------------------------------------------
     22. SKELETON SCREEN SHIMMER FILTERING (PROJECTS & AI MOTION SKILLS)
     ------------------------------------------------------------------------ */
  const projectsData = [
    {
      cat: 'mobile',
      catLabel: 'MOBILE & VISÃO COMPUTACIONAL',
      title: 'ZacLens',
      img: 'assets/img/proj-zaclens.png',
      desc: 'Aplicativo Android publicado com câmera inteligente e visão computacional para identificar produtos sem código de barras no varejo.',
      tags: ['Kotlin', 'CameraX', 'Computer Vision', 'Google Play']
    },
    {
      cat: 'web',
      catLabel: 'SISTEMA CORPORATIVO & PDF',
      title: 'ZacPoint & Colaborador',
      img: 'assets/img/proj-zacpoint.png',
      desc: 'Software de registro de ponto eletrônico com cálculo automático de horas, folha de pagamento e geração instantânea de contracheques em PDF.',
      tags: ['Full-Stack', 'Automação', 'PDF Engine', 'RH & Gestão']
    },
    {
      cat: 'mobile',
      catLabel: 'IA BIOMECÂNICA & FITNESS',
      title: 'ZacGym',
      img: 'assets/img/proj-zacgym.png',
      desc: 'Monitoramento inteligente de execução de exercícios de musculação via ML Kit Pose Detection calibrado às proporções corporais.',
      tags: ['Kotlin', 'ML Kit Pose', 'CameraX', 'Android Studio']
    },
    {
      cat: 'web',
      catLabel: 'WEB 3D, WEBGL & AR',
      title: 'ZacFurniture (Rogério Móveis)',
      img: 'assets/img/proj-zacfurniture.png',
      desc: 'Plataforma web interativa com configurador 3D de móveis planejados, visualização em Realidade Aumentada e animações GSAP ScrollTrigger.',
      tags: ['Three.js', 'WebGL', 'GSAP', 'JavaScript ES6+']
    },
    {
      cat: 'mobile',
      catLabel: 'ESPORTES & GOOGLE PLAY',
      title: 'ZacVôlei',
      img: 'assets/img/proj-zacvolei.png',
      desc: 'Placar digital completo para partidas de vôlei com sorteador equilibrado de equipes e controle dinâmico de rodízio em quadra.',
      tags: ['Dart', 'Flutter', 'Google Play Store', 'UI/UX']
    },
    {
      cat: 'games',
      catLabel: 'GAMES, C++ & PYTHON IA',
      title: 'AstroRunners, Godot 2D & Minecraft AI',
      img: 'assets/img/proj-games-ai.png',
      desc: 'Ecossistema de jogos e IA: corrida espacial multiplayer Wi-Fi, jogo de luta 2D em GDScript e addon autônomo no Minecraft via Termux + FastAPI.',
      tags: ['GDScript', 'Python FastAPI', 'Termux', 'Multiplayer']
    },
    {
      cat: 'mobile',
      catLabel: 'EDUCAÇÃO & CONTROLE PARENTAL',
      title: 'ZacProtect & ZacLearn',
      img: 'assets/img/proj-zaclens.png',
      desc: 'ZacProtect (Kotlin com desafios educativos na tela de bloqueio) e ZacLearn (app gamificado em Flutter/Dart com trilhas de programação).',
      tags: ['Kotlin', 'Flutter', 'Dart', 'EdTech']
    },
    {
      cat: 'web',
      catLabel: 'AUTOMAÇÃO, DADOS & E-COMMERCE',
      title: 'ZacCode, NilMapa & Lojas 3D',
      img: 'assets/img/proj-zacfurniture.png',
      desc: 'Coletor de inventário, scraper Python/Selenium (Gestão Flash), editor de estoque NilMapa e e-commerces com Pix (Team Lobo, Mood Carioca, Doce Elena).',
      tags: ['Python', 'Selenium', 'HTML5/CSS3/JS', 'Firebase']
    }
  ];

  function renderProjectsWithSkeleton(filter = 'all') {
    if (!hTrack) return;
    hTrack.innerHTML = Array.from({ length: 4 }).map(() => `
      <div class="skeleton-card">
        <div class="skeleton-box sk-img"></div>
        <div class="skeleton-box sk-title"></div>
        <div class="skeleton-box sk-line"></div>
        <div class="skeleton-box sk-line short"></div>
      </div>
    `).join('');

    setTimeout(() => {
      const filtered = filter === 'all' ? projectsData : projectsData.filter(p => p.cat === filter);
      hTrack.innerHTML = filtered.map((p) => `
        <article class="project-card tilt-3d lift-card">
          <img class="project-thumb" src="${p.img}" alt="${p.title}" loading="lazy">
          <div class="project-body">
            <span class="project-cat">${p.catLabel}</span>
            <h3 class="project-title">${p.title}</h3>
            <p class="project-desc">${p.desc}</p>
            <div class="project-tags">
              ${p.tags.map(t => `<span>${t}</span>`).join('')}
            </div>
          </div>
        </article>
      `).join('');
      bindTilt3D(hTrack);
    }, 420);
  }

  renderProjectsWithSkeleton('all');

  document.querySelectorAll('[data-proj-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-proj-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjectsWithSkeleton(btn.getAttribute('data-proj-filter'));
    });
  });

  /* ------------------------------------------------------------------------
     18 AI MOTION & CREATIVE ENGINEERING SKILLS CATALOG
     ------------------------------------------------------------------------ */
  const aiSkillsData = [
    { cat: 'agents', catLabel: '1. Agentes IA & Motion', name: 'Leonxlnx/cinetic', desc: 'Direção cinematográfica automatizada para launch films, teasers e motion design rítmico via código.', url: 'https://github.com/Leonxlnx/cinetic' },
    { cat: 'agents', catLabel: '1. Agentes IA & Motion', name: 'remotion-dev/skills', desc: 'Boas práticas oficiais da Remotion para vídeos programáticos em React, legendas e mapas animados.', url: 'https://github.com/remotion-dev/skills' },
    { cat: 'agents', catLabel: '1. Agentes IA & Motion', name: 'LottieFiles/motion-design-skill', desc: 'Princípios universais de motion design (timing, easing, coreografia e física de UI) para agentes de IA.', url: 'https://github.com/LottieFiles' },
    { cat: 'agents', catLabel: '1. Agentes IA & Motion', name: 'Tejashmakwana/motionmaxxing', desc: 'Refinamento visual "anti-slop" para elevar vídeos gerados por IA ao padrão de estúdio profissional.', url: 'https://github.com/Tejashmakwana' },
    { cat: 'agents', catLabel: '1. Agentes IA & Motion', name: 'NiazMorshed2007/reanimate', desc: 'Engenharia reversa frame a frame de qualquer animação com validação matemática de movimento.', url: 'https://github.com/NiazMorshed2007' },
    { cat: 'agents', catLabel: '1. Agentes IA & Motion', name: 'Vincentwei1021/mg-styles-15', desc: 'Coleção de 15 estilos completos de motion graphics acompanhados de código-fonte pronto.', url: 'https://github.com/Vincentwei1021' },
    { cat: 'agents', catLabel: '1. Agentes IA & Motion', name: 'alchaincyf/huashu-art-motion', desc: '35 estilos visuais e 9 estruturas narrativas que transformam código em pinturas animadas.', url: 'https://github.com/alchaincyf' },
    { cat: 'agents', catLabel: '1. Agentes IA & Motion', name: 'alexgreensh/anidoodle', desc: 'Motor determinístico para ilustrar e animar em 32 estilos artísticos (giz, aquarela, colagem).', url: 'https://github.com/alexgreensh/anidoodle' },
    { cat: 'agents', catLabel: '1. Agentes IA & Motion', name: 'EL4CTEO/blender-skills', desc: '28 workflows automatizados no Blender 5.3 via Python (modelagem, rigging, PBR e render).', url: 'https://github.com/EL4CTEO/blender-skills' },
    { cat: 'engines', catLabel: '2. Motores Vídeo & Math', name: 'storytold/effectcraft', desc: 'Editor de motion graphics e VFX open-source escrito em Rust para desktop e navegador.', url: 'https://github.com/storytold/effectcraft' },
    { cat: 'engines', catLabel: '2. Motores Vídeo & Math', name: 'ManimCommunity/manim', desc: 'Framework Python de animações matemáticas e explicativas de alta precisão (estilo 3Blue1Brown).', url: 'https://github.com/ManimCommunity/manim' },
    { cat: 'engines', catLabel: '2. Motores Vídeo & Math', name: 'FFmpeg/FFmpeg', desc: 'Pipeline essencial de linha de comando para codificação, corte, filtros e conversão audiovisual.', url: 'https://github.com/FFmpeg/FFmpeg' },
    { cat: 'audio', catLabel: '3. Áudio & Mídia Aberta', name: 'm-bain/whisperX', desc: 'Transcrição e alinhamento preciso no nível da palavra para sincronizar legendas e cortes.', url: 'https://github.com/m-bain/whisperX' },
    { cat: 'audio', catLabel: '3. Áudio & Mídia Aberta', name: 'librosa/librosa', desc: 'Análise espectral de áudio em Python para detectar beats e picos que guiam animações no ritmo.', url: 'https://github.com/librosa/librosa' },
    { cat: 'audio', catLabel: '3. Áudio & Mídia Aberta', name: 'api.openverse.org/v1/', desc: 'API aberta para indexar imagens e áudios Creative Commons e domínio público.', url: 'https://api.openverse.org/v1/' },
    { cat: 'web3d', catLabel: '4. Web 3D & UI Controls', name: 'pmndrs/react-postprocessing', desc: 'Shaders de pós-processamento (bloom, depth-of-field, grain) para cenas 3D em React Three Fiber.', url: 'https://github.com/pmndrs/react-postprocessing' },
    { cat: 'web3d', catLabel: '4. Web 3D & UI Controls', name: 'Alchemist0823/three.quarks', desc: 'Sistema de partículas de alta performance para fogo, fumaça e explosões em Three.js.', url: 'https://github.com/Alchemist0823/three.quarks' },
    { cat: 'web3d', catLabel: '4. Web 3D & UI Controls', name: 'cocopon/tweakpane', desc: 'Painel minimalista de parâmetros em tempo real para calibrar shaders, curvas e animações.', url: 'https://github.com/cocopon/tweakpane' }
  ];

  const aiGrid = document.getElementById('ai-skills-grid');
  function renderAiSkills(cat = 'all') {
    if (!aiGrid) return;
    aiGrid.innerHTML = Array.from({ length: 6 }).map(() => `
      <div class="ai-skill-card">
        <div class="skeleton-box sk-line short"></div>
        <div class="skeleton-box sk-title"></div>
        <div class="skeleton-box sk-line"></div>
      </div>
    `).join('');

    setTimeout(() => {
      const list = cat === 'all' ? aiSkillsData : aiSkillsData.filter(s => s.cat === cat);
      aiGrid.innerHTML = list.map((s) => `
        <div class="ai-skill-card tilt-3d lift-card">
          <div>
            <span class="ai-skill-cat">${s.catLabel}</span>
            <h4 class="ai-skill-name">${s.name}</h4>
            <p class="ai-skill-desc">${s.desc}</p>
          </div>
          <a class="ai-skill-link animated-underline" href="${s.url}" target="_blank" rel="noopener">Explorar Repositório →</a>
        </div>
      `).join('');
      bindTilt3D(aiGrid);
    }, 300);
  }
  renderAiSkills('all');

  document.querySelectorAll('[data-skill-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-skill-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderAiSkills(btn.getAttribute('data-skill-filter'));
    });
  });

  /* ------------------------------------------------------------------------
     TWEAKPANE-INSPIRED LIVE MOTION INSPECTOR
     ------------------------------------------------------------------------ */
  const ctrlParticles = document.getElementById('ctrl-particles');
  const ctrlAurora = document.getElementById('ctrl-aurora');
  const ctrlHue = document.getElementById('ctrl-hue');
  const ctrlTilt = document.getElementById('ctrl-tilt');

  if (ctrlParticles) {
    ctrlParticles.addEventListener('input', (e) => {
      particleSpeedMult = parseFloat(e.target.value);
      document.getElementById('val-particles').textContent = `${particleSpeedMult.toFixed(1)}x`;
    });
  }
  if (ctrlAurora) {
    ctrlAurora.addEventListener('input', (e) => {
      const sec = parseFloat(e.target.value);
      document.documentElement.style.setProperty('--aurora-speed', `${sec}s`);
      document.getElementById('val-aurora').textContent = `${sec}s`;
    });
  }
  if (ctrlHue) {
    ctrlHue.addEventListener('input', (e) => {
      const deg = parseInt(e.target.value, 10);
      document.documentElement.style.setProperty('--hue-shift', `${deg}deg`);
      document.getElementById('val-hue').textContent = `${deg}°`;
    });
  }
  if (ctrlTilt) {
    ctrlTilt.addEventListener('input', (e) => {
      const mult = parseFloat(e.target.value);
      document.documentElement.style.setProperty('--tilt-multiplier', mult);
      document.getElementById('val-tilt').textContent = `${mult.toFixed(1)}x`;
    });
  }

  /* ------------------------------------------------------------------------
     23. ACCORDION SUAVE
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.accordion-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ------------------------------------------------------------------------
     CV / RESUME MODAL & CLIPBOARD TOAST
     ------------------------------------------------------------------------ */
  const cvModal = document.getElementById('cv-modal');
  document.querySelectorAll('[data-open-cv]').forEach(btn => {
    btn.addEventListener('click', () => cvModal && cvModal.classList.add('active'));
  });
  document.querySelectorAll('[data-close-cv]').forEach(btn => {
    btn.addEventListener('click', () => cvModal && cvModal.classList.remove('active'));
  });

  const copyPhoneBtn = document.getElementById('copy-phone-btn');
  const toast = document.getElementById('toast');
  if (copyPhoneBtn && toast) {
    copyPhoneBtn.addEventListener('click', () => {
      navigator.clipboard?.writeText('(21) 98281-4880');
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2600);
    });
  }
});
