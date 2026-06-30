document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Populate static personal fields ---------- */
const p = resumeData.personal;
['navAvatar', 'heroAvatar'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.src = p.avatar;
});
document.getElementById('summaryText').textContent = resumeData.summary;

document.getElementById('contactEmail').href = 'mailto:' + p.email;
document.getElementById('contactEmailText').textContent = p.email;
document.getElementById('contactWhatsapp').href = 'https://wa.me/' + p.whatsapp;
document.getElementById('contactPhoneText').textContent = p.phone;
document.getElementById('contactLinkedin').href = p.linkedin;

/* ---------- Helpers ---------- */
const el = (tag, cls, html) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  return e;
};

/* ---------- Experience ---------- */
const expList = document.getElementById('experienceList');
resumeData.experience.forEach(exp => {
  const item = el('div', 'timeline__item');
  item.innerHTML = `
    <div class="timeline__date">${exp.date}</div>
    <h3>${exp.title}</h3>
    <div class="company">${exp.company} • ${exp.location}</div>
    <ul>${exp.description.map(d => `<li>${d}</li>`).join('')}</ul>
  `;
  expList.appendChild(item);
});

/* ---------- Generic "show more/less" renderer ---------- */
function setupExpandableGrid({ data, gridId, toggleId, renderItem, initialCount = 3, moreLabel, lessLabel }) {
  const grid = document.getElementById(gridId);
  const toggle = document.getElementById(toggleId);
  if (!grid) return;

  const render = (expanded) => {
    grid.innerHTML = '';
    const items = expanded ? data : data.slice(0, initialCount);
    items.forEach(d => grid.appendChild(renderItem(d)));
    if (toggle) {
      toggle.innerHTML = expanded
        ? `${lessLabel || 'Show Less'} <span>←</span>`
        : `${moreLabel || 'View More'} <span>→</span>`;
      toggle.dataset.expanded = expanded;
      toggle.style.display = data.length > initialCount ? 'flex' : 'none';
    }
  };

  render(false);
  if (toggle) {
    toggle.addEventListener('click', () => {
      render(toggle.dataset.expanded !== 'true');
    });
  }
}

/* Projects */
setupExpandableGrid({
  data: resumeData.projects,
  gridId: 'projectsGrid',
  toggleId: 'toggleProjects',
  moreLabel: 'View More Projects',
  renderItem: (proj) => {
    const card = el('div', 'card project-card');
    card.innerHTML = `
      <h3>${proj.title}</h3>
      <p>${proj.description}</p>
      <div class="tag-row">${proj.technologies.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      <a href="${proj.github}" target="_blank" rel="noopener" class="project-card__link">View Project →</a>
    `;
    return card;
  }
});

/* Skills (grouped by category, show 3 categories first) */
const skillEntries = Object.entries(resumeData.skills);
setupExpandableGrid({
  data: skillEntries,
  gridId: 'skillsGrid',
  toggleId: 'toggleSkills',
  moreLabel: 'View More Skills',
  renderItem: ([category, skills]) => {
    const card = el('div', 'card skill-card');
    card.innerHTML = `
      <h3>${category}</h3>
      <div class="pill-row">${skills.map(s => `<span class="skill-pill">${s}</span>`).join('')}</div>
    `;
    return card;
  }
});

/* Certifications */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
function openLightbox(src) {
  if (!src) return;
  lightboxImg.src = src;
  lightbox.classList.add('is-open');
}
document.getElementById('lightboxClose').addEventListener('click', () => lightbox.classList.remove('is-open'));
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('is-open'); });

function renderCertCard(cert, extraClass) {
  const card = el('div', `card cert-card ${extraClass || ''}`);
  card.innerHTML = `
    <div class="thumb">${cert.image ? `<img src="${cert.image}" alt="${cert.name}" loading="lazy">` : '📜'}</div>
    <h3>${cert.name}</h3>
    <p class="issuer">${cert.issuer}</p>
    <p class="date">${cert.date}</p>
    <div class="view-link">View Certificate →</div>
  `;
  card.addEventListener('click', () => openLightbox(cert.image));
  return card;
}

setupExpandableGrid({
  data: resumeData.certifications,
  gridId: 'certsGrid',
  toggleId: 'toggleCerts',
  moreLabel: 'View More Certifications',
  renderItem: (c) => renderCertCard(c)
});

