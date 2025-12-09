import './style.css'

const app = document.querySelector('#project-app');

// Get project ID from URL
const urlParams = new URLSearchParams(window.location.search);
const projectId = urlParams.get('id');
const lang = urlParams.get('lang') || 'en';

const projectData = {
    letters: {
        en: {
            title: 'Multi-grid Typing Tool',
            subtitle: 'Interaction / Web',
            desc: 'This project explores the relationship between grid systems and typography. It allows users to type and interact with letters in a dynamic, multi-grid environment.',
            back: 'Back to Portfolio'
        },
        ko: {
            title: 'Multi-grid Typing Tool',
            subtitle: '인터랙션 / 웹',
            desc: '이 프로젝트는 그리드 시스템과 타이포그래피의 관계를 탐구합니다. 사용자가 역동적인 멀티 그리드 환경에서 글자를 입력하고 상호작용할 수 있습니다.',
            back: '포트폴리오로 돌아가기'
        },
        embedUrl: '/letters_project/index.html'
    }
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
          <a href="/index.html" class="back-link">← ${t.back}</a>
        </div>
      </header>
      
      <main>
        <div class="container">
          <section class="project-intro">
            <h1 class="project-detail-title">${t.title}</h1>
            <p class="project-detail-subtitle">${t.subtitle}</p>
            <p class="project-detail-desc">${t.desc}</p>
          </section>
        </div>

        <section class="project-embed-wrapper">
          <div class="project-embed-container">
            <iframe src="${data.embedUrl}" class="project-embed" frameborder="0" allowfullscreen></iframe>
          </div>
        </section>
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
