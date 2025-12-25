import { content } from './data/portfolio.js';
import { initAboutScene } from './about-scene.js';
import './style.css';

const app = document.querySelector('#app');

// State
const state = {
    lang: 'en',
    view: 'work', // work, works, notwork, about
    workMode: 'featured' // featured, all
};

let cleanupScene = null;

// Components
const renderHeader = (t) => `
    <header class="header">
        <div class="container header-content">
            <a href="#" class="logo" data-link="work">Chang Hyun Park</a>
            <div class="header-right">
                <nav class="nav">
                    <ul class="nav-list">
                        <li><a href="#" class="nav-link ${state.view === 'work' || state.view === 'works' ? 'active' : ''}" data-link="work">Work</a></li>
                        <li><a href="#" class="nav-link ${state.view === 'notwork' ? 'active' : ''}" data-link="notwork">Not Work</a></li>
                        <li><a href="#" class="nav-link ${state.view === 'about' ? 'active' : ''}" data-link="about">About</a></li>
                    </ul>
                </nav>
                <button class="lang-toggle" aria-label="Toggle Language">
                    ${state.lang === 'en' ? 'KO' : 'EN'}
                </button>
                <button class="menu-toggle" aria-label="Toggle Menu">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="3" y="8.25" width="18" height="1.5" rx="0.75" fill="currentColor"/>
                        <rect x="3" y="14.25" width="18" height="1.5" rx="0.75" fill="currentColor"/>
                    </svg>
                </button>
            </div>
        </div>
    </header>
`;

const renderProjectCard = (project) => {
    const thumbnailContent = project.image
        ? `<div class="card-image-wrapper"><img src="${project.image}" alt="${project.title}" class="card-image" /></div>`
        : `<div class="card-image-wrapper placeholder"><span>${project.title}</span></div>`;

    return `
        <a href="${project.link}" class="project-card">
            ${thumbnailContent}
            <div class="card-info">
                <h3 class="card-title">${project.title}</h3>
                <div class="card-tags">
                    ${project.tags.map(tag => `<span>${tag}</span>`).join(' / ')}
                </div>
            </div>
        </a>
    `;
};

const renderLargeProjectCard = (project) => {
    const thumbnailContent = project.image
        ? `<div class="card-image-wrapper-large"><img src="${project.image}" alt="${project.title}" class="card-image-large" /></div>`
        : `<div class="card-image-wrapper-large placeholder"><span>${project.title}</span></div>`;

    return `
        <a href="${project.link}" class="project-card-large">
            ${thumbnailContent}
            <div class="card-info-large">
                <h3 class="card-title-large">${project.title}</h3>
                <div class="card-tags-large">
                    ${project.tags.map(tag => `<span>${tag}</span>`).join(' / ')}
                </div>
            </div>
        </a>
    `;
};

const renderListItem = (item) => `
    <a href="${item.link}" class="list-item" target="_blank">
        <span class="list-item-title">${item.title}</span>
        <span class="list-item-subtitle">${item.subtitle || ''}</span>
    </a>
`;

