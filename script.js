/* ==========================================================================
   ZACODE.TECH — MOTOR DE INTERATIVIDADE, SCROLL-FREEZE, 3D WEBGL & EXTRAS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initScrollProgress();
  initMobileMenu();
  initStaggeredHeroTitle();
  initTypewriter();
  initScrollObservers();
  initMagneticButtons();
  initRippleEffect();
  initTiltAndSpotlight();
  initParallax();
  initHorizontalControls();
  initProjectFiltersWithSkeleton();
  initScrollyInfraFreeze();
  initAccordions();
  initArchitectureModal();
  initThreeJsHero();
  initGsapEnhancements();

  // [EXTRA-01] Aura e anel que seguem o cursor no desktop (apague esta chamada se não quiser)
  initCustomCursorAura();

  // [EXTRA-02] Contadores numéricos animados nos KPIs (apague esta chamada se não quiser)
  initMetricCounters();

  // [EXTRA-03] Terminal interativo de diagnóstico (apague esta chamada se não quiser)
  initDiagnosticTerminal();

  // [EXTRA-05] Reação cinética de velocidade no scroll (apague esta chamada se não quiser)
  initScrollVelocityReaction();
});

/* --------------------------------------------------------------------------
   1. PRELOADER COM CONTADOR PROGRESSIVO
   -------------------------------------------------------------------------- */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const percentEl = document.getElementById('preloader-percent');
  const barEl = document.getElementById('preloader-bar');
  if (!preloader) return;

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 18) + 12;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      if (percentEl) percentEl.textContent = '100%';
      if (barEl) barEl.style.width = '100%';
      setTimeout(() => {
        preloader.classList.add('is-done');
      }, 240);
    } else {
      if (percentEl) percentEl.textContent = String(progress).padStart(3, '0') + '%';
      if (barEl) barEl.style.width = `${progress}%`;
    }
  }, 50);
}

/* --------------------------------------------------------------------------
   2. BARRA DE PROGRESSO DE LEITURA
   -------------------------------------------------------------------------- */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, ratio))}%`;
  };

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}

/* --------------------------------------------------------------------------
   MENU MOBILE
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (!btn || !drawer) return;

  btn.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* --------------------------------------------------------------------------
   6. STAGGERED TEXT NO TÍTULO PRINCIPAL
   -------------------------------------------------------------------------- */
function initStaggeredHeroTitle() {
  const title = document.getElementById('hero-title');
  if (!title) return;

  const words = title.textContent.trim().split(/\s+/);
  title.innerHTML = words
    .map((word) => `<span class="word-span">${word}</span>`)
    .join(' ');

  const spans = title.querySelectorAll('.word-span');
  spans.forEach((span, index) => {
    setTimeout(() => {
      span.classList.add('is-visible');
    }, 350 + index * 65);
  });
}

/* --------------------------------------------------------------------------
   7. TYPEWRITER DINÂMICO
   -------------------------------------------------------------------------- */
function initTypewriter() {
  const target = document.getElementById('typewriter-text');
  if (!target) return;

  const roles = [
    'Desenvolvedor Full-Stack & Mobile (ZaCode tech)',
    'Suporte Técnico, Redes Locais & Infraestrutura CPD',
    'Automação de Processos Corporativos em Python',
    'Web Interativa 3D (Three.js & GSAP ScrollTrigger)'
  ];

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = true;

  const tick = () => {
    const current = roles[roleIndex];
    if (isDeleting) {
      charIndex--;
      target.textContent = current.substring(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(tick, 340);
        return;
      }
      setTimeout(tick, 26);
    } else {
      charIndex++;
      target.textContent = current.substring(0, charIndex);
      if (charIndex === current.length) {
        isDeleting = true;
        setTimeout(tick, 2000);
        return;
      }
      setTimeout(tick, 45);
    }
  };

  setTimeout(tick, 2100);
}

/* --------------------------------------------------------------------------
   8, 13, 14, 15. TEXT MASK REVEAL, FADE-IN, SLIDE-UP, ZOOM-IN
   -------------------------------------------------------------------------- */
function initScrollObservers() {
  const animatedEls = document.querySelectorAll('.fade-in, .slide-up, .zoom-in, .reveal-text');
  if (!animatedEls.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
  );

  animatedEls.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   9. MAGNETIC BUTTONS
   -------------------------------------------------------------------------- */
function initMagneticButtons() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  const buttons = document.querySelectorAll('.magnetic-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.2}px, ${y * 0.25}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0px, 0px)';
    });
  });
}

/* --------------------------------------------------------------------------
   12. RIPPLE EFFECT AO CLICAR
   -------------------------------------------------------------------------- */
function initRippleEffect() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.ripple-btn');
    if (!btn) return;

    const circle = document.createElement('span');
    const diameter = Math.max(btn.clientWidth, btn.clientHeight);
    const radius = diameter / 2;
    const rect = btn.getBoundingClientRect();

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - rect.left - radius}px`;
    circle.style.top = `${e.clientY - rect.top - radius}px`;
    circle.classList.add('ripple-circle');

    const existing = btn.querySelector('.ripple-circle');
    if (existing) existing.remove();
    btn.appendChild(circle);
  });
}

