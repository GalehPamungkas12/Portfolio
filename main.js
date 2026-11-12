/**
 * ==============================================================================
 * GALEH PAMUNGKAS - PORTFOLIO
 * Multi-cursor build effect + scroll otomatis ke bawah
 * ==============================================================================
 */

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const pad = n => String(n).padStart(2, '0');
const wait = ms => new Promise(r => setTimeout(r, ms));

/* ========== DATASETS ========== */
const services = [
  {
    icon: 'fa-code',
    title: 'Web Development',
    desc: 'Website responsif, cepat, dan terstruktur dengan Laravel 12, PHP, & modern JavaScript. Arsitektur modular dan scalable.',
    tag: 'Laravel 12'
  },
  {
    icon: 'fa-palette',
    title: 'UI/UX & Frontend Craft',
    desc: 'Antarmuka intuitif dengan detail visual mikro yang terasa tepat, berbasis React.js, Tailwind, dan transisi 60fps.',
    tag: 'React.js'
  },
  {
    icon: 'fa-brands fa-android',
    title: 'Mobile Development',
    desc: 'Aplikasi mobile lintas platform dari konsep hingga siap rilis untuk iOS dan Android menggunakan Flutter dan Dart.',
    tag: 'Flutter'
  },
  {
    icon: 'fa-database',
    title: 'Backend Systems & API',
    desc: 'Perancangan arsitektur database MySQL yang optimal, API berkinerja tinggi, otentikasi aman, dan query efisien.',
    tag: 'MySQL'
  },
  {
    icon: 'fa-terminal',
    title: 'Python & Automation',
    desc: 'Scripting otomatisasi data, scraping, dan integrasi sistem berbasis Python untuk efisiensi workflow bisnis.',
    tag: 'Python'
  },
  {
    icon: 'fa-layer-group',
    title: 'Full Product Lifecycle',
    desc: 'Mendampingi dari tahap ideation, perancangan prototipe, MVP development, pengujian, hingga rilis produksi.',
    tag: 'Fullstack'
  }
];

const tools = [
  'Laravel 12', 'React.js', 'PHP 8.3', 'MySQL', 'Python',
  'JavaScript', 'Flutter', 'Dart', 'Tailwind CSS',
  'REST API', 'Git & GitHub', 'Postman', 'Docker', 'Linux'
];

const projects = [
  {
    id: 1,
    title: 'The Habibie Center',
    category: 'fullstack',
    categoryLabel: 'Company Profile · CMS',
    desc: 'Company profile full stack berbasis Laravel 12: pengelolaan konten dinamis, agenda riset publik, publikasi ilmiah, dan arsip media.',
    tags: ['Laravel 12', 'CMS', 'Publications', 'MySQL'],
    image: 'img/ss_thc.png'
  },
  {
    id: 2,
    title: 'Enterprise Inventory System',
    category: 'dashboard',
    categoryLabel: 'Enterprise Dashboard',
    desc: 'Sistem inventaris Laravel 12: pelacakan stok real-time, sistem peminjaman aset kantor, notifikasi email otomatis, dan export laporan.',
    tags: ['Laravel 12', 'Email Automation', 'Reports', 'Stock'],
    image: 'img/ss_inventory.png'
  },
  {
    id: 3,
    title: 'Smart Attendance System',
    category: 'dashboard',
    categoryLabel: 'HR & Management',
    desc: 'Sistem absensi karyawan otomatis terintegrasi portal HR. Menampilkan laporan kehadiran, validasi geo-lokasi, dan analitik bulanan.',
    tags: ['Attendance', 'HR Portal', 'Reports', 'Security'],
    image: 'img/ss_portal.png'
  },
  {
    id: 4,
    title: 'Web Jual Peternakan Hewan',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce Platform',
    desc: 'Platform e-commerce peternakan: katalog spesifikasi hewan, kalkulator estimasi bobot, detail kesehatan, dan pemesanan online.',
    tags: ['Katalog', 'Pemesanan', 'Peternakan', 'Cart Flow'],
    image: 'img/domba.png'
  },
  {
    id: 5,
    title: 'Kingdom Cake Bakery',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce Storefront',
    desc: 'Solusi e-commerce toko kue dengan integrasi pembayaran instan, katalog pesanan kustom, dan pelacakan pesanan real-time.',
    tags: ['E-Commerce', 'Payment', 'Order Tracking', 'Storefront'],
    image: 'img/ss kue.png'
  },
  {
    id: 6,
    title: 'Luxe Hotel Booking',
    category: 'ecommerce',
    categoryLabel: 'Web App & Booking',
    desc: 'Platform pemesanan hotel modern dengan filter pencarian interaktif, kalender ketersediaan kamar, dan reservasi instan yang aman.',
    tags: ['Search', 'Booking Engine', 'Payment', 'Filters'],
    image: 'img/ss hotel.png'
  },
  {
    id: 7,
    title: 'Kedai Kopi Digital Order',
    category: 'dashboard',
    categoryLabel: 'POS & Ordering',
    desc: 'Sistem pemesanan digital untuk coffee shop yang merampingkan proses order kasir, koordinasi barista, dan audit bahan baku.',
    tags: ['Ordering', 'Inventory', 'POS Flow', 'Realtime'],
    image: 'img/kedai koi.png'
  },
  {
    id: 8,
    title: 'Pondok Pesantren Portal',
    category: 'fullstack',
    categoryLabel: 'Management System',
    desc: 'Sistem manajemen terintegrasi pondok pesantren: database santri, pencatatan kegiatan santri, dan galeri publik.',
    tags: ['Records', 'Activities', 'Gallery', 'CMS'],
    image: 'img/pondok3.png'
  }
];

