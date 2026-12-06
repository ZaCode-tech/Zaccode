/* ==========================================================================
   ZACODE TECH // ISAC SILVA — INTERACTIVE MOTION & 3D ENGINE
   Implements: 23 UI/Scroll Animations + 3D Polyhedral Core + Procedural Blueprint +
   Mathematical Telemetry Canvas + Beat-Reactive Launch Reel + Tweakpane HUD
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
    '[BIOS] Verificando CPU AMD Ryzen & Memória DDR4 Dual-Channel...',
    '[CODE] Compilando módulos Kotlin, Python, Dart, C++, PHP & SQL...',
    '[3D/FX] Inicializando Shaders WebGL, Partículas & Física Spring...',
    '[ZACODE] Portfólio de Isac Gonçalves da Silva pronto.'
  ];

  let progress = 0;
  const bootInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 18) + 14;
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
      }, 300);
    }
  }, 105);

  /* ------------------------------------------------------------------------
     2. BARRA DE PROGRESSO DE LEITURA & 4. PARALLAX
     ------------------------------------------------------------------------ */
  const readingBar = document.getElementById('reading-progress');
  const parallaxItems = document.querySelectorAll('[data-parallax]');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
    if (readingBar) readingBar.style.transform = `scaleX(${ratio})`;

    parallaxItems.forEach((el) => {
      const speed = parseFloat(el.getAttribute('data-parallax')) || 0.1;
      const rect = el.getBoundingClientRect();
      const offset = (rect.top - window.innerHeight * 0.5) * speed;
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    });
  }, { passive: true });

  /* ------------------------------------------------------------------------
     18. PARTÍCULAS (2D CONSTELLATION) + HERO 3D WIREFRAME & SPARKS
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let particles = [];
  let particleSpeedMult = 1;
  const mouse = { x: -9999, y: -9999, nx: 0, ny: 0, radius: 145 };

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
    mouse.nx = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.ny = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  class Particle {
    constructor() {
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

  particles = Array.from({ length: window.innerWidth < 768 ? 34 : 66 }, () => new Particle());

  function animateParticles() {
    if (ctx && canvas) {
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
    }
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  /* 3D Polyhedral Core & 3D Spark Emitter */
  const hero3d = document.getElementById('hero-webgl-canvas');
  if (hero3d) {
    const hctx = hero3d.getContext('2d');
    const resize3D = () => {
      hero3d.width = hero3d.offsetWidth;
      hero3d.height = hero3d.offsetHeight;
    };
    resize3D();
    window.addEventListener('resize', resize3D);

    const phi = (1 + Math.sqrt(5)) / 2;
    const verts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
    ];
    const edges = [
      [0,1],[0,5],[0,7],[0,10],[0,11],[1,5],[1,7],[1,8],[1,9],
      [2,3],[2,4],[2,6],[2,10],[2,11],[3,4],[3,6],[3,8],[3,9],
      [4,5],[4,9],[4,11],[5,9],[5,11],[6,7],[6,8],[6,10],[7,8],[7,10],[8,9],[10,11]
    ];
    const sparks3D = Array.from({ length: 85 }, () => ({
      theta: Math.random() * Math.PI * 2,
      phi: Math.acos(2 * Math.random() - 1),
      r: 1.7 + Math.random() * 1.4,
      speed: 0.004 + Math.random() * 0.01
    }));

    let angle = 0;
    function render3DStage() {
      const w = hero3d.width;
      const h = hero3d.height;
      hctx.clearRect(0, 0, w, h);
      angle += 0.007 * particleSpeedMult;
      const ax = angle * 0.7 + mouse.ny * 0.35;
      const ay = angle + mouse.nx * 0.45;

      const project = ([x, y, z]) => {
        const y1 = y * Math.cos(ax) - z * Math.sin(ax);
        const z1 = y * Math.sin(ax) + z * Math.cos(ax);
        const x2 = x * Math.cos(ay) + z1 * Math.sin(ay);
        const z2 = -x * Math.sin(ay) + z1 * Math.cos(ay);
        const fov = 420 / (z2 + 4.8);
        return [w * 0.62 + x2 * fov, h * 0.48 + y1 * fov, z2];
      };

      const projVerts = verts.map(project);
      hctx.save();
      hctx.shadowBlur = 16;
      hctx.shadowColor = '#00f0ff';
      hctx.strokeStyle = 'rgba(0, 240, 255, 0.24)';
      hctx.lineWidth = 1.2;
      edges.forEach(([i, j]) => {
        hctx.beginPath();
        hctx.moveTo(projVerts[i][0], projVerts[i][1]);
        hctx.lineTo(projVerts[j][0], projVerts[j][1]);
        hctx.stroke();
      });

      sparks3D.forEach((s) => {
        s.theta += s.speed * particleSpeedMult;
        const sx = s.r * Math.sin(s.phi) * Math.cos(s.theta);
        const sy = s.r * Math.sin(s.phi) * Math.sin(s.theta);
        const sz = s.r * Math.cos(s.phi);
        const [px, py, pz] = project([sx, sy, sz]);
        const alpha = Math.max(0.15, Math.min(0.85, (2.5 - pz) / 4));
        hctx.fillStyle = pz > 0 ? `rgba(124, 58, 237, ${alpha})` : `rgba(16, 185, 129, ${alpha})`;
        hctx.beginPath();
        hctx.arc(px, py, pz < 0 ? 2.4 : 1.4, 0, Math.PI * 2);
        hctx.fill();
      });
      hctx.restore();
      requestAnimationFrame(render3DStage);
    }
    render3DStage();
  }

  /* Procedural Architectural Blueprint Traces around Avatar */
  const bpCanvas = document.getElementById('blueprint-art-canvas');
  if (bpCanvas) {
    const bctx = bpCanvas.getContext('2d');
    let bpT = 0;
    function drawBlueprint() {
      const w = (bpCanvas.width = bpCanvas.offsetWidth);
      const h = (bpCanvas.height = bpCanvas.offsetHeight);
      bctx.clearRect(0, 0, w, h);
      bpT += 0.015;
      bctx.strokeStyle = 'rgba(0, 240, 255, 0.28)';
      bctx.lineWidth = 1.2;
      bctx.setLineDash([8, 6]);
      bctx.lineDashOffset = -bpT * 18;
      bctx.strokeRect(14, 14, w - 28, h - 28);
      bctx.setLineDash([]);

      const len = 24;
      bctx.strokeStyle = '#10b981';
      bctx.lineWidth = 2.2;
      [[10,10,1,1],[w-10,10,-1,1],[10,h-10,1,-1],[w-10,h-10,-1,-1]].forEach(([x,y,dx,dy]) => {
        bctx.beginPath();
        bctx.moveTo(x + dx * len, y);
        bctx.lineTo(x, y);
        bctx.lineTo(x, y + dy * len);
        bctx.stroke();
      });
      requestAnimationFrame(drawBlueprint);
    }
    drawBlueprint();
  }

  /* Mathematical & Hardware Telemetry Waveform Canvas */
  const manimCanvas = document.getElementById('manim-telemetry-canvas');
  if (manimCanvas) {
    const mctx = manimCanvas.getContext('2d');
    let phase = 0;
    function drawTelemetry() {
      const w = (manimCanvas.width = manimCanvas.offsetWidth);
      const h = (manimCanvas.height = manimCanvas.offsetHeight);
      mctx.clearRect(0, 0, w, h);

      mctx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
      mctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 32) {
        mctx.beginPath(); mctx.moveTo(gx, 0); mctx.lineTo(gx, h); mctx.stroke();
      }
      for (let gy = 0; gy < h; gy += 26) {
        mctx.beginPath(); mctx.moveTo(0, gy); mctx.lineTo(w, gy); mctx.stroke();
      }

      phase += 0.045;
      mctx.beginPath();
      mctx.strokeStyle = '#00f0ff';
      mctx.lineWidth = 2.2;
      for (let x = 0; x <= w; x += 3) {
        const t = (x / w) * Math.PI * 4 + phase;
        const y = h * 0.5 + Math.sin(t) * 24 + Math.sin(t * 2.5) * 10 + Math.cos(t * 0.5) * 8;
        if (x === 0) mctx.moveTo(x, y); else mctx.lineTo(x, y);
      }
      mctx.stroke();

      mctx.beginPath();
      mctx.strokeStyle = '#10b981';
      mctx.lineWidth = 1.6;
      for (let x = 0; x <= w; x += 4) {
        const t = (x / w) * Math.PI * 3 - phase * 0.7;
        const y = h * 0.55 + Math.cos(t) * 18;
        if (x === 0) mctx.moveTo(x, y); else mctx.lineTo(x, y);
      }
      mctx.stroke();

      requestAnimationFrame(drawTelemetry);
    }
    drawTelemetry();
  }

  /* ------------------------------------------------------------------------
     13. STAGGERED TEXT SPLITTER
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
        charSpan.style.transitionDelay = `${charIndex * 22}ms`;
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
     14. TYPEWRITER
     ------------------------------------------------------------------------ */
  const typewriterEl = document.getElementById('typewriter-text');
  const phrases = [
    'Desenvolvedor Full-Stack, Mobile & WebGL 3D',
    'Técnico de Hardware & Manutenção de Computadores',
    'Fundador & Lead Developer da ZaCode tech',
    'Kotlin • Python • Dart • C++ • PHP • SQL • GDScript'
  ];
  let phraseIdx = 0, letterIdx = 0, isDeleting = false;

  function runTypewriter() {
    if (!typewriterEl) return;
    const current = phrases[phraseIdx];
    typewriterEl.textContent = current.substring(0, letterIdx);
    if (!isDeleting && letterIdx < current.length) {
      letterIdx++;
      setTimeout(runTypewriter, 45);
    } else if (!isDeleting && letterIdx === current.length) {
      isDeleting = true;
      setTimeout(runTypewriter, 1850);
    } else if (isDeleting && letterIdx > 0) {
      letterIdx--;
      setTimeout(runTypewriter, 25);
    } else {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      setTimeout(runTypewriter, 300);
    }
  }
  runTypewriter();

  /* ------------------------------------------------------------------------
     1, 2, 3, 16. SCROLL REVEAL OBSERVER
     ------------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('is-visible');
    });
  }, { threshold: 0.14 });

  document.querySelectorAll('.anim-fade-in, .anim-slide-up, .anim-slide-left, .anim-slide-right, .anim-zoom-in, .text-mask-reveal, .stagger-text').forEach((el) => {
    revealObserver.observe(el);
  });

  /* ------------------------------------------------------------------------
     8. MAGNETIC BUTTON PHYSICS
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
     11. TILT 3D WITH DYNAMIC SPECULAR GLARE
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
     5. SCROLL HORIZONTAL + 20. SKELETON SCREEN (PROJECTS)
     ------------------------------------------------------------------------ */
  const hTrack = document.getElementById('projects-track');
  const hPrev = document.getElementById('h-prev');
  const hNext = document.getElementById('h-next');

  if (hTrack) {
    if (hPrev) hPrev.addEventListener('click', () => hTrack.scrollBy({ left: -390, behavior: 'smooth' }));
    if (hNext) hNext.addEventListener('click', () => hTrack.scrollBy({ left: 390, behavior: 'smooth' }));

    let isDown = false, startX = 0, scrollLeft = 0;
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
      hTrack.scrollLeft = scrollLeft - (x - startX) * 1.4;
    });
  }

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
      desc: 'Coletor de inventário, scraper Python/Selenium (Gestão Flash), editor visual de layout NilMapa e e-commerces com Pix (Team Lobo, Mood Carioca, Doce Elena).',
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
    }, 380);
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
     INTERACTIVE BEAT-REACTIVE LAUNCH REEL (WITH WORD-SYNCED CAPTIONS)
     ------------------------------------------------------------------------ */
  const reelModal = document.getElementById('reel-modal');
  const reelCanvas = document.getElementById('reel-canvas');
  const reelCaptions = document.getElementById('reel-captions');
  let reelAnimId = null;
  let audioCtx = null;
  let beatTimer = null;

  const reelScenes = [
    {
      title: 'ISAC GONÇALVES DA SILVA',
      sub: 'FUNDADOR & LEAD DEV // ZACODE TECH',
      caption: 'Engenharia de software e arquitetura de hardware unidas em cada projeto.'
    },
    {
      title: 'MOBILE & VISÃO COMPUTACIONAL',
      sub: 'KOTLIN • FLUTTER • DART • ML KIT',
      caption: 'Aplicativos publicados na Google Play como ZacLens, ZacVôlei e ZacGym.'
    },
    {
      title: 'WEB 3D, PYTHON & AUTOMAÇÃO',
      sub: 'THREE.JS • GSAP • FASTAPI • SQL • PHP • C++',
      caption: 'Configuradores 3D interativos, sistemas corporativos e automação inteligente.'
    },
    {
      title: 'HARDWARE & MANUTENÇÃO PC',
      sub: 'AMD RYZEN • RADEON • DDR4 • DIAGNÓSTICO BIOS',
      caption: 'Montagem customizada, engenharia térmica e suporte técnico de alta precisão.'
    }
  ];

  function startAmbientBeat() {
    try {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      let step = 0;
      const notes = [110, 130.81, 146.83, 164.81];
      beatTimer = setInterval(() => {
        if (!audioCtx) return;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = step % 4 === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(notes[step % notes.length], audioCtx.currentTime);
        gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0008, audioCtx.currentTime + 0.32);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.34);
        step++;
      }, 420);
    } catch (_) {}
  }

  function stopAmbientBeat() {
    if (beatTimer) clearInterval(beatTimer);
    beatTimer = null;
    if (audioCtx) {
      audioCtx.close().catch(() => {});
      audioCtx = null;
    }
  }

  function playLaunchReel() {
    if (!reelModal || !reelCanvas) return;
    reelModal.classList.add('active');
    startAmbientBeat();
    const rctx = reelCanvas.getContext('2d');
    const startTime = performance.now();
    const sceneDuration = 3400;

    function frame(now) {
      const w = (reelCanvas.width = reelCanvas.offsetWidth);
      const h = (reelCanvas.height = reelCanvas.offsetHeight);
      const elapsed = now - startTime;
      const totalCycle = sceneDuration * reelScenes.length;
      const loopTime = elapsed % totalCycle;
      const sceneIdx = Math.floor(loopTime / sceneDuration);
      const sceneProgress = (loopTime % sceneDuration) / sceneDuration;
      const scene = reelScenes[sceneIdx];

      const beatPulse = Math.pow(1 - ((elapsed % 420) / 420), 2);

      rctx.fillStyle = '#040711';
      rctx.fillRect(0, 0, w, h);

      const barCount = 32;
      const barW = w / barCount;
      for (let i = 0; i < barCount; i++) {
        const wave = Math.abs(Math.sin(i * 0.35 + elapsed * 0.006));
        const bh = (22 + wave * 65) * (0.55 + beatPulse * 0.65);
        rctx.fillStyle = i % 2 === 0 ? 'rgba(0, 240, 255, 0.22)' : 'rgba(124, 58, 237, 0.22)';
        rctx.fillRect(i * barW + 2, h - bh, barW - 4, bh);
      }

      rctx.beginPath();
      rctx.arc(w / 2, h / 2, 70 + beatPulse * 28, 0, Math.PI * 2);
      rctx.strokeStyle = 'rgba(0, 240, 255, 0.35)';
      rctx.lineWidth = 2;
      rctx.stroke();

      rctx.textAlign = 'center';
      rctx.fillStyle = '#00f0ff';
      rctx.font = '700 14px "JetBrains Mono", monospace';
      rctx.fillText(scene.sub, w / 2, h / 2 - 26);

      rctx.fillStyle = '#f8fafc';
      rctx.font = '800 30px "Space Grotesk", sans-serif';
      rctx.fillText(scene.title, w / 2, h / 2 + 16);

      if (reelCaptions) {
        const words = scene.caption.split(' ');
        const activeWordIdx = Math.floor(sceneProgress * words.length);
        reelCaptions.innerHTML = words.map((wd, idx) =>
          `<span class="cap-word ${idx <= activeWordIdx ? 'active' : ''}">${wd}</span>`
        ).join('');
      }

      reelAnimId = requestAnimationFrame(frame);
    }
    reelAnimId = requestAnimationFrame(frame);
  }

  function closeLaunchReel() {
    if (reelModal) reelModal.classList.remove('active');
    if (reelAnimId) cancelAnimationFrame(reelAnimId);
    stopAmbientBeat();
  }

  document.querySelectorAll('[data-open-reel]').forEach(b => b.addEventListener('click', playLaunchReel));
  document.querySelectorAll('[data-close-reel]').forEach(b => b.addEventListener('click', closeLaunchReel));

  /* ------------------------------------------------------------------------
     22. ACCORDION SUAVE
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
     CV MODAL, CLIPBOARD TOAST & COLLAPSIBLE FX HUD
     ------------------------------------------------------------------------ */
  const cvModal = document.getElementById('cv-modal');
  document.querySelectorAll('[data-open-cv]').forEach(btn => btn.addEventListener('click', () => cvModal && cvModal.classList.add('active')));
  document.querySelectorAll('[data-close-cv]').forEach(btn => btn.addEventListener('click', () => cvModal && cvModal.classList.remove('active')));

  const copyPhoneBtn = document.getElementById('copy-phone-btn');
  const toast = document.getElementById('toast');
  if (copyPhoneBtn && toast) {
    copyPhoneBtn.addEventListener('click', () => {
      navigator.clipboard?.writeText('(21) 98281-4880');
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2500);
    });
  }

  const tpToggle = document.getElementById('tp-toggle');
  const tpDrawer = document.getElementById('tp-drawer');
  if (tpToggle && tpDrawer) {
    tpToggle.addEventListener('click', () => tpDrawer.classList.toggle('open'));
  }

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
});
