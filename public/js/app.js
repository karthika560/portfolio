/* ── Portfolio App JS ─────────────────────────────────────────────── */

// ── State ─────────────────────────────────────────────────────────────
let profile = null;
let allProjects = [];
let currentFilter = 'all';

// ── Init ──────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', async () => {
  document.getElementById('year').textContent = new Date().getFullYear();
  setupNav();
  setupIntersectionObserver();
  await loadData();
  startTerminal();
});

// ── Data Loading ──────────────────────────────────────────────────────
async function loadData() {
  try {
    const [profileRes, projectsRes] = await Promise.all([
      fetch('/api/profile'),
      fetch('/api/projects')
    ]);
    profile = await profileRes.json();
    allProjects = await projectsRes.json();

    renderHero();
    renderAbout();
    renderProjects(allProjects);
    renderSkills();
  } catch (err) {
    console.error('Failed to load data:', err);
  }
}

// ── Render: Hero ──────────────────────────────────────────────────────
function renderHero() {
  document.getElementById('hero-name').textContent = profile.name;
  document.getElementById('hero-title').textContent = profile.title;
  document.getElementById('hero-tagline').textContent = profile.tagline;
}

// ── Render: About ─────────────────────────────────────────────────────
function renderAbout() {
  document.getElementById('about-bio').textContent = profile.bio;
  const ghLink = document.getElementById('link-github');
  const liLink = document.getElementById('link-linkedin');
  if (ghLink) ghLink.href = profile.github;
  if (liLink) liLink.href = profile.linkedin;
}

// ── Render: Projects ──────────────────────────────────────────────────
function renderProjects(projects) {
  const grid = document.getElementById('projects-grid');
  grid.innerHTML = '';

  if (!projects.length) {
    grid.innerHTML = '<p style="color:var(--text-mute);grid-column:1/-1">No projects found.</p>';
    return;
  }

  projects.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'project-card' + (p.featured ? ' featured' : '');
    card.style.transitionDelay = `${i * 60}ms`;

    const liveBtn = p.live
      ? `<a href="${p.live}" target="_blank" rel="noopener" class="project-link project-link-live">
           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
             <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
             <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
           </svg>Live
         </a>`
      : '';

    card.innerHTML = `
      <div class="project-year">${p.year}</div>
      <h3 class="project-title">${p.title}</h3>
      <p class="project-desc">${p.description}</p>
      <div class="project-tech">${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}</div>
      <div class="project-links">
        <a href="${p.github}" target="_blank" rel="noopener" class="project-link">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
          GitHub
        </a>
        ${liveBtn}
      </div>
    `;

    grid.appendChild(card);

    // Trigger visible animation
    requestAnimationFrame(() => {
      requestAnimationFrame(() => card.classList.add('visible'));
    });
  });

  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      currentFilter = f;
      const filtered = f === 'featured'
        ? allProjects.filter(p => p.featured)
        : allProjects;
      renderProjects(filtered);
    });
  });
}

// ── Render: Skills ────────────────────────────────────────────────────
function renderSkills() {
  const grid = document.getElementById('skills-grid');
  grid.innerHTML = '';
  profile.skills.forEach(({ category, items }) => {
    const card = document.createElement('div');
    card.className = 'skill-card';
    card.innerHTML = `
      <div class="skill-category">${category}</div>
      <div class="skill-items">${items.map(i => `<span class="skill-item">${i}</span>`).join('')}</div>
    `;
    grid.appendChild(card);
  });
}

// ── Terminal Animation ────────────────────────────────────────────────
function startTerminal() {
  const name = profile ? profile.name : 'Alex Rivera';
  const role = profile ? profile.title : 'Full-Stack Developer';

  const steps = [
    { cmd: 'whoami',        out: name,           cmdEl: 'cmd1', cursorEl: 'c1', outId: null,  outEl: 'out2', lineId: 'line2', c2: 'c2' },
    { cmd: 'cat ./role.txt', out: role,           cmdEl: 'cmd3', cursorEl: 'c3', outId: null,  outEl: 'out4', lineId: 'line4', c2: null }
  ];

  let stepIndex = 0;

  function runStep(step) {
    const cmdEl   = document.getElementById(step.cmdEl);
    const cursorEl= document.getElementById(step.cursorEl);
    const outEl   = document.getElementById(step.outEl);
    const lineShow= document.getElementById(step.lineId);

    if (step.cursorEl === 'c3') {
      document.getElementById('line3').style.display = 'block';
      cursorEl.style.display = 'inline';
    }

    let i = 0;
    const typeCmd = setInterval(() => {
      if (i < step.cmd.length) {
        cmdEl.textContent += step.cmd[i++];
      } else {
        clearInterval(typeCmd);
        setTimeout(() => {
          if (cursorEl) cursorEl.style.display = 'none';
          if (lineShow) lineShow.style.display = 'block';
          if (step.c2) {
            const c2 = document.getElementById(step.c2);
            if (c2) c2.style.display = 'none';
          }
          // Type output
          let j = 0;
          const typeOut = setInterval(() => {
            if (j < step.out.length) {
              outEl.textContent += step.out[j++];
            } else {
              clearInterval(typeOut);
              stepIndex++;
              if (stepIndex < steps.length) {
                setTimeout(() => runStep(steps[stepIndex]), 600);
              }
            }
          }, 35);
        }, 400);
      }
    }, 60);
  }

  setTimeout(() => runStep(steps[0]), 800);
}

// ── Contact Form ──────────────────────────────────────────────────────
async function sendMessage() {
  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const errEl   = document.getElementById('form-error');
  const btn     = document.getElementById('send-btn');

  errEl.textContent = '';

  if (!name || !email || !message) {
    errEl.textContent = 'Please fill in all fields.';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errEl.textContent = 'Please enter a valid email address.';
    return;
  }

  btn.textContent = 'Sending…';
  btn.disabled = true;

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message })
    });
    const data = await res.json();

    if (res.ok && data.success) {
      document.getElementById('contact-form-wrap').style.display = 'none';
      document.getElementById('form-success').style.display = 'flex';
    } else {
      errEl.textContent = data.error || 'Something went wrong. Please try again.';
      btn.textContent = 'Send Message';
      btn.disabled = false;
    }
  } catch {
    errEl.textContent = 'Network error. Please try again.';
    btn.textContent = 'Send Message';
    btn.disabled = false;
  }
}

// ── Navigation ────────────────────────────────────────────────────────
function setupNav() {
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  // Smooth active link highlight
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
}

function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('open');
}
function closeMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
}

// ── Scroll animations ─────────────────────────────────────────────────
function setupIntersectionObserver() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  const animEls = document.querySelectorAll('.about-grid, .skills-grid, .contact-grid');
  animEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}