const certs = [
  {
    title: 'Python Programming Certification',
    issuer: 'Python · Certified Course',
    badge: 'PY',
    file: 'img/sertifikat python.pdf'
  },
  {
    title: 'BNSP – Program Analyst Certification',
    issuer: 'BNSP · Professional Competency',
    badge: 'BNSP',
    file: 'img/certificate_bnsp_analis_program.pdf'
  }
];

/* ========== RENDER INITIAL CONTENT ========== */
function initContent() {
  const serviceGrid = $('#serviceGrid');
  if (serviceGrid) {
    serviceGrid.innerHTML = services.map((s, i) => `
      <article class="service-card d">
        <div class="service-card-top">
          <span class="service-number">${pad(i + 1)}</span>
          <div class="service-icon-box">
            <i class="fa-solid ${s.icon}"></i>
          </div>
        </div>
        <div>
          <h3>${s.title}</h3>
          <p>${s.desc}</p>
        </div>
        <div class="service-card-bottom">
          <span class="service-action-link">Discuss project <i class="fa-solid fa-arrow-right"></i></span>
          <span class="service-number">${s.tag}</span>
        </div>
      </article>
    `).join('');
  }

  const toolList = $('#toolList');
  if (toolList) {
    toolList.innerHTML = tools.map(t => `<span class="tool-badge">${t}</span>`).join('');
  }

  // Render awal: kartu proyek masih kosong (.d) dan dibangun oleh kursor
  renderProjects('all', false);

  const certList = $('#certList');
  if (certList) {
    certList.innerHTML = certs.map((c, i) => `
      <a href="${c.file}" target="_blank" rel="noopener noreferrer" class="certificate-card d">
        <span class="certificate-no">${pad(i + 1)}</span>
        <span class="certificate-badge">${c.badge}</span>
        <div>
          <small>${c.issuer}</small>
          <h3>${c.title}</h3>
        </div>
        <i class="fa-solid fa-arrow-up-right-from-square"></i>
      </a>
    `).join('');
  }
}

// instant = true: kartu langsung tampil (dipakai saat filter diklik, karena kartu baru
// tidak terdaftar di kursor dan kalau tidak langsung tampil akan tetap tersembunyi)
function renderProjects(cat, instant) {
  const projectList = $('#projectList');
  if (!projectList) return;

  const filtered = cat === 'all' ? projects : projects.filter(p => p.category === cat);

  projectList.innerHTML = filtered.map(p => `
    <article class="project-card d ${instant ? 'done' : ''}">
      <div class="project-visual-wrapper">
        <div class="project-window-bar">
          <div class="window-dots">
            <span></span><span></span><span></span>
          </div>
          <span class="window-title">gp-project-${p.id}.local</span>
        </div>
        <div class="project-visual">
          <img src="${p.image}" alt="${p.title}" loading="lazy" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80'" />
        </div>
      </div>
      <div class="project-info">
        <div class="project-meta">
          <span class="cat-badge">${p.categoryLabel}</span>
          <span>${pad(p.id)}/${pad(projects.length)}</span>
        </div>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="project-tags">
          ${p.tags.map(t => `<span>${t}</span>`).join('')}
        </div>
        <div class="project-links">
          <a href="#contact">View case study <i class="fa-solid fa-arrow-right"></i></a>
        </div>
      </div>
    </article>
  `).join('');
}