// Views
const views = {
    work: (t) => `
        <section class="section fade-in">
            <div class="container">
                <!-- Selected Works -->
                <h2 class="section-title">${t.work.title}</h2>
                <div class="project-grid">
                    ${t.work.items.slice(0, 4).map(renderProjectCard).join('')}
                </div>
                
                <!-- View All Button -->
                <div class="section-spacer-medium" style="display: flex; justify-content: center;">
                    <button class="view-all-btn" data-link="works">
                        View All Works
                    </button>
                </div>

                <!-- Research & Experiments -->
                <div class="section-spacer-large">
                    <h2 class="section-title">${t.research.title}</h2>
                    <div class="simple-list">
                        ${t.research.items.map(renderListItem).join('')}
                    </div>
                </div>

                <!-- Experience & Education -->
                <div class="section-spacer-large">
                    <div class="split-layout">
                        <div>
                            <h2 class="section-title">${t.experience.title}</h2>
                            <div class="experience-list">
                                ${t.experience.items.map(item => `
                                    <div class="exp-item">
                                        <span class="exp-role">${item.role}</span>
                                        <span class="exp-company">
                                            ${item.link
            ? `<a href="${item.link}" target="_blank" rel="noopener noreferrer" class="exp-link">${item.company}<svg class="external-icon" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg></a>`
            : item.company}
                                        </span>
                                        <span class="exp-desc" style="grid-column: 1 / -1; font-size: 0.9rem; color: var(--secondary-text); margin-top: 0.25rem;">${item.desc || ''}</span>
                                        <span class="exp-date">${item.date || ''}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        <div style="margin-top: 10rem;">
                            <h2 class="section-title">${t.education.title}</h2>
                            <div class="experience-list">
                                ${t.education.items.map(item => `
                                    <div class="exp-item">
                                        <span class="exp-role">${item.role}</span>
                                        <span class="exp-company">${item.company}</span>
                                        <span class="exp-desc" style="grid-column: 1 / -1; font-size: 0.9rem; color: var(--secondary-text); margin-top: 0.25rem;">${item.desc || ''}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `,
    works: (t) => `
        <section class="section fade-in">
            <div class="container">
                <div style="margin-bottom: 2rem;">
                    <button class="nav-back" data-link="work">Back to Home</button>
                </div>
                <h2 class="section-title">All Works</h2>
                <div class="project-list-large">
                    ${t.work.items.map(renderLargeProjectCard).join('')}
                </div>
            </div>
        </section>
    `,
    notwork: (t) => `
        <section class="section fade-in" style="padding: 0;">
            <div class="split-screen-container">
                ${t.notwork.items.map((item, index) => `
                    <a href="${item.link}" class="split-item">
                        <div class="split-item-scene" id="scene-${index}"></div>
                        <div class="split-item-content">
                            <h2 class="split-item-title">${item.title}</h2>
                        </div>
                    </a>
                `).join('')}
            </div>
        </section>
    `,
    about: (t) => `
        <section class="section fade-in">
            <div class="container">
                <div class="about-split-layout">
                    <!-- Left Column: Scene + Text -->
                    <div class="about-left-col">
                        <div class="about-scene-wrapper">
                            <div id="about-scene-container"></div>
                        </div>
                        <div class="about-text-content">
                            <h2 class="about-name">${t.hero.title}</h2>
                            <h3 class="about-role">${t.hero.subtitle}</h3>
                            <div class="about-bio">
                                ${t.about.content}
                            </div>
                            <div class="about-footer-small">
                                ${t.footer}
                            </div>
                        </div>
                    </div>

                    <!-- Right Column: Image -->
                    <div class="about-right-col">
                         <!-- Use a valid image path. Using placeholder if specific one isn't known, 
                              but previous context showed /profile.jpg usage possible. 
                              I'll use a placeholder from the provided content or assumed /profile.jpg -->
                        <img src="/profile.jpg" alt="Profile" class="about-profile-img" />
                    </div>
                </div>
            </div>
        </section>
    `,
};

// Main Render
const render = () => {
    // Cleanup previous scene(s)
    if (cleanupScene) {
        cleanupScene();
        cleanupScene = null;
    }
    // Cleanup list scenes
    if (window.cleanupScenes) {
        window.cleanupScenes.forEach(cleanup => cleanup());
        window.cleanupScenes = [];
    }

    const t = content[state.lang];

    app.innerHTML = `
        ${renderHeader(t)}
        <div class="mobile-menu-overlay">
            <nav class="mobile-nav">
                <ul class="mobile-nav-list">
                    <li><a href="#" class="mobile-nav-link" data-link="work">Work</a></li>
                    <li><a href="#" class="mobile-nav-link" data-link="notwork">Not Work</a></li>
                    <li><a href="#" class="mobile-nav-link" data-link="about">About</a></li>
                </ul>
            </nav>
        </div>
        <main class="main-content">
            ${views[state.view](t)}
        </main>
    `;

    // Initialize 3D Scene if in About view
    if (state.view === 'about') {
        const container = document.getElementById('about-scene-container');
        if (container) {
            const { cleanup } = initAboutScene(container, {
                color1: 0x3b82f6,
                color2: 0x1e1b4b,
                enableFill: true // Explicitly enable fill for breathing
            });
            cleanupScene = cleanup;
        }
    }

    // Initialize 3D Scenes if in Not Work view
    if (state.view === 'notwork') {
        const scenes = [
            { id: 'scene-0', color1: 0x3b82f6, color2: 0x1e1b4b }, // Blue
            { id: 'scene-1', color1: 0x3b82f6, color2: 0x1e1b4b }  // Blue
        ];

        window.cleanupScenes = [];

        scenes.forEach((config, index) => {
            const container = document.getElementById(config.id);
            if (container) {
                const { cleanup, setHover } = initAboutScene(container, {
                    color1: config.color1,
                    color2: config.color2,
                    interactionMode: 'hover'
                });
                window.cleanupScenes.push(cleanup);

                // Attach interaction to the parent link
                // The parent link is the .split-item
                // We can find it by traversing up or querying.
                // Since we are iterating scenes map to items map, we can assume structure.
                // Better yet, just select by container parent.
                const parentItem = container.closest('.split-item');
                if (parentItem) {
                    parentItem.addEventListener('mouseenter', () => setHover(true));
                    parentItem.addEventListener('mouseleave', () => setHover(false));
                }
            }
        });
    }

    // Attach Events
    document.querySelectorAll('a[data-link], button[data-link]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const view = e.currentTarget.dataset.link;

            // Close mobile menu if open
            document.body.classList.remove('menu-open');

            if (view && views[view]) {
                navigateTo(view);
            }
        });
    });

    // Language Toggle
    document.querySelector('.lang-toggle').addEventListener('click', () => {
        state.lang = state.lang === 'en' ? 'ko' : 'en';
        render();
    });

    // Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            document.body.classList.toggle('menu-open');
        });
    }
};

// Navigation
const navigateTo = (view) => {
    state.view = view;
    const url = new URL(window.location);
    url.searchParams.set('view', view);
    window.history.pushState({ view }, '', url);
    render();
    window.scrollTo(0, 0);
};

const handleRoute = () => {
    const url = new URL(window.location);
    const view = url.searchParams.get('view');
    if (view && views[view]) {
        state.view = view;
    } else {
        // Default view
        state.view = 'work';
        const newUrl = new URL(window.location);
        newUrl.searchParams.set('view', 'work');
        window.history.replaceState({ view: 'work' }, '', newUrl);
    }
    render();
};

// Handle browser back/forward buttons
window.addEventListener('popstate', (event) => {
    if (event.state && event.state.view) {
        state.view = event.state.view;
        render();
    } else {
        handleRoute();
    }
});

// Initialize
handleRoute();
