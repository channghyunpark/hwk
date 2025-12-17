import { content } from './data/portfolio.js';
import './style.css'

const app = document.querySelector('#app');

let currentLang = 'en';
let currentTheme = localStorage.getItem('theme') || 'dark';

// Apply initial theme
document.documentElement.setAttribute('data-theme', currentTheme);

const renderHeader = (t) => `
  <header class="header">
    <div class="container header-content">
      <a href="#" class="logo">Chang Hyun Park</a>
      <div class="nav-wrapper">
        <nav class="nav">
          <ul class="nav-list">
            <li><a href="#education" class="nav-link">${t.nav.education}</a></li>
            <li><a href="#work" class="nav-link">${t.nav.work}</a></li>
            <li><a href="#internship" class="nav-link">${t.nav.internship}</a></li>
            <li><a href="#art" class="nav-link">${t.nav.art}</a></li>
          </ul>
        </nav>
        <div class="controls" style="display: flex; gap: 1rem; align-items: center;">
            <button id="theme-toggle" class="theme-toggle" aria-label="Toggle Theme">
              ${currentTheme === 'dark'
    ? '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>'
    : '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>'
  }
            </button>
            <button id="lang-toggle" class="lang-toggle">
              <span class="${currentLang === 'ko' ? 'active' : ''}">한글</span> / <span class="${currentLang === 'en' ? 'active' : ''}">ENG</span>
            </button>
        </div>
      </div>
    </div>
  </header>
`;

const renderProjectCard = (project) => {
  const thumbnailContent = project.image
    ? `<img src="${project.image}" alt="${project.title}" class="thumbnail-image" />`
    : `<div class="thumbnail placeholder"></div>`;

  const cardContent = `
    <div class="thumbnail-wrapper">
      ${thumbnailContent}
    </div>
    <div class="project-info">
      <h4 class="project-title">${project.title}</h4>
      <div class="tags">
        ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
      </div>
    </div>
  `;

  if (project.link) {
    const isExternal = project.link.startsWith('http');
    const targetAttr = isExternal ? 'target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${project.link}" class="project-card clickable" ${targetAttr}>${cardContent}</a>`;
  }

  return `<div class="project-card">${cardContent}</div>`;
};

const renderHero = (t) => `
  <section id="hero" class="section hero">
    <div class="container hero-content">
      <div class="hero-profile-left">
        <div class="profile-image-container">
          <img src="/profile.jpg" alt="Profile" class="profile-image" />
        </div>
        <h1 class="hero-title">${t.hero.title}</h1>
      </div>
      <div class="hero-intro-right">
        <p class="hero-intro-text">${t.hero.intro}</p>
      </div>
    </div>
  </section>
`;

const renderApp = () => {
  const t = content[currentLang];

  app.innerHTML = `
    ${renderHeader(t)}
    ${renderHero(t)}
    <main>
      <section class="section">
        <div class="container">
          <div class="parallel-grid" style="width: 100%; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 4rem 2rem; align-items: start;">
            <div id="education" class="parallel-item" style="width: 100%; margin: 0; padding: 0; text-align: left;">
              <h2 class="section-title" style="margin-left: 0; padding-left: 0;">${t.education.title}</h2>
              <div class="grid education-grid">
                <div class="card">
                  <h3 class="card-title">${t.education.kaist.title}</h3>
                  <p class="card-subtitle">${t.education.kaist.major}</p>
                  <p class="card-subtitle">${t.education.kaist.doubleMajor}</p>
                  <p class="card-subtitle">${t.education.kaist.minor}</p>
                </div>
                <div class="card">
                  <h3 class="card-title">${t.education.highschool.title}</h3>
                  <p class="card-subtitle">${t.education.highschool.desc}</p>
                </div>
              </div>
            </div>

            <div id="internship" class="parallel-item" style="width: 100%; margin: 0; padding: 0; text-align: left;">
              <h2 class="section-title" style="margin-left: 0; padding-left: 0;">${t.internship.title}</h2>
              <p class="subsection-desc">${t.internship.desc}</p>
              <div class="grid education-grid">
                ${t.internship.items.map(item => `
                  <div class="card">
                    <h3 class="card-title">${item.title}</h3>
                    ${item.subtitle ? `<p class="card-subtitle">${item.subtitle}</p>` : ''}
                    ${item.list ? `<ul class="project-list">${item.list.map(l => `<li>${l}</li>`).join('')}</ul>` : ''}
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="work" class="section">
        <div class="container">
          <h2 class="section-title">${t.work.title}</h2>
          <div class="grid design-grid">
            ${t.work.items.map(renderProjectCard).join('')}
          </div>
        </div>
      </section>

      <section id="art" class="section">
        <div class="container">
          <h2 class="section-title">${t.art.title}</h2>
          <div class="grid education-grid">
            ${t.art.items.map(item => `
              <div class="card">
                <h3 class="card-title">${item.title}</h3>
                <p class="card-subtitle">${item.subtitle}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <footer class="footer">
        <div class="container">
          <p>${t.footer}</p>
        </div>
      </footer>
    </main>
  `;

  // Language Toggle
  document.getElementById('lang-toggle').addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'ko' : 'en';
    renderApp();
  });

  // Theme Toggle
  document.getElementById('theme-toggle').addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    renderApp(); // Re-render to update icon
  });
};

renderApp();