/* --------------------------------------------------------------------------
   19. TILT 3D + SPOTLIGHT CURSOR GLOW
   -------------------------------------------------------------------------- */
function initTiltAndSpotlight() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  const cards = document.querySelectorAll('[data-tilt]');
  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

/* --------------------------------------------------------------------------
   16. PARALLAX MULTICAMADA NO SCROLL
   -------------------------------------------------------------------------- */
function initParallax() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  const layers = document.querySelectorAll('.parallax-layer');
  if (!layers.length) return;

  window.addEventListener(
    'scroll',
    () => {
      const scrollY = window.scrollY;
      layers.forEach((layer) => {
        const speed = parseFloat(layer.dataset.speed || '0.04');
        layer.style.transform = `translate3d(0, ${scrollY * speed}px, 0)`;
      });
    },
    { passive: true }
  );
}

/* --------------------------------------------------------------------------
   17. CONTROLES DO TRILHO HORIZONTAL (SITES VENDIDOS)
   -------------------------------------------------------------------------- */
function initHorizontalControls() {
  const track = document.getElementById('horizontal-track');
  const leftBtn = document.getElementById('scroll-left-btn');
  const rightBtn = document.getElementById('scroll-right-btn');
  if (!track) return;

  const step = 360;
  if (leftBtn) {
    leftBtn.addEventListener('click', () => {
      track.scrollBy({ left: -step, behavior: 'smooth' });
    });
  }
  if (rightBtn) {
    rightBtn.addEventListener('click', () => {
      track.scrollBy({ left: step, behavior: 'smooth' });
    });
  }
}

/* --------------------------------------------------------------------------
   22. FILTRO DE PROJETOS COM TRANSIÇÃO SKELETON SCREEN
   -------------------------------------------------------------------------- */
function initProjectFiltersWithSkeleton() {
  const chips = document.querySelectorAll('.filter-chip');
  const skeleton = document.getElementById('apps-skeleton');
  const grid = document.getElementById('apps-bento-grid');
  if (!chips.length || !skeleton || !grid) return;

  const cards = grid.querySelectorAll('.bento-card');

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      if (chip.classList.contains('active')) return;

      chips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');

      const filter = chip.dataset.filter;
      grid.classList.add('hidden');
      skeleton.classList.remove('hidden');

      setTimeout(() => {
        cards.forEach((card) => {
          const categories = (card.dataset.category || '').split(/\s+/);
          if (filter === 'all' || categories.includes(filter)) {
            card.classList.remove('is-filtered-out');
          } else {
            card.classList.add('is-filtered-out');
          }
        });

        skeleton.classList.add('hidden');
        grid.classList.remove('hidden');
      }, 300);
    });
  });
}

/* --------------------------------------------------------------------------
   SEÇÃO 04 — PALCO CONGELADO NO SCROLL (STICKY SCROLL-FREEZE)
   Controla a revelação sequencial de 01 CPD -> 02 Automação -> 03 Fiscal -> 04 Segurança
   -------------------------------------------------------------------------- */
