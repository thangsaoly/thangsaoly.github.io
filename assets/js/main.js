// ========================================
//   THANG SAOLY — PORTFOLIO JAVASCRIPT
//   Dynamic Rendering & Interactive Features
// ========================================

// ---- Helper: Escape HTML ---- //
function escapeHTML(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ---- Render All Dynamic Data ---- //
function renderPortfolioData() {
  if (typeof portfolioData === 'undefined') {
    console.warn('portfolioData is not loaded. Please ensure data.js is included.');
    return;
  }

  const { personal, about, education, experience, projects, skills, contact } = portfolioData;

  // 1. Sidebar
  if (personal) {
    const sidebarAvatar = document.querySelector('.sidebar-avatar');
    if (sidebarAvatar && personal.avatar) {
      sidebarAvatar.src = personal.avatar;
      sidebarAvatar.alt = personal.name || 'Profile';
    }

    const sidebarName = document.querySelector('.sidebar-name');
    if (sidebarName && personal.name) {
      sidebarName.textContent = personal.name;
    }

    const resumeLink = document.getElementById('resume-link');
    if (resumeLink && personal.resumeUrl) {
      resumeLink.href = personal.resumeUrl;
    }

    const sidebarSocial = document.querySelector('.sidebar-social');
    if (sidebarSocial && personal.socialLinks) {
      sidebarSocial.innerHTML = personal.socialLinks
        .map(
          (link) => `
          <a href="${escapeHTML(link.url)}" target="_blank" aria-label="${escapeHTML(link.name)}">
            <i class="${escapeHTML(link.icon)}"></i>
          </a>`
        )
        .join('');
    }
  }

  // 2. Hero Section
  if (personal) {
    const heroBadge = document.querySelector('.hero-badge');
    if (heroBadge && personal.badge) {
      heroBadge.innerHTML = `
        <span class="badge-ping" aria-hidden="true"></span>
        <span class="badge-text">${escapeHTML(personal.badge)}</span>
        <i class="fa-solid fa-arrow-right badge-arrow" aria-hidden="true"></i>`;
    }

    const heroGreeting = document.querySelector('.hero-greeting');
    if (heroGreeting && personal.greeting) {
      if (personal.greeting.startsWith('$ ')) {
        heroGreeting.innerHTML = `<span class="greeting-prompt">$</span> ${escapeHTML(personal.greeting.slice(2))}`;
      } else {
        heroGreeting.textContent = personal.greeting;
      }
    }

    const heroName = document.querySelector('.hero-name');
    if (heroName) {
      if (personal.firstName && personal.lastName) {
        heroName.innerHTML = `${escapeHTML(personal.firstName)} <span>${escapeHTML(personal.lastName)}</span>`;
      } else if (personal.name) {
        heroName.textContent = personal.name;
      }
    }

    const heroDesc = document.querySelector('.hero-description');
    if (heroDesc && personal.heroDescription) {
      heroDesc.textContent = personal.heroDescription;
    }

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats && personal.stats) {
      heroStats.innerHTML = personal.stats
        .map(
          (stat) => `
          <div class="stat-item">
            <div class="stat-number" data-target="${stat.value}" data-suffix="${escapeHTML(stat.suffix || '')}">0</div>
            <div class="stat-label">${escapeHTML(stat.label)}</div>
          </div>`
        )
        .join('');
    }

    const heroVisualImg = document.querySelector('.hero-visual-img');
    if (heroVisualImg && personal.heroIllustration) {
      heroVisualImg.src = personal.heroIllustration;
      heroVisualImg.alt = personal.heroIllustrationAlt || `${personal.name || 'Developer'} coding at desk`;
    }

    const heroVisualStatus = document.getElementById('hero-visual-status');
    if (heroVisualStatus && personal.heroIllustrationStatus) {
      heroVisualStatus.textContent = personal.heroIllustrationStatus;
    }
  }

  // 3. About Section
  if (about) {
    const aboutPhoto = document.querySelector('.about-photo');
    if (aboutPhoto && (about.photo || personal?.avatar)) {
      aboutPhoto.src = about.photo || personal.avatar;
      aboutPhoto.alt = personal?.name || 'About Photo';
    }

    const bioContainer = document.getElementById('about-bio-container');
    if (bioContainer && Array.isArray(about.bio)) {
      bioContainer.innerHTML = about.bio
        .map((p) => `<p class="about-bio">${escapeHTML(p)}</p>`)
        .join('');
    }

    const infoGrid = document.querySelector('.about-info-grid');
    if (infoGrid && Array.isArray(about.info)) {
      infoGrid.innerHTML = about.info
        .map(
          (item) => `
          <div class="about-info-item">
            <i class="${escapeHTML(item.icon)}"></i>
            <span><strong>${escapeHTML(item.label)}:</strong> <span>${escapeHTML(item.value)}</span></span>
          </div>`
        )
        .join('');
    }

    const interestsGrid = document.querySelector('.interests-grid');
    if (interestsGrid && Array.isArray(about.interests)) {
      const delayClasses = ['', 'reveal-delay-1', 'reveal-delay-2', 'reveal-delay-3', 'reveal-delay-1', 'reveal-delay-2', 'reveal-delay-3', 'reveal-delay-4'];
      interestsGrid.innerHTML = about.interests
        .map(
          (item, idx) => `
          <div class="interest-card reveal ${delayClasses[idx % delayClasses.length]}">
            <i class="${escapeHTML(item.icon)}"></i>
            <span>${escapeHTML(item.name)}</span>
          </div>`
        )
        .join('');
    }
  }

  // 4. Education Section
  if (education && Array.isArray(education)) {
    const eduContainer = document.querySelector('#education .timeline');
    if (eduContainer) {
      const delayClasses = ['', 'reveal-delay-1', 'reveal-delay-2'];
      eduContainer.innerHTML = education
        .map(
          (item, idx) => `
          <div class="timeline-item reveal ${delayClasses[idx % delayClasses.length]}">
            <div class="timeline-card">
              <span class="timeline-year">${escapeHTML(item.period)}</span>
              <h3 class="timeline-title">${escapeHTML(item.degree)}</h3>
              <p class="timeline-institution">${escapeHTML(item.institution)}</p>
              <p class="timeline-description">${escapeHTML(item.description)}</p>
            </div>
          </div>`
        )
        .join('');
    }
  }

  // 5. Experience Section
  if (experience && Array.isArray(experience)) {
    const expContainer = document.querySelector('#experience .experience-grid');
    if (expContainer) {
      const delayClasses = ['', 'reveal-delay-1', 'reveal-delay-2'];
      expContainer.innerHTML = experience
        .map(
          (item, idx) => `
          <div class="exp-card reveal ${delayClasses[idx % delayClasses.length]}">
            <div>
              <p class="exp-role">${escapeHTML(item.role)}</p>
              <p class="exp-company">${escapeHTML(item.company)}</p>
            </div>
            <span class="exp-period">${escapeHTML(item.period)}</span>
            <p class="exp-description">${escapeHTML(item.description)}</p>
            <div class="exp-tags">
              ${(item.tags || []).map((tag) => `<span class="exp-tag">${escapeHTML(tag)}</span>`).join('')}
            </div>
          </div>`
        )
        .join('');
    }
  }

  // 6. Projects Section
  if (projects && Array.isArray(projects)) {
    const projectsContainer = document.querySelector('#projects .projects-grid');
    if (projectsContainer) {
      const delayClasses = ['', 'reveal-delay-1', 'reveal-delay-2', 'reveal-delay-1', 'reveal-delay-2', 'reveal-delay-3'];
      projectsContainer.innerHTML = projects
        .map((item, idx) => {
          const linksHtml = [];
          if (item.githubUrl) {
            linksHtml.push(`
              <a href="${escapeHTML(item.githubUrl)}" target="_blank" rel="noopener noreferrer" class="project-link" aria-label="GitHub Repository" title="GitHub Repository">
                <i class="fa-brands fa-github"></i>
              </a>`);
          }
          if (item.githubFrontendUrl) {
            linksHtml.push(`
              <a href="${escapeHTML(item.githubFrontendUrl)}" target="_blank" rel="noopener noreferrer" class="project-link" aria-label="Frontend GitHub Repository" title="Frontend Repository">
                <i class="fa-solid fa-display"></i>
              </a>`);
          }
          if (item.liveUrl) {
            linksHtml.push(`
              <a href="${escapeHTML(item.liveUrl)}" target="_blank" rel="noopener noreferrer" class="project-link" aria-label="Live Demo" title="Live Demo">
                <i class="fa-solid fa-arrow-up-right-from-square"></i>
              </a>`);
          }

          const bannerContent = item.image
            ? `<img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.title)} poster" class="project-banner-img" loading="lazy" decoding="async" />`
            : `<i class="${escapeHTML(item.icon || 'fa-solid fa-code')} project-banner-icon"></i>`;

          return `
          <div class="project-card reveal ${delayClasses[idx % delayClasses.length]}">
            <div class="project-banner${item.image ? ' has-image' : ''}">
              ${bannerContent}
            </div>
            <div class="project-body">
              <h3 class="project-title">${escapeHTML(item.title)}</h3>
              <p class="project-desc">${escapeHTML(item.description)}</p>
              <div class="project-footer">
                <div class="project-stack">
                  ${(item.tags || []).map((tag) => `<span>${escapeHTML(tag)}</span>`).join('')}
                </div>
                <div class="project-links">
                  ${linksHtml.join('')}
                </div>
              </div>
            </div>
          </div>`;
        })
        .join('');
    }
  }

  // 7. Skills Section
  if (skills && Array.isArray(skills)) {
    const skillsContainer = document.querySelector('#skills .skills-container');
    if (skillsContainer) {
      const delayClasses = ['', 'reveal-delay-1', 'reveal-delay-2', 'reveal-delay-1', 'reveal-delay-2', 'reveal-delay-3'];
      skillsContainer.innerHTML = skills
        .map(
          (group, idx) => `
          <div class="skill-group reveal ${delayClasses[idx % delayClasses.length]}">
            <h3 class="skill-group-title">${escapeHTML(group.category)}</h3>
            <div class="skill-tags">
              ${(group.items || [])
                .map(
                  (item) => `
                <span class="skill-tag">
                  ${item.icon ? `<i class="${escapeHTML(item.icon)}"></i> ` : ''}${escapeHTML(item.name)}
                </span>`
                )
                .join('')}
            </div>
          </div>`
        )
        .join('');
    }
  }

  // 8. Contact Section
  if (contact) {
    const contactIntro = document.querySelector('.contact-intro');
    if (contactIntro && contact.intro) {
      contactIntro.textContent = contact.intro;
    }

    const contactLinks = document.querySelector('.contact-links');
    if (contactLinks && Array.isArray(contact.links)) {
      contactLinks.innerHTML = contact.links
        .map(
          (link) => `
          <a href="${escapeHTML(link.href)}" ${link.href.startsWith('http') ? 'target="_blank"' : ''} class="contact-link-item">
            <div class="contact-link-icon"><i class="${escapeHTML(link.icon)}"></i></div>
            <div>
              <p class="contact-link-label">${escapeHTML(link.label)}</p>
              <p class="contact-link-value">${escapeHTML(link.value)}</p>
            </div>
          </a>`
        )
        .join('');
    }

    const contactForm = document.getElementById('contact-form');
    if (contactForm && contact.formspreeId) {
      contactForm.action = `https://formspree.io/f/${encodeURIComponent(contact.formspreeId)}`;
    }
  }

  // 9. Footer
  const footerYear = document.getElementById('footer-year');
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }
}

