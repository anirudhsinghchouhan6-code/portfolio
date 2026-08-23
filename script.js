export const skills = [
    { skill: 'AI Prompt Engineering', level: 92 },
    { skill: 'Content Writing & Copywriting', level: 90 },
    { skill: 'Storytelling & Narrative Design', level: 88 },
    { skill: 'Video Prompt Writing', level: 85 },
    { skill: 'SEO Content Optimization', level: 84 },
    { skill: 'Creative Direction', level: 86 },
];

export const projects = [
    { id: 1, title: 'AI Video Prompt Suite', category: 'prompt', description: 'Created detailed prompts for Runway, Pika Labs, and Kling AI for cinematic video generation', image: '🎬' },
    { id: 2, title: 'SaaS Marketing Campaign', category: 'content', description: 'Crafted SEO-optimized landing page copy and email sequences for B2B startup', image: '📧' },
    { id: 3, title: 'Animated Explainer Prompts', category: 'prompt', description: 'Designed visual narrative prompts for AI animation tools producing 3D motion content', image: '✨' },
    { id: 4, title: 'E-commerce Product Copy', category: 'content', description: 'Wrote compelling product descriptions and CTAs that increased conversion rates by 45%', image: '🛍️' },
    { id: 5, title: 'AI Image Prompt Collection', category: 'prompt', description: 'Engineered 200+ prompts for text-to-image generation with detailed scene planning', image: '🎨' },
    { id: 6, title: 'Blog Content Series', category: 'content', description: 'Created 30+ SEO-optimized blog posts covering AI tools, prompt engineering, and digital trends', image: '📝' },
];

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