function initScrollyInfraFreeze() {
  const track = document.getElementById('scrolly-infra-track');
  const cards = document.querySelectorAll('.scrolly-stage-card');
  const pills = document.querySelectorAll('.step-pill');
  const progressFill = document.getElementById('scrolly-progress-fill');

  if (!track || !cards.length) return;

  const totalStages = cards.length;
  let currentStage = 0;

  const setStage = (index) => {
    if (index === currentStage && cards[index].classList.contains('is-active')) return;
    currentStage = index;

    cards.forEach((card, i) => {
      card.classList.remove('is-active', 'is-past');
      if (i === index) {
        card.classList.add('is-active');
      } else if (i < index) {
        card.classList.add('is-past');
      }
    });

    pills.forEach((pill, i) => {
      pill.classList.toggle('active', i === index);
    });

    if (progressFill) {
      progressFill.style.width = `${((index + 1) / totalStages) * 100}%`;
    }
  };

  const onScroll = () => {
    const rect = track.getBoundingClientRect();
    const scrollableDistance = track.offsetHeight - window.innerHeight;
    if (scrollableDistance <= 0) return;

    const scrolledInside = -rect.top;
    const progress = Math.min(0.999, Math.max(0, scrolledInside / scrollableDistance));
    const targetStage = Math.floor(progress * totalStages);
    setStage(targetStage);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Permite também clicar nas pílulas para pular suavemente para a posição do scroll da etapa
  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const stepIndex = parseInt(pill.dataset.step || '0', 10);
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const scrollableDistance = track.offsetHeight - window.innerHeight;
      const targetScroll = trackTop + (stepIndex / totalStages) * scrollableDistance + 12;
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    });
  });
}

/* --------------------------------------------------------------------------
   23. ACCORDION SUAVE (FAQ VISÃO RH)
   -------------------------------------------------------------------------- */
