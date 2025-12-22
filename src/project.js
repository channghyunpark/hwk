import { projectData } from './data/projects.js';
import './style.css'

const app = document.querySelector('#project-app');

// Get project ID from URL
const urlParams = new URLSearchParams(window.location.search);
const projectId = urlParams.get('id');

// Apply theme
let currentTheme = localStorage.getItem('theme') || 'dark';
if (projectId === 'djing') {
  currentTheme = 'dark';
}
document.documentElement.setAttribute('data-theme', currentTheme);

// Apply simplified gradient for detail pages
document.body.classList.add('project-detail-page-body');
const lang = urlParams.get('lang') || 'en';

const renderHero = (t) => `
    <section class="project-hero">
        <div class="container project-hero-content">
            <h1 class="project-hero-title">${t.title}</h1>
            ${t.subtitle ? `
            <div class="tags project-hero-tags">
                ${t.subtitle.split('/').map(tag => `<span class="tag">${tag.trim()}</span>`).join('')}
            </div>` : ''}
            
            ${(t.year || t.role || t.tools || t.advisor) ? `
            <div class="project-meta-grid">
                ${t.year ? `
                <div class="meta-item">
                    <span class="meta-label">Year</span>
                    <span class="meta-value">${t.year}</span>
                </div>` : ''}
                ${t.role ? `
                <div class="meta-item">
                    <span class="meta-label">Role</span>
                    <span class="meta-value">${t.role}</span>
                </div>` : ''}
                ${t.advisor ? `
                <div class="meta-item">
                    <span class="meta-label">Advisor</span>
                    <span class="meta-value">${t.advisor}</span>
                </div>` : ''}
                ${t.tools ? `
                <div class="meta-item">
                    <span class="meta-label">Tools</span>
                    <span class="meta-value">${t.tools}</span>
                </div>` : ''}
            </div>` : ''}
        </div>
    </section>
`;

const renderContent = (sections) => {
  return sections.map(section => {
    if (section.type === 'text') {
      return `
                <section class="content-block text-block">
                    <div class="container">
                        <p class="project-text">${section.content}</p>
                    </div>
                </section>
            `;
    } else if (section.type === 'image') {
      return `
                <section class="content-block image-block full-width-media">
                    <div class="container">
                        <img src="${section.src}" alt="Project Image" class="project-image" />
                    </div>
                </section>
            `;
    } else if (section.type === 'embed') {
      return `
                <section class="content-block embed-block full-width-media">
                    <div class="container">
                        <div class="project-embed-container">
                            <iframe src="${section.src}" class="project-embed" frameborder="0" allowfullscreen></iframe>
                        </div>
                        ${section.caption ? `<p class="media-caption">${section.caption}</p>` : ''}
                    </div>
                </section>
            `;
    }
    return '';
  }).join('');
};

const renderProject = () => {
  const data = projectData[projectId];

  if (!data) {
    app.innerHTML = '<div class="container"><p>Project not found.</p></div>';
    return;
  }

  const t = data[lang];

  app.innerHTML = `
    <div class="project-detail-page">
      <header class="project-header">
        <div class="container">
          <a href="/index.html" class="back-link" onclick="if(history.length > 1) { history.back(); return false; }">← ${t.back}</a>
        </div>
      </header>
      
      <main>
        ${renderHero(t)}
        ${renderContent(t.sections)}
      </main>
      
      <footer class="footer">
        <div class="container">
          <p>© 2025 Chang Hyun Park. All rights reserved.</p>
        </div>
      </footer>
    </div>
  `;
};

renderProject();
