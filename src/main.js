import './style.css'

const app = document.querySelector('#app');

const content = {
  en: {
    nav: {
      education: 'Education',
      design: 'Design',
      business: 'Business',
      art: 'Art'
    },
    hero: {
      title: 'Chang Hyun Park',
      subtitle: 'Industrial Design & Technology Management',
      intro: 'I am a designer who solves problems through logical thinking and creates emotional experiences. I bridge the gap between design and technology.'
    },
    education: {
      title: 'Education',
      kaist: {
        title: 'KAIST',
        major: 'B.S. in Industrial Design',
        doubleMajor: 'Double Major in School of Business and Technology Management',
        minor: 'Minor in Industrial & Systems Engineering'
      },
      highschool: {
        title: 'Changwon Science High School',
        desc: 'Early Graduation (2 Years)'
      }
    },
    design: {
      title: 'Design',
      problemSolving: {
        title: 'Problem Solving Design',
        desc: 'Human-Centered, Impact, Double Diamond, Engineering Competency',
        projects: [
          { title: 'Graduation Thesis', tags: ['Thesis'] },
          { title: 'Design for Disaster', tags: ['Product Design', 'Working Prototype', 'IDEA Target'] },
          { title: 'Mobility', tags: ['Product Design', 'Concept'] },
          { title: 'Finance UX', tags: ['User Research', 'iF Target'] },
          { title: 'RoF System', tags: ['User Research', 'CHI Target', 'AI Agent', 'CIDR'] },

        ]
      },
      affective: {
        title: 'Affective Design',
        desc: 'Emotional, Expressive, Aesthetic, Experimental, Artistic',
        projects: [
          { title: 'ARTIFIT', tags: ['Interaction', 'Working Prototype'], image: '/artifit.png' },
          { title: 'Lamp Scale', tags: ['Interaction', 'Working Prototype'], image: '/lampscale.png' },
          { title: 'Time', tags: ['Interaction', 'Working Prototype'] },
          { title: 'Multi-grid Typing Tool', tags: ['Interaction', 'Web'], link: '/project/?id=letters' },
          { title: 'DSLR Camera Trophy', tags: ['Concept'], image: '/dslr_trophy.png' },
          { title: 'Axil', tags: ['Product', 'Concept'], image: '/axil.png' },
          { title: 'Flura', tags: ['Product', 'Concept'], image: '/flura.png' },
          { title: 'Interactive Space', tags: ['Interactive Artwork', 'Working Prototype', 'Artwork'], image: '/interactivespace.png' }
        ]
      }
    },
    business: {
      title: 'Business',
      desc: 'Logical Thinking, Proactiveness, Communication',
      items: [
        { title: 'KEARNEY', subtitle: 'Internship' },
        { title: 'Artforyou', subtitle: 'Internship' },
        { title: 'MSK', subtitle: 'New Business Customer Analysis' },
        { title: 'ICISTS', list: ['Documentary Film', 'Recruiting Fair'] }
      ]
    },
    art: {
      title: 'Art',
      items: [
        { title: 'Painting', subtitle: 'Hobby, Studying Individually, Archiving' },
        { title: 'DJing', subtitle: 'Exhibition' }
      ]
    },
    footer: '© 2025 Chang Hyun Park. All rights reserved.'
  },
  ko: {
    nav: {
      education: '학력',
      design: '디자인',
      business: '비즈니스',
      art: '예술'
    },
    hero: {
      title: '박창현',
      subtitle: '산업디자인 & 기술경영',
      intro: '삶을 대하는 태도로서 디자인을 바라봅니다.<br/>공학, 경영, 예술을 넘나들며 익힌 언어들을 디자인의 도구로 소화하고,<br/>사람을 위한 디자인과 사람이 필요로 하는 디자인 모두에 관심을 둡니다.<br/><br/>건강하고 지속가능한 삶과 작업,<br/>그 두 가지를 원천으로 삼는 일들을 꾸려가고자 합니다.'
    },
    education: {
      title: '학력',
      kaist: {
        title: 'KAIST (한국과학기술원)',
        major: '산업디자인 학사',
        doubleMajor: '기술경영학부 복수전공',
        minor: '산업및시스템공학과 부전공'
      },
      highschool: {
        title: '창원과학고등학교',
        desc: '조기졸업 (2년)'
      }
    },
    design: {
      title: '디자인',
      problemSolving: {
        title: '문제 해결 디자인',
        desc: '인간 중심, 임팩트, 더블 다이아몬드, 공학적 역량',
        projects: [
          { title: '졸업 연구', tags: ['Thesis'] },
          { title: '재난을 위한 디자인', tags: ['제품 디자인', '워킹 프로토타입', 'IDEA 타겟'] },
          { title: '모빌리티', tags: ['제품 디자인', '컨셉'] },
          { title: '금융 UX', tags: ['사용자 리서치', 'iF 타겟'] },
          { title: 'RoF 시스템', tags: ['사용자 리서치', 'CHI 타겟', 'AI 에이전트', 'CIDR'] },

        ]
      },
      affective: {
        title: '감성 디자인',
        desc: '감성적, 표현적, 심미적, 실험적, 예술적',
        projects: [
          { title: 'ARTIFIT', tags: ['인터랙션', '워킹 프로토타입'], image: '/artifit.png' },
          { title: 'Lamp Scale', tags: ['인터랙션', '워킹 프로토타입'], image: '/lampscale.png' },
          { title: 'Time', tags: ['Interaction', 'Working Prototype'] },
          { title: 'Multi-grid Typing Tool', tags: ['Interaction', '웹'], link: '/project/?id=letters' },
          { title: 'DSLR 카메라 트로피', tags: ['컨셉'], image: '/dslr_trophy.png' },
          { title: 'Axil', tags: ['제품', '컨셉'], image: '/axil.png' },
          { title: 'Flura', tags: ['제품', '컨셉'], image: '/flura.png' },
          { title: '인터랙티브 스페이스', tags: ['인터랙티브 아트워크', '워킹 프로토타입', '아트워크'], image: '/interactivespace.png' }
        ]
      }
    },
    business: {
      title: '비즈니스',
      desc: '논리적 사고, 주도성, 커뮤니케이션',
      items: [
        { title: 'KEARNEY', subtitle: '인턴십' },
        { title: '널위한문화예술', subtitle: '인턴십' },
        { title: 'MSK', subtitle: '신사업 고객 분석' },
        { title: 'ICISTS', list: ['다큐멘터리 필름', '리크루팅 페어'] }
      ]
    },
    art: {
      title: '예술',
      items: [
        { title: '페인팅', subtitle: '취미, 개인 연구, 아카이빙' },
        { title: '디제잉', subtitle: '전시' }
      ]
    },
    footer: '© 2025 박창현. All rights reserved.'
  }
};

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
            <li><a href="#design" class="nav-link">${t.nav.design}</a></li>
            <li><a href="#business" class="nav-link">${t.nav.business}</a></li>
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
    return `<a href="${project.link}" class="project-card clickable" target="_blank">${cardContent}</a>`;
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
      <section id="education" class="section">
        <div class="container">
          <h2 class="section-title">${t.education.title}</h2>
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
      </section>

      <section id="design" class="section">
        <div class="container">
          <h2 class="section-title">${t.design.title}</h2>
          
          <div class="subsection">
            <h3 class="subsection-title">${t.design.problemSolving.title}</h3>
            <p class="subsection-desc">${t.design.problemSolving.desc}</p>
            <div class="grid design-grid">
              ${t.design.problemSolving.projects.map(renderProjectCard).join('')}
            </div>
          </div>

          <div class="subsection">
            <h3 class="subsection-title">${t.design.affective.title}</h3>
            <p class="subsection-desc">${t.design.affective.desc}</p>
            <div class="grid design-grid">
              ${t.design.affective.projects.map(renderProjectCard).join('')}
            </div>
          </div>
        </div>
      </section>

      <section id="business" class="section">
        <div class="container">
          <h2 class="section-title">${t.business.title}</h2>
          <p class="subsection-desc">${t.business.desc}</p>
          <div class="grid education-grid">
            ${t.business.items.map(item => `
              <div class="card">
                <h3 class="card-title">${item.title}</h3>
                ${item.subtitle ? `<p class="card-subtitle">${item.subtitle}</p>` : ''}
                ${item.list ? `<ul class="project-list">${item.list.map(l => `<li>${l}</li>`).join('')}</ul>` : ''}
              </div>
            `).join('')}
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
