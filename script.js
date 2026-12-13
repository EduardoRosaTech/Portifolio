'use strict';

const filters = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('[data-category]');
const controls = document.querySelector('.project-controls');
const result = document.querySelector('.filter-result');

if (controls && filters.length && projects.length) {
  controls.hidden = false;
  filters.forEach((button) => {
    button.addEventListener('click', () => {
      const category = button.dataset.filter;
      let count = 0;
      projects.forEach((project) => {
        const visible = category === 'all' || project.dataset.category === category;
        project.hidden = !visible;
        if (visible) count += 1;
      });
      filters.forEach((filter) => {
        const selected = filter === button;
        filter.classList.toggle('active', selected);
        filter.setAttribute('aria-pressed', String(selected));
      });
      if (result) result.textContent = `${count} ${count === 1 ? 'projeto' : 'projetos'}`;
    });
  });
}

document.querySelectorAll('.kwitch-screen img').forEach((image) => {
  const showFallback = () => {
    image.hidden = true;
    const fallback = image.parentElement.querySelector('.project-image-fallback');
    if (fallback) fallback.hidden = false;
  };
  image.addEventListener('error', showFallback);
  if (image.complete && image.naturalWidth === 0) showFallback();
});

const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());


// Lightweight PT-BR / English switch for the portfolio.
const languageToggle = document.querySelector('.lang-toggle');
const translations = [
  ['.brand-name', 'José Eduardo<span>VIBE CODER · FULL STACK</span>'],
  ['nav a[href="#projetos"]', 'Projects'], ['nav a[href="#sobre"]', 'About'], ['a.nav-contact', 'Let’s talk <span aria-hidden="true">↗</span>'],
  ['.availability', '<span class="status-dot" aria-hidden="true"></span> Open to junior developer opportunities'],
  ['.hero-intro', 'HELLO, I’M JOSÉ EDUARDO.'], ['#hero-title', 'Ideas become<br> applications.<br> <em>Built with AI.</em>'],
  ['.hero-description', 'I’m an ADS student and vibe coder building full-stack web applications with AI in my workflow. I develop, review and test what I ship. I currently work in QA at Sócios AI and am looking for my next opportunity in software development.'],
  ['.hero-actions .button.primary', 'Explore projects <span aria-hidden="true">↗</span>'], ['.hero-actions .text-link', 'My GitHub <span aria-hidden="true">↗</span>'],
  ['.hero-meta span:first-child', 'Imaruí, Santa Catarina, Brazil'], ['.hero-meta span:last-child', 'Open to remote work'],
  ['.portrait-index', '01 / INTRODUCTION'], ['.photo-note div', 'Technology with purpose.<small>Curiosity to learn. Care to deliver.</small>'],
  ['.specialties > span:nth-of-type(1)', 'FULL-STACK DEVELOPMENT'], ['.specialties > span:nth-of-type(3)', 'AI-ASSISTED BUILDING'], ['.specialties > span:nth-of-type(5)', 'PRODUCT QUALITY'],
  ['#projetos .section-heading .eyebrow', 'FROM IDEA TO PRODUCT'], ['#projects-title', 'Selected projects<span class="accent">.</span>'], ['#projetos .section-heading > p', 'A selection of what I build,<br> explore and learn.'],
  ['.project-controls .filter[data-filter="all"]', 'All'], ['.project-controls .filter[data-filter="web"]', 'Web development'], ['.project-controls .filter[data-filter="dados"]', 'Data & analytics'],
  ['.project-card.featured h3', 'Kwitch Draw'], ['.project-card.featured > p', 'A drawing atelier that connects daily practice, guided learning and personal growth. Interactive canvas, authentication and progression rules in the database.'],
  ['.project-card.featured .project-visual .browser-bar span:nth-child(2)', 'kwitch draw / creative studio'],
  ['.project-card.featured a[href*="workers.dev"]:not(.project-visual)', 'Try the app'], ['.project-card.featured a[href*="kwitch-draw"]:not(.project-visual)', 'Source code on GitHub'],
  ['.about-copy .eyebrow', 'THE BUILDER BEHIND THE CODE'], ['#about-title', 'Understand the problem.<br><em>Build the solution.</em>'],
  ['.about-copy > p:nth-of-type(2)', 'My career started in customer support and technical troubleshooting. I bring around five years of professional Help Desk, support and NOC experience: listening, investigating issues and finding practical solutions.'],
  ['.about-copy > p:nth-of-type(3)', 'Now I’m focused on software development. I build web applications with React and TypeScript, connecting user interfaces, business rules, data and quality. I use AI to accelerate implementation and take responsibility for understanding, reviewing and validating what I publish.'],
  ['.experience-facts > div:first-child span', 'in professional<br>support and NOC'], ['.experience-facts > div:last-child strong', 'ADS'], ['.experience-facts > div:last-child span', 'degree in progress<br>focused on development'],
  ['.journey > .eyebrow', 'MY PATH, IN PROGRESS'], ['.journey-item:first-of-type .timeline-date', 'JULY 2026 — PRESENT'], ['.journey-item:first-of-type h3', 'Software QA | AI Applications'], ['.journey-item:first-of-type > p:last-child', 'Current QA work: analyzing application and AI workflows, investigating issues, documenting requirements and collaborating with the team to improve product quality and user experience.'],
  ['.journey-item:nth-of-type(2) .timeline-date', 'EDUCATION IN PROGRESS'], ['.journey-item:nth-of-type(2) h3', 'Systems Analysis and Development'], ['.journey-item:nth-of-type(2) .timeline-company', 'UNIASSELVI · ADS'], ['.journey-item:nth-of-type(2) > p:last-child', 'Resumed in October 2026. Expected completion: December 2028.'],
  ['.journey-item:nth-of-type(3) .timeline-date', 'PROJECTS & CONTINUOUS LEARNING'], ['.journey-item:nth-of-type(3) h3', 'Full-stack web development'], ['.journey-item:nth-of-type(3) > p:last-child', 'Personal projects with React, TypeScript, Supabase and PostgreSQL, including testing and deployment on Cloudflare Workers.'],
  ['.skills-section .section-heading .eyebrow', 'TOOLS & SKILLS'], ['#skills-title', 'What I bring to a team<span class="accent">.</span>'], ['.skills-section .section-heading > p', 'Support experience.<br>Hands-on projects. Ready to grow.'],
  ['.skill-card:nth-child(1) h3', 'Full-stack development'], ['.skill-card:nth-child(1) > p', 'Personal application projects focused on user experience, business logic and data integration.'], ['.skill-card:nth-child(2) h3', 'Backend & data'], ['.skill-card:nth-child(2) > p', 'Application integrations, persistence and business rules built through practical projects.'], ['.skill-card:nth-child(3) h3', 'Product quality'], ['.skill-card:nth-child(3) > p', 'Current QA experience applied to workflows, issue investigation and user-centered validation.'],
  ['.languages .eyebrow', 'LANGUAGES'], ['.languages p:nth-of-type(1)', 'Portuguese <strong>native</strong>'], ['.languages p:nth-of-type(2)', 'English <strong>intermediate</strong>'], ['.languages p:nth-of-type(3)', 'Spanish <strong>intermediate</strong>'],
  ['.contact-section .eyebrow', 'LET’S BUILD SOMETHING TOGETHER'], ['#contact-title', 'Your next opportunity<br>could start with<br><em>a conversation.</em>'],
  ['.contact-section .contact-inner > div:first-child > p:not(.eyebrow)', 'Open to remote junior opportunities in full-stack development, front-end and software engineering. I speak Portuguese and English and welcome conversations with international teams.'],
  ['.whatsapp-button', 'Message me on WhatsApp <span aria-hidden="true">↗</span>'], ['.contact-email', 'Prefer email? Write to me ↗'],
  ['.contact-links a:nth-child(1) small', 'Professional background'], ['.contact-links a:nth-child(2) small', 'Projects and code'], ['.contact-links a:nth-child(3) small', 'Let’s discuss your project'], ['.contact-location', 'Imaruí / SC · Brazil<br>Remote · Developer opportunities'],
  ['.site-footer > p', 'Built with curiosity, code and attention to detail.'], ['.site-footer > a[aria-label]', 'Back to top ↑']
];
if (languageToggle) {
  translations.forEach(([selector]) => document.querySelectorAll(selector).forEach((element) => { if (!element.dataset.ptHtml) element.dataset.ptHtml = element.innerHTML; }));
  const setLanguage = (language) => {
    const isEnglish = language === 'en';
    document.documentElement.lang = isEnglish ? 'en' : 'pt-BR';
    translations.forEach(([selector, english]) => document.querySelectorAll(selector).forEach((element) => { element.innerHTML = isEnglish ? english : element.dataset.ptHtml; }));
    languageToggle.textContent = isEnglish ? 'PT' : 'EN';
    languageToggle.setAttribute('aria-label', isEnglish ? 'Mudar idioma para português' : 'Switch language to English');
    document.title = isEnglish ? 'José Eduardo — Vibe Coder & Full-Stack Developer' : 'José Eduardo — Vibe Coder & Desenvolvedor Full Stack';
    try { localStorage.setItem('portfolio-language', language); } catch {}
  };
  languageToggle.addEventListener('click', () => setLanguage(document.documentElement.lang === 'en' ? 'pt' : 'en'));
  try { if (localStorage.getItem('portfolio-language') === 'en') setLanguage('en'); } catch {}
}
