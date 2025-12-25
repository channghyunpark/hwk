import { projectData } from './data/projects.js';
import { content } from './data/portfolio.js';
import './style.css';

const app = document.querySelector('#project-app');
const urlParams = new URLSearchParams(window.location.search);
const projectId = urlParams.get('id');
const lang = urlParams.get('lang') || 'en';

const renderHero = (t) => `
    <header class="project-header">
        <div class="container">
            <div class="project-title-wrapper">
                <div class="project-subtitle">${t.subtitle || 'Project'}</div>
                <h1 class="project-title-large">${t.title}</h1>
            </div>
            
            <div class="project-meta-grid">
                <div class="meta-column">
                    <span class="meta-label">Year</span>
                    <span class="meta-value">${t.year || '-'}</span>
                </div>
                <div class="meta-column">
                    <span class="meta-label">Role</span>
                    <span class="meta-value">${t.role || '-'}</span>
                </div>
                <div class="meta-column">
                    <span class="meta-label">Tools</span>
                    <span class="meta-value">${t.tools || '-'}</span>
                </div>
                <div class="meta-column">
                    <span class="meta-label">Client / Context</span>
                    <span class="meta-value">${t.advisor || 'Personal Project'}</span>
                </div>
            </div>
        </div>
    </header>
`;

const renderContent = (sections) => {
    return sections.map(section => {
        if (section.type === 'text') {
            return `
                <section class="content-block text-block">
                    <div class="container">
                        <div class="text-content-wrapper">
                            <p>${section.content}</p>
                        </div>
                    </div>
                </section>
            `;
        } else if (section.type === 'image') {
            return `
                <section class="content-block image-block">
                    <div class="container full-width-container">
                        <img src="${section.src}" alt="Project Image" loading="lazy" />
                        ${section.caption ? `<p class="caption">${section.caption}</p>` : ''}
                    </div>
                </section>
            `;
        } else if (section.type === 'embed') {
            return `
                <section class="content-block embed-block">
                    <div class="container full-width-container">
                        <div class="embed-wrapper">
                            <iframe src="${section.src}" frameborder="0" allowfullscreen></iframe>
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
        app.innerHTML = `
            <div class="container" style="padding-top: 10rem; text-align: center;">
                <h1>Project not found</h1>
                <a href="/" class="btn-link">Back to Home</a>
            </div>
        `;
        return;
    }

    const t = data[lang];

    // Find next project
    // We look in content[lang].work.items
    // item.link looks like '/project/?id=artifit'
    // We need to match 'artifit' with projectId
    const workItems = content[lang].work.items;
    const currentIndex = workItems.findIndex(item => item.link.includes(`id=${projectId}`));

    let nextLink = '/';
    // If found and not only one item
    if (currentIndex !== -1 && workItems.length > 1) {
        const nextIndex = (currentIndex + 1) % workItems.length;
        nextLink = workItems[nextIndex].link;
    }

    app.innerHTML = `
        <nav class="global-nav">
            <div class="container">
                <a href="/" class="nav-back">Back</a>
            </div>
        </nav>
        ${renderHero(t)}
        <main class="project-content">
            ${renderContent(t.sections)}
        </main>
        <footer class="project-footer">
            <div class="container">
                <a href="${nextLink}" class="btn-link-next">Next Project &rarr;</a>
            </div>
        </footer>
    `;
};

renderProject();