function setupProjectFilters() {
  const filterBtns = $$('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.filter, true);
      window.dispatchEvent(new Event('resize'));
    });
  });
}

/* ========== UI INTERACTIONS ========== */
function setupUI() {
  const nav = $('#nav');
  const menuBtn = $('#menuBtn');
  if (menuBtn && nav) {
    menuBtn.onclick = () => {
      const open = nav.classList.toggle('open');
      menuBtn.innerHTML = `<i class="fa-solid ${open ? 'fa-xmark' : 'fa-bars'}"></i>`;
    };

    $$('#nav a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open');
      menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }));
  }

  const ids = ['home', 'about', 'services', 'projects', 'certificates', 'contact'];
  const links = $$('#nav .nav-link');
  const onScroll = () => {
    const scrollPos = window.scrollY + 160;
    let cur = 'home';
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollPos) cur = id;
    });
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + cur));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const roles = ['Experiences', 'Interfaces', 'Scalable Systems', 'Modern Web Apps'];
  let ri = 0;
  const roleEl = $('#roleText');
  if (roleEl) {
    setInterval(() => {
      ri = (ri + 1) % roles.length;
      roleEl.style.opacity = '0';
      roleEl.style.transform = 'translateY(6px)';
      setTimeout(() => {
        roleEl.textContent = roles[ri];
        roleEl.style.opacity = '1';
        roleEl.style.transform = 'translateY(0)';
      }, 200);
    }, 2600);
  }

  const copyBtn = $('#emailCopyBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText('galehpamungkas145@gmail.com').then(() => {
        showToast('✓ Email berhasil disalin!');
        const badge = $('#copyBadge');
        if (badge) {
          badge.innerHTML = 'Copied! <i class="fa-solid fa-check"></i>';
          badge.style.color = '#34d399';
          setTimeout(() => {
            badge.innerHTML = 'Copy <i class="fa-regular fa-copy"></i>';
            badge.style.color = 'var(--accent)';
          }, 2400);
        }
      });
    });
  }

  const contactForm = $('#contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const d = new FormData(contactForm);
      const name = d.get('name');
      const email = d.get('email');
      const msg = d.get('message');
      const subject = encodeURIComponent(`Project inquiry from ${name}`);
      const body = encodeURIComponent(`${msg}\n\nFrom: ${name} (${email})`);
      showToast('Membuka email client...');
      window.location.href = `mailto:galehpamungkas145@gmail.com?subject=${subject}&body=${body}`;
    });
  }
}

