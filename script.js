export const skills = [
    { skill: 'AI Prompt Engineering', level: 92 },
    { skill: 'Content Writing & Copywriting', level: 90 },
    { skill: 'Storytelling & Narrative Design', level: 88 },
    { skill: 'Video Prompt Writing', level: 85 },
    { skill: 'SEO Content Optimization', level: 84 },
    { skill: 'Creative Direction', level: 86 },
];

export const projects = [];

export const contacts = [
    { icon: 'ti-mail', label: 'Email', value: 'anirudhsingh795222@gmail.com' },
    { icon: 'ti-phone', label: 'Phone', value: '+91 9575086801' },
    { icon: 'ti-map-pin', label: 'Location', value: 'Vadodara, Gujarat' }
];

let selectedCategory = 'all';

export function getSelectedCategory() {
    return selectedCategory;
}

export function showSection(sectionId) {
    document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');

    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

    const sectionMap = {
        'home': 0,
        'about': 1,
        'work': 2,
        'contact': 3
    };

    const buttons = document.querySelectorAll('.nav-btn');
    if (sectionMap[sectionId] !== undefined) {
        buttons[sectionMap[sectionId]].classList.add('active');
    }

    if (sectionId === 'about') renderSkills();
    if (sectionId === 'work') renderProjects();
    if (sectionId === 'contact') renderContact();
}

export function renderSkills() {
    const container = document.getElementById('skills-container');
    container.innerHTML = skills.map(item => `
        <div class="skill-item">
            <div class="skill-header">
                <span>${item.skill}</span>
                <span>${item.level}%</span>
            </div>
            <div class="skill-bar">
                <div class="skill-fill" style="width: ${item.level}%"></div>
            </div>
        </div>
    `).join('');
}

export function renderProjects() {
    const categories = document.getElementById('categories');
    categories.innerHTML = ['all', 'prompt', 'content'].map(cat => `
        <button class="category-btn ${cat === 'all' ? 'active' : ''}" onclick="filterProjects('${cat}')">
            ${cat === 'all' ? 'All' : cat === 'prompt' ? 'Prompts' : 'Content'}
        </button>
    `).join('');

    filterProjects('all');
}

export function filterProjects(category) {
    selectedCategory = category;
    document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));

    const buttons = document.querySelectorAll('.category-btn');
    const categoryMap = ['all', 'prompt', 'content'];
    const index = categoryMap.indexOf(category);
    if (index !== -1) {
        buttons[index].classList.add('active');
    }

    const filtered = category === 'all' ? projects : projects.filter(p => p.category === category);
    const grid = document.getElementById('projects-grid');
    grid.innerHTML = filtered.map(project => `
        <div class="project-card">
            <div class="project-emoji">${project.image}</div>
            <h4 class="project-title">${project.title}</h4>
            <p class="project-desc">${project.description}</p>
            <span class="project-badge">${project.category === 'prompt' ? 'Prompt Writing' : 'Content Writing'}</span>
        </div>
    `).join('');
}

export function renderContact() {
    const container = document.getElementById('contact-items');
    container.innerHTML = contacts.map(item => `
        <div class="contact-item">
            <i class="ti ${item.icon} contact-icon"></i>
            <div class="contact-info">
                <p class="contact-label">${item.label}</p>
                <p class="contact-value">${item.value}</p>
            </div>
        </div>
    `).join('');
}

if (typeof window !== 'undefined') {
    window.showSection = showSection;
    window.filterProjects = filterProjects;
    window.renderSkills = renderSkills;
    window.renderProjects = renderProjects;
    window.renderContact = renderContact;
}