setupExpandableGrid({
  data: resumeData.volunteering,
  gridId: 'volGrid',
  toggleId: 'toggleVol',
  moreLabel: 'View More',
  renderItem: (c) => renderCertCard(c, 'vol-card')
});

/* In progress certifications (no toggle, usually short) */
const inProgressGrid = document.getElementById('inProgressGrid');
resumeData.inProgressCertifications.forEach(cert => {
  const card = el('div', 'card progress-card');
  card.innerHTML = `
    <h3>${cert.name}</h3>
    <p class="issuer">${cert.issuer}</p>
    <div class="progress-badge"><span class="pulse-dot"></span> IN PROGRESS</div>
  `;
  inProgressGrid.appendChild(card);
});

/* ---------- Education ---------- */
const educationList = document.getElementById('educationList');
if (educationList) {
  resumeData.education.forEach(edu => {
    const item = el('div', 'education-item');
    item.innerHTML = `
      <div>
        <h3>${edu.degree}</h3>
        <div class="school">${edu.school}</div>
      </div>
      <div class="edu-date">${edu.date}</div>
    `;
    educationList.appendChild(item);
  });
}

/* ---------- Competitions ---------- */
const competitionsList = document.getElementById('competitionsList');
if (competitionsList) {
  resumeData.competitions.forEach(comp => {
    const item = el('div', 'timeline__item');
    item.innerHTML = `
      <div class="timeline__date">${comp.date}</div>
      <h3>${comp.title}</h3>
      <div class="company">${comp.organizer}</div>
      <ul>${comp.description.map(d => `<li>${d}</li>`).join('')}</ul>
    `;
    competitionsList.appendChild(item);
  });
}

/* ---------- Leadership & Soft Skills ---------- */
const leadershipList = document.getElementById('leadershipList');
if (leadershipList) {
  resumeData.leadership.forEach(skill => {
    const pill = el('span', 'skill-pill', skill);
    leadershipList.appendChild(pill);
  });
}

/* ---------- Smooth scroll for [data-scroll] links ---------- */
document.querySelectorAll('[data-scroll]').forEach(link => {
  link.addEventListener('click', () => {
    const target = document.getElementById(link.dataset.scroll);
    if (!target) return;
    const navHeight = 90;
    const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({ top, behavior: 'smooth' });
    document.getElementById('navMobile').classList.remove('is-open');
  });
});
document.getElementById('navBrand').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---------- Mobile nav toggle ---------- */
document.getElementById('navToggle').addEventListener('click', () => {
  document.getElementById('navMobile').classList.toggle('is-open');
});

/* ---------- Back to top ---------- */
const backToTop = document.getElementById('backToTop');
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('is-visible', window.scrollY > 500);
});

/* ---------- Mouse-following glow orbs ---------- */
const orb1 = document.getElementById('orb1');
const orb2 = document.getElementById('orb2');
const orb3 = document.getElementById('orb3');
let rafScheduled = false;
let lastX = window.innerWidth / 2;
let lastY = window.innerHeight / 2;

function moveOrbs() {
  rafScheduled = false;
  orb1.style.left = `${lastX * 0.15 - 300}px`;
  orb1.style.top = `${lastY * 0.15 - 300}px`;
  orb2.style.left = `${lastX * 0.08 - 200}px`;
  orb2.style.top = `${lastY * 0.12 - 250}px`;
  orb3.style.left = `${lastX * -0.05 + window.innerWidth * 0.6}px`;
  orb3.style.top = `${lastY * -0.07 + window.innerHeight * 0.4}px`;
}
window.addEventListener('mousemove', (e) => {
  lastX = e.clientX;
  lastY = e.clientY;
  if (!rafScheduled) {
    rafScheduled = true;
    requestAnimationFrame(moveOrbs);
  }
});
moveOrbs();

/* ---------- Floating particles ---------- */
const bg = document.getElementById('interactive-bg');
function createParticle() {
  const particle = document.createElement('div');
  particle.className = 'particle';
  particle.style.left = Math.random() * 100 + 'vw';
  particle.style.top = Math.random() * 100 + 'vh';
  particle.style.animation = `floatParticle ${8 + Math.random() * 12}s linear infinite`;
  bg.appendChild(particle);
  setTimeout(() => particle.remove(), 20000);
}
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  for (let i = 0; i < 20; i++) {
    setTimeout(createParticle, i * 300);
  }
  setInterval(createParticle, 1200);
}