function initAccordions() {
  const triggers = document.querySelectorAll('.accordion-trigger');
  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      const panel = trigger.nextElementSibling;

      triggers.forEach((other) => {
        other.setAttribute('aria-expanded', 'false');
        if (other.nextElementSibling) {
          other.nextElementSibling.classList.remove('open');
        }
      });

      if (!isExpanded && panel) {
        trigger.setAttribute('aria-expanded', 'true');
        panel.classList.add('open');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   MODAL DE INSPEÇÃO TÉCNICA DOS PROJETOS
   -------------------------------------------------------------------------- */
function initArchitectureModal() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close');
  const closeSecondary = document.getElementById('modal-close-secondary');
  const titleEl = document.getElementById('modal-title');
  const tagEl = document.getElementById('modal-tag');
  const problemEl = document.getElementById('modal-problem');
  const archListEl = document.getElementById('modal-architecture');
  const stackEl = document.getElementById('modal-stack');
  const liveLinkEl = document.getElementById('modal-live-link');

  if (!modal) return;

  const projectData = {
    rogerio: {
      tag: 'SITE COMERCIAL VENDIDO // 3D WEBGL',
      title: 'Rogério Móveis Planejados',
      problem:
        'Apresentar o diferencial técnico de marcenaria sob medida desde o corte da madeira até a instalação residencial, permitindo que o cliente visualize módulos em 3D antes de solicitar orçamento.',
      architecture: [
        'Cena interativa em Three.js (WebGL) com manipulação de módulos planejados em tempo real.',
        'Scrollytelling guiado por GSAP ScrollTrigger conectando etapas de fabricação e acabamento.',
        'Paleta arquitetônica amadeirada com contraste alto e conversão direta para WhatsApp comercial.'
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Three.js WebGL', 'GSAP ScrollTrigger'],
      url: 'https://zacode-tech.github.io/RogerioMoveis/'
    },
    doceelena: {
      tag: 'SITE COMERCIAL VENDIDO // E-COMMERCE & MOTION',
      title: 'Doce Elena Confeitaria',
      problem:
        'Transformar o cardápio artesanal em uma vitrine interativa de alto desejo visual com montagem personalizada de caixas e fechamento de pedido sem atrito.',
      architecture: [
        'Transições de seção orientadas a scroll com identidade cromática dedicada a cada sabor.',
        'Montador dinâmico de caixas com cálculo automático de quantidade e valor total.',
        'Formulário de entrega integrado à geração de pagamento via Pix.'
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Scroll Animations', 'Checkout Pix'],
      url: 'https://zacode-tech.github.io/DoceElena/#sabores'
    },
    teamlobo: {
      tag: 'SITE COMERCIAL VENDIDO // PERFORMANCE UI',
      title: 'Team Lobo — Consultoria Esportiva',
      problem:
        'Posicionar a marca de preparação física e bodybuilding no Rio de Janeiro com foco em autoridade, resultados reais de alunos e captação contínua de leads.',
      architecture: [
        'Alternância fluida entre tema escuro (preto/prata metálico) e tema claro.',
        'Vídeo hero de impacto com vitrine contínua de evolução física dos alunos.',
        'Botão flutuante de WhatsApp acionado estrategicamente após a rolagem da dobra principal.'
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Dark/Light Theme', 'GitHub Pages'],
      url: 'https://zacode-tech.github.io/Team.Lobo/'
    },
    thayna: {
      tag: 'SITE COMERCIAL VENDIDO // BRANDING & CONVERSÃO',
      title: 'Thayna Peck Cobo',
      problem:
        'Criar presença digital profissional, confiável e objetiva para apresentação de serviços, diferenciais de atendimento e agendamento rápido.',
      architecture: [
        'Arquitetura semântica leve com foco em velocidade de carregamento em redes móveis.',
        'Hierarquia visual limpa que conduz o visitante da apresentação ao contato sem distrações.',
        'Layout totalmente responsivo adaptado a diferentes resoluções de tela.'
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'UI/UX Responsivo'],
      url: 'https://zacode-tech.github.io/Thaynapeckcobo/'
    },
    zacbarber: {
      tag: 'SITE COMERCIAL VENDIDO // SERVIÇOS & RESERVAS',
      title: 'ZacBarber',
      problem:
        'Digitalizar a apresentação de serviços de barbearia e agilizar a escolha de horários e combos pelo cliente via celular.',
      architecture: [
        'Catálogo estruturado de cortes, barba e pacotes promocionais com leitura rápida.',
        'Interface interativa de seleção de horário integrada ao atendimento direto.',
        'Design moderno focado em retenção e experiência mobile-first.'
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Mobile-First UI'],
      url: 'https://zacode-tech.github.io/ZacBarber/'
    },
    zacpoint: {
      tag: 'SISTEMA CORPORATIVO // RH & FOLHA DE PAGAMENTO',
      title: 'ZacPoint & ZacPoint Colaborador',
      problem:
        'Eliminar falhas manuais no controle de jornada de trabalho e acelerar o fechamento mensal de ponto e holerites em pequenas e médias empresas.',
      architecture: [
        'Módulo gestor (ZacPoint) + módulo operacional (ZacPoint Colaborador) sincronizados.',
        'Motor de cálculo automático de horas trabalhadas, atrasos, banco de horas e horas extras.',
        'Geração automatizada de contracheques/holerites completos em PDF prontos para impressão ou envio.'
      ],
      stack: ['Automação Corporativa', 'Motor de Cálculo RH', 'Geração de PDF', 'Android / Web'],
      url: '#contato'
    },
    zacgym: {
      tag: 'APLICATIVO ANDROID // VISÃO COMPUTACIONAL',
      title: 'ZacGym — Treino com Pose Detection',
      problem:
        'Oferecer acompanhamento técnico de execução de exercícios de musculação usando apenas a câmera do smartphone.',
      architecture: [
        'Pipeline de câmera de baixa latência construído com Android CameraX.',
        'Detecção de pontos articulares em tempo real via Google ML Kit Pose Detection.',
        'Calibração proporcional ao biotipo do usuário para contagem automática de repetições e validação de amplitude.'
      ],
      stack: ['Kotlin', 'Android Studio', 'CameraX', 'Google ML Kit', 'Computer Vision'],
      url: '#contato'
    },
    zaclens: {
      tag: 'APLICATIVO ANDROID // AUTOMAÇÃO DE VAREJO',
      title: 'ZacLens — Reconhecimento Visual de Produtos',
      problem:
        'Resolver a demora na identificação de itens sem código de barras ou etiquetas danificadas no balcão e estoque.',
      architecture: [
        'Captura rápida via câmera mobile com classificação visual assistida.',
        'Fluxo pensado para reduzir filas no atendimento e agilizar conferências de mercadorias.'
      ],
      stack: ['Android', 'Visão Computacional', 'Automação Comercial'],
      url: '#contato'
    },
    zacvolei: {
      tag: 'GOOGLE PLAY // ZACCODE TECH',
      title: 'ZacVôlei — Placar & Gestão de Partidas',
      problem:
        'Organizar partidas amadoras e torneios de vôlei com controle claro de pontuação, sets, rodízio e divisão equilibrada de times.',
      architecture: [
        'Desenvolvido em Flutter/Dart com interface de alto contraste para leitura rápida em quadra.',
        'Algoritmo de sorteio equilibrado de equipes e rastreamento automático de rotação de jogadores.',
        'Publicado na Google Play Store sob a conta de desenvolvedor ZacCode tech.'
      ],
      stack: ['Flutter', 'Dart', 'Google Play Console', 'State Management'],
      url: '#contato'
    }
  };

  const openModal = (key) => {
    const data = projectData[key];
    if (!data) return;

    tagEl.textContent = data.tag;
    titleEl.textContent = data.title;
    problemEl.textContent = data.problem;

    archListEl.innerHTML = data.architecture.map((item) => `<li>${item}</li>`).join('');
    stackEl.innerHTML = data.stack.map((tech) => `<span>${tech}</span>`).join('');

    if (data.url.startsWith('http')) {
      liveLinkEl.href = data.url;
      liveLinkEl.target = '_blank';
      liveLinkEl.textContent = 'Abrir Projeto Online ↗';
    } else {
      liveLinkEl.href = data.url;
      liveLinkEl.removeAttribute('target');
      liveLinkEl.textContent = 'Solicitar Demonstração';
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  };

  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('.inspect-btn').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.project));
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (closeSecondary) closeSecondary.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
}

/* --------------------------------------------------------------------------
   4. CENA 3D INTERATIVA EM THREE.JS
   -------------------------------------------------------------------------- */
function initThreeJsHero() {
  const canvas = document.getElementById('webgl-hero-canvas');
  if (!canvas || typeof window.THREE === 'undefined') return;

  const THREE = window.THREE;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 7.5);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const coreGroup = new THREE.Group();
  coreGroup.position.set(window.innerWidth < 980 ? 0 : 2.1, 0.1, 0);
  scene.add(coreGroup);

  const icoGeo = new THREE.IcosahedronGeometry(1.65, 1);
  const icoMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    wireframe: true,
    transparent: true,
    opacity: 0.24
  });
  const icoMesh = new THREE.Mesh(icoGeo, icoMat);
  coreGroup.add(icoMesh);

  const ringGeo = new THREE.TorusGeometry(2.25, 0.012, 16, 100);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x10b981,
    transparent: true,
    opacity: 0.32
  });
  const ringMesh = new THREE.Mesh(ringGeo, ringMat);
  ringMesh.rotation.x = Math.PI / 2.6;
  coreGroup.add(ringMesh);

  const particlesCount = 200;
  const positions = new Float32Array(particlesCount * 3);
  for (let i = 0; i < particlesCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 15;
    positions[i + 1] = (Math.random() - 0.5) * 10;
    positions[i + 2] = (Math.random() - 0.5) * 8;
  }

  const particlesGeo = new THREE.BufferGeometry();
  particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particlesMat = new THREE.PointsMaterial({
    color: 0x38bdf8,
    size: 0.032,
    transparent: true,
    opacity: 0.55
  });
  const particlesMesh = new THREE.Points(particlesGeo, particlesMat);
  scene.add(particlesMesh);

  let mouseX = 0;
  let mouseY = 0;
  window.addEventListener(
    'mousemove',
    (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    },
    { passive: true }
  );

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    coreGroup.position.x = window.innerWidth < 980 ? 0 : 2.1;
  });

  const clock = new THREE.Clock();
  const animate = () => {
    const elapsed = clock.getElapsedTime();
    const scrollProgress = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));

    icoMesh.rotation.y = elapsed * 0.22 + mouseX * 0.45 + scrollProgress * 2.4;
    icoMesh.rotation.x = elapsed * 0.14 - mouseY * 0.35;
    ringMesh.rotation.z = elapsed * 0.18;

    const scale = 1 + scrollProgress * 0.3;
    coreGroup.scale.set(scale, scale, scale);
    particlesMesh.rotation.y = elapsed * 0.03;

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  };

  animate();
}

