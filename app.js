(function () {
  const ICONS = {
    medal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M3 12h18m-3.6-6.4-12.8 12.8m12.8 0L5.6 5.6"/></svg>',
    rocket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2a9.96 9.96 0 0 0-8.5 15.17L2 22l4.98-1.48A9.97 9.97 0 1 0 12.04 2Zm5.82 14.12c-.25.7-1.45 1.34-2 1.42-.5.08-1.15.12-1.86-.1-.43-.14-.98-.32-1.69-.62-2.97-1.28-4.9-4.3-5.05-4.5-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.6.84 2.06.92 2.21.07.15.12.33.02.53-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.77 1.27 1.66 2.06 1.14 1.02 2.1 1.33 2.4 1.48.3.15.47.12.64-.07.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.35.07.12.07.72-.18 1.42Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>'
  };

  const TECH_STACK = ['React', 'Vite', 'HTML5', 'CSS3', 'JavaScript', 'Supabase', 'PHP', 'Python', 'Dart', 'Android', 'Cloudflare Pages', 'Gemini AI'];

  const PROJECT_CATEGORY = {
    p1: 'apps',
    p2: 'edu',
    p3: 'edu',
    p4: 'web'
  };

  const UI_COPY = {
    ar: {
      eyebrowSuffix: ' · متاح لمشاريع جديدة',
      badgeBottom: 'الطالب المثالي ٢٠٢٦/٢٠٢٧',
      stackHeading: 'التقنيات والأدوات اللي بشتغل بيها',
      filters: [
        { key: 'all', label: 'الكل' },
        { key: 'edu', label: 'منصات تعليمية' },
        { key: 'apps', label: 'تطبيقات وأدوات' },
        { key: 'web', label: 'مواقع شركات' }
      ],
      previewBtn: 'معاينة سريعة',
      zoomLabel: 'تكبير',
      copied: 'تم النسخ: ',
      toTop: 'للأعلى',
      formTitle: 'ابعت فكرة مشروعك فوراً',
      formSub: 'املأ البيانات وهيفتحلك واتساب برسالة جاهزة ومرتبة.',
      labelName: 'الاسم',
      placeholderName: 'مثال: أحمد محمد',
      labelType: 'نوع المشروع',
      types: ['منصة تعليمية', 'موقع شخصي أو شركة', 'تطبيق موبايل', 'أداة رقمية / استشارة'],
      labelIdea: 'تفاصيل بسيطة عن الفكرة',
      placeholderIdea: 'اكتب فكرتك أو سؤالك هنا...',
      formSubmit: 'إرسال عبر واتساب',
      copyAria: 'نسخ'
    },
    en: {
      eyebrowSuffix: ' · Open for new projects',
      badgeBottom: 'Ideal Student 2026/2027',
      stackHeading: 'Tech stack & tools I work with',
      filters: [
        { key: 'all', label: 'All' },
        { key: 'edu', label: 'Education' },
        { key: 'apps', label: 'Apps & Tools' },
        { key: 'web', label: 'Company Sites' }
      ],
      previewBtn: 'Quick Preview',
      zoomLabel: 'Zoom',
      copied: 'Copied: ',
      toTop: 'Top',
      formTitle: 'Send your project idea',
      formSub: 'Fill this out and WhatsApp will open with a neat pre-filled message.',
      labelName: 'Name',
      placeholderName: 'e.g. Ahmed Mohamed',
      labelType: 'Project Type',
      types: ['Learning platform', 'Personal or company website', 'Mobile app', 'Digital tool / consultation'],
      labelIdea: 'Brief project details',
      placeholderIdea: 'Describe your idea or question...',
      formSubmit: 'Send on WhatsApp',
      copyAria: 'Copy'
    }
  };

  let rawData = null;
  let lang = 'ar';
  let activeFilter = 'all';
  let certIndex = 0;

  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function getLocaleData() {
    if (lang === 'en' && rawData.en) return rawData.en;
    return rawData;
  }

  function render() {
    const d = getLocaleData();
    const ui = UI_COPY[lang];

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = d.meta?.title || d.header.brandName;
    $('langToggle').textContent = lang === 'ar' ? 'EN' : 'عربي';

    $('brandMark').textContent = d.header.brandMark;
    $('brandName').textContent = d.header.brandName;
    $('headerCta').textContent = d.header.cta;

    document.querySelector('[data-nav="about"]').textContent = d.nav.about;
    document.querySelector('[data-nav="projects"]').textContent = d.nav.projects;
    document.querySelector('[data-nav="achievements"]').textContent = d.nav.achievements;
    document.querySelector('[data-nav="certificates"]').textContent = d.nav.certificates;
    document.querySelector('[data-nav="contact"]').textContent = d.nav.contact;

    $('heroEyebrow').textContent = d.hero.eyebrow + ui.eyebrowSuffix;
    $('heroName').textContent = d.hero.name;
    $('heroRole').textContent = d.hero.role;
    $('heroLead').textContent = d.hero.lead;
    $('heroCtaPrimary').querySelector('span').textContent = d.hero.ctaPrimary;
    $('heroCtaSecondary').textContent = d.hero.ctaSecondary;
    $('heroPortrait').alt = d.hero.portraitAlt || d.hero.name;
    $('badgeBottomText').textContent = ui.badgeBottom;

    // Stats
    const stats = d.stats?.items || [];
    $('heroStats').innerHTML = stats.map(s => `
      <div class="stat-card">
        <span class="stat-value">${s.value}+</span>
        <span class="stat-label">${s.label}</span>
      </div>
    `).join('');

    // About
    $('aboutKicker').textContent = d.about.kicker;
    $('aboutTitle').textContent = d.about.title;
    $('aboutText').innerHTML = d.about.text;
    $('stackHeading').textContent = ui.stackHeading;
    $('stackList').innerHTML = TECH_STACK.map(t => `<span class="tech-pill">${t}</span>`).join('');

    const factIcons = [ICONS.pin, ICONS.building, ICONS.layers];
    $('aboutFacts').innerHTML = d.about.facts.map((f, i) => `
      <div class="card fact-card">
        <span class="fact-icon">${factIcons[i] || ICONS.layers}</span>
        <div>
          <span class="fact-label">${f.label}</span>
          <span class="fact-value"${f.ltr ? ' dir="ltr"' : ''}>${f.value}</span>
        </div>
      </div>
    `).join('');

    // Projects
    $('projectsKicker').textContent = d.projects.kicker;
    $('projectsTitle').textContent = d.projects.title;
    renderFilters();
    renderProjects();

    // Achievements
    $('achKicker').textContent = d.achievements.kicker;
    $('achTitle').textContent = d.achievements.title;
    $('achGrid').innerHTML = d.achievements.items.map(a => `
      <article class="card ach-card">
        <span class="ach-icon">${ICONS[a.icon] || ICONS.star}</span>
        <div class="ach-body"><p>${a.text}</p></div>
      </article>
    `).join('');

    // Certificates
    $('certKicker').textContent = d.certificates.kicker;
    $('certTitle').textContent = d.certificates.title;
    $('zoomHint').querySelector('span').textContent = ui.zoomLabel;
    $('certPrev').textContent = lang === 'ar' ? 'السابقة' : 'Previous';
    $('certNext').textContent = lang === 'ar' ? 'التالية' : 'Next';
    renderCertificates();

    // Contact
    $('contactKicker').textContent = d.contact.kicker;
    $('contactTitle').textContent = d.contact.title;
    $('contactSub').textContent = d.contact.sub;
    $('contactCards').innerHTML = d.contact.items.map(c => {
      const cls = c.icon === 'whatsapp' ? 'wa' : (c.icon === 'tiktok' ? 'tt' : '');
      return `
        <div class="card contact-card">
          <a class="contact-card-link" href="${c.href}" target="_blank" rel="noopener">
            <span class="contact-icon ${cls}">${ICONS[c.icon] || ICONS.mail}</span>
            <div style="min-width:0;">
              <span class="contact-label">${c.label}</span>
              <span class="contact-value"${c.ltr ? ' dir="ltr"' : ''}>${c.value}</span>
            </div>
          </a>
          <button class="copy-btn" type="button" data-copy="${c.value}" aria-label="${ui.copyAria}">
            ${ICONS.copy}
          </button>
        </div>
      `;
    }).join('');

    // Contact form
    $('formTitle').textContent = ui.formTitle;
    $('formSub').textContent = ui.formSub;
    $('labelName').textContent = ui.labelName;
    $('senderName').placeholder = ui.placeholderName;
    $('labelType').textContent = ui.labelType;
    $('projectType').innerHTML = ui.types.map(t => `<option value="${t}">${t}</option>`).join('');
    $('labelIdea').textContent = ui.labelIdea;
    $('projectIdea').placeholder = ui.placeholderIdea;
    $('formSubmit').querySelector('span').textContent = ui.formSubmit;

    // Footer
    $('footerCopy').textContent = d.footer.copyright;
    $('footerBrand').textContent = d.footer.brand;
    $('toTopBtn').querySelector('span').textContent = ui.toTop;
  }

  function renderFilters() {
    const ui = UI_COPY[lang];
    $('projectFilters').innerHTML = ui.filters.map(f => `
      <button type="button" class="filter-btn ${activeFilter === f.key ? 'active' : ''}" data-filter="${f.key}" role="tab" aria-selected="${activeFilter === f.key}">
        ${f.label}
      </button>
    `).join('');
  }

  function renderProjects() {
    const d = getLocaleData();
    const ui = UI_COPY[lang];
    const items = d.projects.items.filter(p => activeFilter === 'all' || PROJECT_CATEGORY[p.id] === activeFilter);

    $('projectsGrid').innerHTML = items.map(p => {
      const host = p.url.replace(/^https?:\/\//, '');
      return `
        <article class="card project-card">
          <div class="browser-frame">
            <div class="browser-bar">
              <div class="browser-dots" aria-hidden="true"><span></span><span></span><span></span></div>
              <span class="browser-url">${host}</span>
            </div>
            <div class="project-thumb-wrap">
              <img class="project-thumb" src="${p.thumb}" alt="${p.thumbAlt}" width="640" height="400">
            </div>
          </div>
          <div class="project-body">
            <div class="project-meta">
              <h3 class="project-title"${p.titleLtr ? ' dir="ltr"' : ''}>${p.title}</h3>
              <span class="tag-pill">${p.tag}</span>
            </div>
            <p class="project-desc">${p.desc}</p>
            <div class="chips">${p.chips.map(ch => `<span class="chip">${ch}</span>`).join('')}</div>
            <div class="project-actions">
              <a class="btn btn-primary btn-sm" href="${p.url}" target="_blank" rel="noopener">
                <span>${d.projects.linkLabel}</span>
                ${ICONS.external}
              </a>
              <button class="btn btn-ghost btn-sm" type="button" data-preview="${p.id}">${ui.previewBtn}</button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderCertificates() {
    const items = getLocaleData().certificates.items;
    if (certIndex >= items.length) certIndex = 0;
    if (certIndex < 0) certIndex = items.length - 1;
    const item = items[certIndex];

    $('certActiveImg').src = item.image;
    $('certActiveImg').alt = item.title;
    $('certCounter').textContent = `${String(certIndex + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
    $('certActiveTitle').textContent = item.title;
    $('certActiveDesc').textContent = item.desc;

    $('certThumbs').innerHTML = items.map((c, idx) => `
      <button type="button" class="cert-thumb-btn ${idx === certIndex ? 'active' : ''}" data-cert="${idx}" aria-label="${c.title} ${idx + 1}">
        <img src="${c.thumb}" alt="${c.title}">
      </button>
    `).join('');
  }

  function openProjectModal(id) {
    const d = getLocaleData();
    const p = d.projects.items.find(item => item.id === id);
    if (!p) return;
    $('modalImg').src = p.thumb;
    $('modalImg').alt = p.thumbAlt;
    $('modalTitle').textContent = p.title;
    $('modalTag').textContent = p.tag;
    $('modalDesc').textContent = p.desc;
    $('modalChips').innerHTML = p.chips.map(ch => `<span class="chip">${ch}</span>`).join('');
    $('modalVisit').href = p.url;
    $('modalVisit').textContent = d.projects.linkLabel;
    $('projectModal').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    $('projectModal').hidden = true;
    document.body.style.overflow = '';
  }

  function openLightbox(src, alt) {
    $('lightboxImg').src = src;
    $('lightboxImg').alt = alt || '';
    $('lightbox').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    $('lightbox').hidden = true;
    document.body.style.overflow = '';
  }

  function wireEvents() {
    $('langToggle').addEventListener('click', () => {
      lang = lang === 'ar' ? 'en' : 'ar';
      render();
    });

    const menuBtn = $('menuBtn');
    const nav = $('nav');
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuBtn.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open');
      menuBtn.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }));

    window.addEventListener('scroll', () => {
      $('header').classList.toggle('scrolled', window.scrollY > 18);
    }, { passive: true });

    $('projectFilters').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      activeFilter = btn.dataset.filter;
      renderFilters();
      renderProjects();
    });

    $('projectsGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-preview]');
      if (!btn) return;
      openProjectModal(btn.dataset.preview);
    });

    $('certPrev').addEventListener('click', () => {
      certIndex -= 1;
      renderCertificates();
    });
    $('certNext').addEventListener('click', () => {
      certIndex += 1;
      renderCertificates();
    });
    $('certThumbs').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cert]');
      if (!btn) return;
      certIndex = Number(btn.dataset.cert);
      renderCertificates();
    });
    $('certPreviewBtn').addEventListener('click', () => {
      const item = getLocaleData().certificates.items[certIndex];
      openLightbox(item.image, item.title);
    });

    $('contactCards').addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-copy]');
      if (!btn) return;
      const val = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(val);
        showToast(UI_COPY[lang].copied + val);
      } catch {
        showToast(val);
      }
    });

    $('waForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('senderName').value.trim();
      const type = $('projectType').value;
      const idea = $('projectIdea').value.trim();
      const text = lang === 'ar'
        ? `السلام عليكم محمود، أنا ${name}.\nنوع المشروع: ${type}\nالتفاصيل: ${idea}`
        : `Hi Mahmoud, I'm ${name}.\nProject type: ${type}\nDetails: ${idea}`;
      window.open(`https://wa.me/201128032033?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    });

    $('modalClose').addEventListener('click', closeProjectModal);
    $('projectModal').addEventListener('click', (e) => {
      if (e.target === $('projectModal')) closeProjectModal();
    });

    $('lightboxClose').addEventListener('click', closeLightbox);
    $('lightbox').addEventListener('click', (e) => {
      if (e.target === $('lightbox')) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeProjectModal();
        closeLightbox();
      }
    });

    // Subtle portrait tilt on desktop
    const tilt = $('portraitTilt');
    if (window.matchMedia('(pointer: fine)').matches && tilt) {
      tilt.addEventListener('mousemove', (e) => {
        const rect = tilt.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        tilt.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
      });
      tilt.addEventListener('mouseleave', () => {
        tilt.style.transform = '';
      });
    }

    // Reveal on scroll
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.02, rootMargin: '0px 0px -10px 0px' });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Ensure target section reveals immediately when jumped to via nav hash
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', () => {
        const id = link.getAttribute('href').slice(1);
        const sec = document.getElementById(id);
        if (sec) {
          sec.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
        }
      });
    });

    // Active section highlight
    const sections = ['about', 'projects', 'achievements', 'certificates', 'contact']
      .map(id => document.getElementById(id))
      .filter(Boolean);
    const navLinks = new Map(
      Array.from(document.querySelectorAll('#nav a')).map(a => [a.dataset.nav, a])
    );
    const spy = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(a => a.classList.remove('active'));
          const link = navLinks.get(entry.target.id);
          if (link) link.classList.add('active');
        }
      });
    }, { rootMargin: '-40% 0px -50% 0px' });
    sections.forEach(sec => spy.observe(sec));
  }

  async function init() {
    try {
      const res = await fetch('content.json');
      rawData = await res.json();
      render();
      wireEvents();
    } catch (err) {
      console.error('Failed to load content.json', err);
    }
  }

  init();
})();