function showToast(msg) {
  const container = $('#toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}

function animateCounter(el) {
  const target = +el.dataset.target;
  if (!target) return;
  let count = 0;
  const step = Math.max(30, Math.floor(700 / target));
  const timer = setInterval(() => {
    count++;
    el.textContent = count;
    if (count >= target) {
      clearInterval(timer);
      el.textContent = target;
    }
  }, step);
}

/* ==============================================================================
   MULTI-CURSOR CANVAS + SCROLL OTOMATIS
   ============================================================================== */
function initSwarm() {
  const layer = $('#cursorLayer');
  if (!layer) return;

  // Selalu mulai dari paling atas (instant, karena CSS memakai scroll-behavior: smooth)
  history.scrollRestoration = 'manual';
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

  const sizeLayer = () => {
    layer.style.height = document.documentElement.scrollHeight + 'px';
  };
  sizeLayer();
  window.addEventListener('resize', sizeLayer, { passive: true });
  window.addEventListener('load', sizeLayer);

  const COLORS = ['#e07a4f', '#d9a441', '#7fa88f', '#6f9bbf', '#b58aa5', '#e5a93b'];
  let skipped = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Semua elemen yang dibangun kursor, diurutkan dari atas ke bawah halaman
  const allElements = [...document.querySelectorAll('.d')];
  allElements.sort((a, b) =>
    (a.getBoundingClientRect().top + window.scrollY) - (b.getBoundingClientRect().top + window.scrollY)
  );

  const revealAll = () => {
    allElements.forEach(el => el.classList.add('done'));
    window.swarmDone = true;
  };

  // Jaring pengaman jangka panjang kalau ada elemen yang tidak pernah terjangkau
  setTimeout(revealAll, 150000);

  const claimed = new Set();

  const pool = COLORS.map(color => {
    const cur = document.createElement('div');
    cur.className = 'd-cursor';
    cur.style.setProperty('--k', color);
    cur.innerHTML = `
      <svg viewBox="0 0 24 24">
        <path d="M4.5 3.5l14 8.5-6.5 1.8-2 6.2-5.5-16.5z"/>
      </svg>
    `;

    const sel = document.createElement('div');
    sel.className = 'd-sel';
    sel.style.setProperty('--k', color);
    sel.innerHTML = `
      <b></b><b></b><b></b><b></b>
      <span class="sel-dim"></span>
    `;

    layer.append(sel, cur);
    cur.style.transform = `translate(${Math.random() * (window.innerWidth - 80) + 40}px, 60px)`;

    return { cur, sel, busy: false, idle: false, color };
  });

  const finishAll = () => {
    skipped = true;
    revealAll();
    pool.forEach(p => {
      p.cur.style.opacity = '0';
      p.sel.style.opacity = '0';
    });
  };

  if (skipped) return finishAll();

  const inView = el => {
    const r = el.getBoundingClientRect();
    if (r.width < 10 || r.height < 10) {
      el.classList.add('done');
      return false;
    }
    // Sudah terlewat di atas layar: langsung tampil
    if (r.bottom < -40) {
      el.classList.add('done');
      return false;
    }
    return r.top < window.innerHeight * 0.95 && r.bottom > -40;
  };

  const nextVisible = () =>
    allElements.find(el => !claimed.has(el) && !el.classList.contains('done') && inView(el));

  const isFinished = () => allElements.every(el => el.classList.contains('done'));

  function reveal(el) {
    el.classList.add('done');
    const cnt = el.querySelector('.counter');
    if (cnt && !cnt.classList.contains('counted')) {
      cnt.classList.add('counted');
      animateCounter(cnt);
    }
  }

  function createRipple(x, y, color) {
    const rip = document.createElement('div');
    rip.className = 'cursor-ripple';
    rip.style.setProperty('--k', color);
    rip.style.left = `${x}px`;
    rip.style.top = `${y}px`;
    layer.appendChild(rip);
    setTimeout(() => rip.remove(), 480);
  }

  async function work(p, el) {
    const getBounds = () => {
      const q = el.getBoundingClientRect();
      const l = Math.max(10, q.left);
      const r = Math.max(l + 18, Math.min(window.innerWidth - 12, q.right));
      return {
        l,
        r,
        t: q.top + window.scrollY,
        b: q.bottom + window.scrollY,
        w: r - l,
        h: Math.max(18, q.height)
      };
    };

    let b = getBounds();

    // Elemen dekoratif atau yang lebih tinggi dari layar tidak di-drag, cukup di-klik
    const instant = el.getAttribute('aria-hidden') === 'true' || b.h > window.innerHeight * 0.9;

    // 1. Kursor ke pojok kiri atas elemen
    p.cur.style.transform = `translate(${b.l}px, ${b.t}px)`;
    await wait(instant ? 160 : 220);

    if (instant) {
      createRipple(b.l, b.t, p.color);
      reveal(el);
      await wait(120);
      return;
    }

    // 2. Drag kotak seleksi sampai pojok kanan bawah
    b = getBounds();
    p.sel.style.transition = 'none';
    Object.assign(p.sel.style, {
      opacity: '1',
      width: '0px',
      height: '0px',
      transform: `translate(${b.l}px, ${b.t}px)`
    });
    void p.sel.offsetWidth;

    p.sel.style.transition = 'width 0.24s ease, height 0.24s ease, opacity 0.2s ease';
    p.cur.classList.add('click');

    const dim = p.sel.querySelector('.sel-dim');
    if (dim) dim.textContent = `${Math.round(b.w)} × ${Math.round(b.h)}`;

    Object.assign(p.sel.style, {
      width: `${b.w}px`,
      height: `${b.h}px`
    });

    p.cur.style.transform = `translate(${b.r}px, ${b.b}px)`;
    await wait(240);

    // 3. Klik: elemen muncul
    createRipple(b.r, b.b, p.color);
    p.cur.classList.remove('click');
    reveal(el);

    await wait(140);
    p.sel.style.opacity = '0';
  }

  async function runCursor(p) {
    if (p.busy || skipped) return;
    if (!nextVisible()) {
      if (!p.idle && !isFinished()) setIdle(p);
      return;
    }

    p.busy = true;
    p.idle = false;
    p.cur.classList.remove('idle');
    p.cur.style.opacity = '1';

    let el;
    while (!skipped && (el = nextVisible())) {
      claimed.add(el);
      await work(p, el);
    }

    p.busy = false;
    if (isFinished()) {
      window.swarmDone = true;
      p.cur.style.opacity = '0';
    } else {
      setIdle(p);
    }
  }

  const dispatch = () => {
    if (skipped) return;
    pool.forEach((p, i) => {
      if (!p.busy) setTimeout(() => runCursor(p), i * 75);
    });
  };

  // Kursor yang tidak punya kerjaan muter-muter di layar
  let spinning = false;
  const spin = time => {
    if (isFinished()) {
      window.swarmDone = true;
      pool.forEach(p => {
        p.idle = false;
        p.cur.style.opacity = '0';
        p.sel.style.opacity = '0';
      });
      spinning = false;
      return;
    }

    let active = false;
    pool.forEach((p, i) => {
      if (!p.idle) return;
      active = true;
      const speed = 0.5 + i * 0.1;
      const angle = (time / 1000) * speed * (i % 2 ? -1 : 1) + i * 1.05;
      const x = window.innerWidth * (0.5 + (0.18 + i * 0.035) * Math.cos(angle));
      const y = window.scrollY + window.innerHeight * (0.5 + (0.14 + i * 0.02) * Math.sin(angle));
      p.cur.style.transform = `translate(${x}px, ${y}px)`;
    });

    if (active) requestAnimationFrame(spin);
    else spinning = false;
  };

  const setIdle = p => {
    p.idle = true;
    p.cur.classList.add('idle');
    p.cur.style.opacity = '0.85';
    if (!spinning) {
      spinning = true;
      requestAnimationFrame(spin);
    }
  };

  let scrollThrottle = 0;
  window.addEventListener('scroll', () => {
    if (!scrollThrottle) {
      scrollThrottle = setTimeout(() => {
        scrollThrottle = 0;
        dispatch();
      }, 60);
    }
  }, { passive: true });

  // ==============================================================================
  // SCROLL OTOMATIS KE BAWAH
  // Berhenti begitu pengguna menyentuh halaman (scroll, sentuh, klik, keyboard).
  // ==============================================================================
  const FREE_SPEED = 130;  // px/detik saat tidak ada kursor yang sedang membangun
  const BUSY_SPEED = 55;   // px/detik saat kursor sedang membangun, biar tidak ketinggalan
  let autoScroll = true;
  let scrollPos = 0;
  let lastTime = 0;
  let lastDispatch = 0;

  const stopAutoScroll = () => { autoScroll = false; };
  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(ev => {
    window.addEventListener(ev, stopAutoScroll, { passive: true });
  });

  function finishAtBottom() {
    // Beri waktu kursor menyelesaikan sisa elemen di bagian bawah, lalu tampilkan sisanya
    let tries = 0;
    const iv = setInterval(() => {
      dispatch();
      tries++;
      if (isFinished() || tries > 20) {
        clearInterval(iv);
        if (!isFinished()) revealAll();
      }
    }, 400);
  }

  function autoStep(timestamp) {
    if (!autoScroll) return;

    if (!lastTime) lastTime = timestamp;
    const dt = Math.min(50, timestamp - lastTime);
    lastTime = timestamp;

    const working = pool.some(p => p.busy);
    scrollPos += ((working ? BUSY_SPEED : FREE_SPEED) * dt) / 1000;

    // behavior 'instant' wajib: CSS html { scroll-behavior: smooth } akan membuat
    // scrollTo biasa dianimasikan ulang tiap frame sehingga scroll macet/patah-patah.
    window.scrollTo({ top: scrollPos, left: 0, behavior: 'instant' });

    if (timestamp - lastDispatch > 160) {
      lastDispatch = timestamp;
      dispatch();
    }

    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 10;
    if (atBottom) {
      autoScroll = false;
      finishAtBottom();
      return;
    }

    requestAnimationFrame(autoStep);
  }

  // Scroll otomatis jalan lebih dulu, kursor mulai membangun sesaat sesudahnya
  setTimeout(() => {
    scrollPos = window.scrollY;
    requestAnimationFrame(autoStep);
  }, 120);

  setTimeout(dispatch, 260);
}

/* ========== BOOT ========== */
function boot() {
  initContent();
  setupProjectFilters();
  setupUI();
  initSwarm();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}