// ---- Typing Animation ---- //
function initTypingEffect(elementId) {
  const el = document.getElementById(elementId);
  if (!el) return;

  const strings =
    typeof portfolioData !== 'undefined' && portfolioData.personal?.typingStrings?.length
      ? portfolioData.personal.typingStrings
      : ['Full Stack Developer', 'React Developer', 'Android Developer', 'Problem Solver'];

  let stringIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingSpeed = 90;
  const deletingSpeed = 50;
  const pauseAfterWord = 1800;

  function type() {
    const currentWord = strings[stringIndex];

    if (isDeleting) {
      el.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      el.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    if (!isDeleting && charIndex === currentWord.length) {
      setTimeout(() => {
        isDeleting = true;
        type();
      }, pauseAfterWord);
      return;
    }

    if (isDeleting && charIndex === 0) {
      isDeleting = false;
      stringIndex = (stringIndex + 1) % strings.length;
    }

    const speed = isDeleting ? deletingSpeed : typingSpeed;
    setTimeout(type, speed);
  }

  type();
}

// ---- Active Nav on Scroll ---- //
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.sidebar-nav a[data-section]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.dataset.section === id);
          });
        }
      });
    },
    { threshold: 0.35 }
  );

  sections.forEach((section) => observer.observe(section));
}

