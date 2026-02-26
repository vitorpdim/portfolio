import { personalInfo, education, skills, experiences, projects } from './src/data.js';

document.addEventListener('DOMContentLoaded', () => {
  initializeApp();
});

function initializeApp() {
  renderPersonalInfo();
  renderEducation();
  renderExperiences();
  renderProjects();
  renderSkills();
  setupProjectFilters();
  setupNavigation();
  updateCurrentYear();
  showGreeting();
}

function renderPersonalInfo() {
  document.getElementById('heroBio').textContent = personalInfo.bio;
  document.getElementById('aboutBio').textContent = personalInfo.bio;

  document.getElementById('emailLink').href = `mailto:${personalInfo.email}`;
  document.getElementById('emailText').textContent = personalInfo.email;

  document.getElementById('telefoneLink').href = `https://wa.me/${personalInfo.phone.replace(/\D/g, '')}`;
  document.getElementById('telefoneText').textContent = personalInfo.phone;

  document.getElementById('linkedinLink').href = personalInfo.linkedin;
  document.getElementById('githubLink').href = personalInfo.github;
}

function renderEducation() {
  const educationList = document.getElementById('educationList');

  for (let i = 0; i < education.length; i++) {
    const edu = education[i];
    const educationItem = createEducacaoElement(edu);
    educationList.appendChild(educationItem);
  }
}

function createEducacaoElement(edu) {
  const item = document.createElement('div');
  item.className = 'education-item';

  item.innerHTML = `
    <div class="education-course">${edu.course}</div>
    <div class="education-institution">${edu.institution}</div>
    <div class="education-period">${edu.period}</div>
  `;

  return item;
}

function renderExperiences() {
  const experienceList = document.getElementById('experienceList');

  for (let i = 0; i < experiences.length; i++) {
    const exp = experiences[i];
    const expCard = createExperienceCard(exp);
    experienceList.appendChild(expCard);
  }
}

function createExperienceCard(exp) {
  const card = document.createElement('div');
  card.className = 'experience-card';

  const techsHtml = exp.techs.map(tech => `<span class="tech-tag">${tech}</span>`).join('');

  card.innerHTML = `
    <div class="experience-header">
      <div>
        <div class="experience-title">${exp.title}</div>
        <div class="experience-company">${exp.company}</div>
      </div>
      <div class="experience-period">${exp.period}</div>
    </div>
    <p class="experience-description">${exp.description}</p>
    <div class="experience-techs">${techsHtml}</div>
  `;

  return card;
}

function renderProjects() {
  const projectsList = document.getElementById('projectsList');

  for (let i = 0; i < projects.length; i++) {
    const project = projects[i];
    const projectCard = createProjectCard(project);
    projectsList.appendChild(projectCard);
  }
}

function createProjectCard(project) {
  const card = document.createElement('div');
  card.className = 'project-card';
  card.dataset.category = project.category;

  const techsHtml = project.techs.map(tech => `<span class="tech-tag">${tech}</span>`).join('');

  let linksHtml = '';
  if (project.links.github) {
    linksHtml += `
      <a href="${project.links.github}" class="project-link" target="_blank" rel="noopener noreferrer">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
          <path d="M9 18c-4.51 2-5-2-7-2"/>
        </svg>
        GitHub
      </a>
    `;
  }

  if (project.links.demo) {
    const isDownload = project.links.demo.includes('/releases');
    const linkText = isDownload ? 'Download' : 'Demo';
    const icon = isDownload ? `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
        <polyline points="7 10 12 15 17 10"/>
        <line x1="12" x2="12" y1="15" y2="3"/>
      </svg>
    ` : `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
        <polyline points="15 3 21 3 21 9"/>
        <line x1="10" x2="21" y1="14" y2="3"/>
      </svg>
    `;

    linksHtml += `
      <a href="${project.links.demo}" class="project-link" target="_blank" rel="noopener noreferrer">
        ${icon}
        ${linkText}
      </a>
    `;
  }

  card.innerHTML = `
    <div class="project-header">
      <h3 class="project-name">${project.name}</h3>
      <span class="project-category">${project.category}</span>
    </div>
    <p class="project-description">${project.description}</p>
    <div class="project-techs">${techsHtml}</div>
    <div class="project-links">${linksHtml}</div>
  `;

  return card;
}

function setupProjectFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filterValue = button.dataset.filter;

      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      filterProjects(filterValue, projectCards);
    });
  });
}

function filterProjects(filterValue, projectCards) {
  for (let i = 0; i < projectCards.length; i++) {
    const card = projectCards[i];
    const category = card.dataset.category;

    if (filterValue === 'all') {
      card.classList.remove('hidden');
    } else {
      if (category === filterValue) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    }
  }
}

function renderSkills() {
  const technicalList = document.getElementById('technicalSkillsList');
  const softList = document.getElementById('softSkillsList');

  skills.technical.forEach(skill => {
    const skillItem = createSkillElement(skill);
    technicalList.appendChild(skillItem);
  });

  skills.soft.forEach(skill => {
    const skillItem = createSkillElement(skill);
    softList.appendChild(skillItem);
  });
}

function createSkillElement(skillName) {
  const item = document.createElement('div');
  item.className = 'skill-item';
  item.textContent = skillName;
  return item;
}

function setupNavigation() {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
    });
  });

  window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
      navbar.style.backgroundColor = 'rgba(2, 6, 23, 0.98)';
    } else {
      navbar.style.backgroundColor = 'rgba(2, 6, 23, 0.95)';
    }
  });
}

function updateCurrentYear() {
  const currentYear = new Date().getFullYear();
  document.getElementById('currentYear').textContent = currentYear;
}

function showGreeting() {
  const hour = new Date().getHours();
  let greeting = '';

  if (hour >= 5 && hour < 12) {
    greeting = 'Bom dia!';
  } else if (hour >= 12 && hour < 18) {
    greeting = 'Boa tarde!';
  } else {
    greeting = 'Boa noite!';
  }

  console.log(`${greeting} Bem-vindo ao meu portfolio`);
}