/* --------------------------------------------------------------------------
   GSAP + SCROLLTRIGGER
   -------------------------------------------------------------------------- */
function initGsapEnhancements() {
  if (typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') return;

  window.gsap.registerPlugin(window.ScrollTrigger);

  window.gsap.utils.toArray('.case-card').forEach((card, i) => {
    window.gsap.from(card, {
      opacity: 0,
      y: 24,
      duration: 0.65,
      delay: i * 0.07,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#projetos-vendidos',
        start: 'top 80%',
        once: true
      }
    });
  });
}

/* ==========================================================================
   [EXTRA-01] DICA: Aura e anel magnético que seguem o cursor no desktop.
   Para remover, apague esta função initCustomCursorAura().
   ========================================================================== */
function initCustomCursorAura() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  const aura = document.getElementById('cursor-aura');
  const ring = document.getElementById('cursor-ring');
  if (!aura || !ring) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    aura.style.opacity = '1';
    ring.style.opacity = '1';
    aura.style.left = `${mouseX}px`;
    aura.style.top = `${mouseY}px`;
  });

  document.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('mouseenter', () => ring.classList.add('is-hovering'));
    el.addEventListener('mouseleave', () => ring.classList.remove('is-hovering'));
  });

  const renderCursor = () => {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
    requestAnimationFrame(renderCursor);
  };
  renderCursor();
}

