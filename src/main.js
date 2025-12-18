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
    : `<div class="thumbnail placeholder"><span>Coming Soon</span></div>`;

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
      <section id="work" class="section">
        <div class="container">
          <div class="section-content-wrapper full-width">
            <h2 class="section-title">${t.work.title}</h2>
            <div class="grid design-grid">
              ${t.work.items.filter(item => item.featured).map(renderProjectCard).join('')}
            </div>
            ${t.work.items.some(item => !item.featured) ? `
              <div id="other-works" class="grid design-grid" style="display: none; margin-top: var(--spacing-md);">
                ${t.work.items.filter(item => !item.featured).map(renderProjectCard).join('')}
              </div>
              <div id="view-all-container" class="view-all-container" style="text-align: center; margin-top: var(--spacing-xl);">
                <button id="view-all-btn" class="btn-text">View All Works</button>
              </div>
              <div id="show-less-container" class="view-all-container" style="text-align: center; margin-top: var(--spacing-xl); display: none;">
                <button id="show-less-btn" class="btn-text">Show Less</button>
              </div>
            ` : ''}
          </div>
        </div>
      </section>

      <section id="education" class="section">
        <div class="container">
          <div class="section-content-wrapper">
            <h2 class="section-title">${t.education.title}</h2>
            <div class="career-list">
              ${t.education.items.map(item => `
                <div class="career-item">
                  <div class="career-content">
                    <h3 class="career-role">${item.role}</h3>
                    <div class="career-company-info">
                      <span class="career-company">${item.company}</span>
                    </div>
                    ${item.desc ? `<div class="career-desc">${item.desc}</div>` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </section>

      <section id="internship" class="section">
        <div class="container">
          <div class="section-content-wrapper">
            <h2 class="section-title">${t.internship.title}</h2>
            ${t.internship.desc ? `<p class="subsection-desc">${t.internship.desc}</p>` : ''}
            <div class="career-list">
              ${t.internship.items.map(item => `
                <div class="career-item">
                  <div class="career-content">
                    <h3 class="career-role">${item.role}</h3>
                    <div class="career-company-info">
                      <span class="career-company">
                        ${item.link ? `<a href="${item.link}" target="_blank" rel="noopener noreferrer" class="company-link">${item.company}<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="link-icon"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a>` : item.company}
                      </span>
                    </div>
                    <div class="career-meta">
                      <span class="career-date">${item.date}</span>
                      <span class="career-separator">·</span>
                      <span class="career-duration">${item.duration}</span>
                    </div>
                    <div class="career-meta">
                      <span class="career-location">${item.location}</span>
                      <span class="career-separator">·</span>
                      <span class="career-work-type">${item.workType}</span>
                    </div>
                    ${item.team ? `<div class="career-team">${item.team}</div>` : ''}
                    ${item.desc ? `<div class="career-desc">${item.desc}</div>` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </section>

      <section id="art" class="section">
        <div class="container">
          <div class="section-content-wrapper">
            <h2 class="section-title">${t.art.title}</h2>
            <div class="career-list">
              ${t.art.items.map(item => `
                <div class="career-item">
                  <div class="career-content">
                    <h3 class="career-role">${item.title}</h3>
                    <div class="career-company-info">
                      <span class="career-company">${item.subtitle}</span>
                    </div>
                    ${item.link ? `<a href="${item.link}" class="career-link" style="font-size: 0.9rem; color: var(--accent-color); margin-top: 4px; display: inline-block;">View Project &rarr;</a>` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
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

  // View All / Show Less Toggle
  const viewAllBtn = document.getElementById('view-all-btn');
  const showLessBtn = document.getElementById('show-less-btn');
  const otherWorksDiv = document.getElementById('other-works');
  const viewAllContainer = document.getElementById('view-all-container');
  const showLessContainer = document.getElementById('show-less-container');

  if (viewAllBtn && otherWorksDiv && viewAllContainer && showLessContainer) {
    viewAllBtn.addEventListener('click', () => {
      otherWorksDiv.style.display = 'grid';
      viewAllContainer.style.display = 'none';
      showLessContainer.style.display = 'block';
    });

    showLessBtn.addEventListener('click', () => {
      otherWorksDiv.style.display = 'none';
      viewAllContainer.style.display = 'block';
      showLessContainer.style.display = 'none';
      // Optional: Scroll back to the work section title to maintain context
      document.getElementById('work').scrollIntoView({ behavior: 'smooth' });
    });
  }
};

renderApp();
