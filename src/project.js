import { projectData } from './data/projects.js';
import './style.css'

const app = document.querySelector('#project-app');

// Apply theme
const currentTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', currentTheme);

// Get project ID from URL
const urlParams = new URLSearchParams(window.location.search);
const projectId = urlParams.get('id');
const lang = urlParams.get('lang') || 'en';

const renderHero = (t) => `
    <section class="project-hero">
        <div class="container project-hero-content">
            <h1 class="project-hero-title">${t.title}</h1>
            <div class="tags project-hero-tags">
                ${t.subtitle.split('/').map(tag => `<span class="tag">${tag.trim()}</span>`).join('')}
            </div>
            
            <div class="project-meta-grid">
                <div class="meta-item">
                    <span class="meta-label">Year</span>
                    <span class="meta-value">${t.year}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">Role</span>
                    <span class="meta-value">${t.role}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">Tools</span>
                    <span class="meta-value">${t.tools}</span>
                </div>
            </div>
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