/* ==========================================================================
   [EXTRA-02] DICA: Contadores numéricos animados nos KPIs.
   Para remover, apague esta função initMetricCounters().
   ========================================================================== */
function initMetricCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count || '0', 10);
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        let current = 0;

        const step = () => {
          current++;
          el.textContent = `${prefix}${current}${suffix}`;
          if (current < target) {
            setTimeout(step, 110);
          }
        };
        step();
        observer.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   [EXTRA-03] DICA: Terminal Interativo de Diagnóstico Técnico.
   Para remover, apague esta função initDiagnosticTerminal().
   ========================================================================== */
function initDiagnosticTerminal() {
  const outputEl = document.getElementById('terminal-output');
  const buttons = document.querySelectorAll('.cmd-btn');
  if (!outputEl || !buttons.length) return;

  const responses = {
    whoami:
      '$ whoami\n> Isac Gonçalves da Silva | 23 Anos | Nova Iguaçu - RJ\n> Formação: Análise e Desenvolvimento de Sistemas (UVA)\n> Atuação: Fundador ZaCode tech • Suporte TI, CPD & Full-Stack',
    cpd:
      '$ cpd --status\n> [OK] Suporte Técnico N1/N2, Hardware & Redes Locais (LAN/Wi-Fi)\n> [OK] Operação de CPD, Emissão de DANFe, PDV & Auditoria de Estoque\n> [OK] Automação de rotinas administrativas com Python & Excel Avançado',
    apps:
      '$ apps --build\n> [LIVE] 5 Sites Comerciais Vendidos (Rogério Móveis, Doce Elena, Team Lobo, Thayna Cobo, ZacBarber)\n> [APP]  ZacPoint & Colaborador (Ponto eletrônico + Holerite PDF)\n> [APP]  ZacGym (Kotlin + CameraX + ML Kit Pose) | ZacVôlei (Google Play)',
    contato:
      '$ contato --rh\n> WhatsApp: (21) 98281-4880\n> E-mail:   isacgoncalves2022@gmail.com\n> Status:   Disponível para entrevistas técnicas e novos projetos'
  };

  const runCommand = (cmd) => {
    buttons.forEach((b) => b.classList.toggle('active', b.dataset.cmd === cmd));
    outputEl.textContent = responses[cmd] || responses.whoami;
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => runCommand(btn.dataset.cmd));
  });

  runCommand('whoami');
}

/* ==========================================================================
   [EXTRA-05] DICA: Reação cinética de inclinação sutil ao rolar rápido.
   Para remover, apague esta função initScrollVelocityReaction().
   ========================================================================== */
function initScrollVelocityReaction() {
  const cards = document.querySelectorAll('.velocity-card');
  if (!cards.length) return;

  let lastScrollY = window.scrollY;
  let resetTimer = null;

  window.addEventListener(
    'scroll',
    () => {
      const currentY = window.scrollY;
      const delta = Math.max(-18, Math.min(18, currentY - lastScrollY));
      lastScrollY = currentY;

      const skew = (delta * 0.08).toFixed(2);
      cards.forEach((card) => {
        card.style.transform = `skewX(${skew}deg)`;
      });

      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        cards.forEach((card) => {
          card.style.transform = 'skewX(0deg)';
        });
      }, 140);
    },
    { passive: true }
  );
}