// ---- Scroll Reveal ---- //
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
}

// ---- Mobile Sidebar Toggle ---- //
function initMobileToggle() {
  const toggle = document.getElementById('mobile-toggle');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');

  if (!toggle || !sidebar) return;

  function openSidebar() {
    sidebar.classList.add('open');
    toggle.classList.add('open');
    if (overlay) overlay.style.display = 'block';
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    toggle.classList.remove('open');
    if (overlay) overlay.style.display = 'none';
    document.body.style.overflow = '';
  }

  toggle.addEventListener('click', () => {
    sidebar.classList.contains('open') ? closeSidebar() : openSidebar();
  });

  if (overlay) overlay.addEventListener('click', closeSidebar);

  document.querySelectorAll('.sidebar-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) closeSidebar();
    });
  });
}

// ---- Animated Counters (hero stats) ---- //
function animateCounter(el, target, duration = 1800) {
  const start = performance.now();
  const isDecimal = target % 1 !== 0;

  function update(timestamp) {
    const elapsed = timestamp - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = eased * target;
    el.textContent = isDecimal ? value.toFixed(1) : Math.floor(value);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target + (el.dataset.suffix || '');
  }

  requestAnimationFrame(update);
}

function initCounters() {
  const counterEls = document.querySelectorAll('.stat-number[data-target]');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseFloat(el.dataset.target);
          animateCounter(el, target);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );
  counterEls.forEach((el) => observer.observe(el));
}

// ---- Contact Form ---- //
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    // If Formspree ID is still the default placeholder, show friendly demo response
    if (!form.action || form.action.includes('YOUR_FORM_ID')) {
      e.preventDefault();
      const btn = form.querySelector('.form-submit');
      const originalText = btn.innerHTML;
      btn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Demo: Message Sent!';
      btn.style.background = '#22c55e';
      btn.style.color = '#fff';
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
        btn.style.color = '';
        btn.disabled = false;
        form.reset();
      }, 3000);
    }
  });
}

// ---- Smooth scroll for nav links ---- //
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ---- Init all on DOM ready ---- //
document.addEventListener('DOMContentLoaded', () => {
  renderPortfolioData();
  initTypingEffect('hero-typed');
  initTypingEffect('sidebar-typed');
  initScrollSpy();
  initScrollReveal();
  initMobileToggle();
  initCounters();
  initContactForm();
  initSmoothScroll();
});
