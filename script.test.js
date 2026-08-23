import { beforeEach, describe, expect, it } from 'vitest';
import {
  skills,
  projects,
  contacts,
  getSelectedCategory,
  showSection,
  renderSkills,
  renderProjects,
  filterProjects,
  renderContact,
} from './script.js';

function setupDom() {
  document.body.innerHTML = `
    <nav>
      <button class="nav-btn active">Home</button>
      <button class="nav-btn">About</button>
      <button class="nav-btn">Work</button>
      <button class="nav-btn">Contact</button>
    </nav>
    <section id="home" class="active"></section>
    <section id="about"><div id="skills-container"></div></section>
    <section id="work">
      <div id="categories"></div>
      <div id="projects-grid"></div>
    </section>
    <section id="contact"><div id="contact-items"></div></section>
  `;
}

beforeEach(() => {
  setupDom();
});

describe('data', () => {
  it('exposes skills, projects, and contacts with expected shapes', () => {
    expect(skills.length).toBe(6);
    skills.forEach(s => {
      expect(typeof s.skill).toBe('string');
      expect(s.level).toBeGreaterThanOrEqual(0);
      expect(s.level).toBeLessThanOrEqual(100);
    });

    expect(projects.length).toBe(6);
    projects.forEach(p => {
      expect(['prompt', 'content']).toContain(p.category);
      expect(p.title).toBeTruthy();
      expect(p.description).toBeTruthy();
    });

    expect(contacts.map(c => c.label)).toEqual(['Email', 'Phone', 'Location']);
  });
});

describe('showSection', () => {
  it('activates the requested section and deactivates the rest', () => {
    showSection('about');

    expect(document.getElementById('about').classList.contains('active')).toBe(true);
    expect(document.getElementById('home').classList.contains('active')).toBe(false);
    expect(document.getElementById('work').classList.contains('active')).toBe(false);
    expect(document.getElementById('contact').classList.contains('active')).toBe(false);
  });

  it('highlights the matching nav button', () => {
    showSection('work');

    const buttons = [...document.querySelectorAll('.nav-btn')];
    expect(buttons.map(b => b.classList.contains('active'))).toEqual([false, false, true, false]);
  });

  it('renders skills when navigating to about', () => {
    showSection('about');
    expect(document.querySelectorAll('#skills-container .skill-item').length).toBe(skills.length);
  });

  it('renders projects when navigating to work', () => {
    showSection('work');
    expect(document.querySelectorAll('#projects-grid .project-card').length).toBe(projects.length);
  });

  it('renders contact items when navigating to contact', () => {
    showSection('contact');
    expect(document.querySelectorAll('#contact-items .contact-item').length).toBe(contacts.length);
  });

  it('leaves nav highlighting unchanged for an unknown section id', () => {
    document.body.innerHTML += '<section id="extra"></section>';
    showSection('extra');

    expect(document.getElementById('extra').classList.contains('active')).toBe(true);
    const buttons = [...document.querySelectorAll('.nav-btn')];
    expect(buttons.every(b => !b.classList.contains('active'))).toBe(true);
  });
});

describe('renderSkills', () => {
  it('renders one item per skill with name, percentage, and bar width', () => {
    renderSkills();

    const items = [...document.querySelectorAll('.skill-item')];
    expect(items.length).toBe(skills.length);

    items.forEach((item, i) => {
      expect(item.querySelector('.skill-header').textContent).toContain(skills[i].skill);
      expect(item.querySelector('.skill-header').textContent).toContain(`${skills[i].level}%`);
      expect(item.querySelector('.skill-fill').style.width).toBe(`${skills[i].level}%`);
    });
  });
});

describe('renderProjects', () => {
  it('renders the three category buttons with All active by default', () => {
    renderProjects();

    const buttons = [...document.querySelectorAll('.category-btn')];
    expect(buttons.map(b => b.textContent.trim())).toEqual(['All', 'Prompts', 'Content']);
    expect(buttons[0].classList.contains('active')).toBe(true);
  });

  it('shows all projects by default', () => {
    renderProjects();
    expect(document.querySelectorAll('.project-card').length).toBe(projects.length);
  });
});

describe('filterProjects', () => {
  beforeEach(() => {
    renderProjects();
  });

  it('filters to prompt projects and marks the Prompts button active', () => {
    filterProjects('prompt');

    expect(getSelectedCategory()).toBe('prompt');
    const cards = [...document.querySelectorAll('.project-card')];
    expect(cards.length).toBe(projects.filter(p => p.category === 'prompt').length);
    cards.forEach(card => {
      expect(card.querySelector('.project-badge').textContent).toBe('Prompt Writing');
    });

    const buttons = [...document.querySelectorAll('.category-btn')];
    expect(buttons.map(b => b.classList.contains('active'))).toEqual([false, true, false]);
  });

  it('filters to content projects', () => {
    filterProjects('content');

    expect(getSelectedCategory()).toBe('content');
    const cards = [...document.querySelectorAll('.project-card')];
    expect(cards.length).toBe(projects.filter(p => p.category === 'content').length);
    cards.forEach(card => {
      expect(card.querySelector('.project-badge').textContent).toBe('Content Writing');
    });
  });

  it('returns to all projects when All is selected again', () => {
    filterProjects('content');
    filterProjects('all');

    expect(getSelectedCategory()).toBe('all');
    expect(document.querySelectorAll('.project-card').length).toBe(projects.length);
  });

  it('shows no cards and no active button for an unknown category', () => {
    filterProjects('bogus');

    expect(getSelectedCategory()).toBe('bogus');
    expect(document.querySelectorAll('.project-card').length).toBe(0);
    const buttons = [...document.querySelectorAll('.category-btn')];
    expect(buttons.every(b => !b.classList.contains('active'))).toBe(true);
  });

  it('renders project title, description, and emoji on each card', () => {
    filterProjects('all');

    const cards = [...document.querySelectorAll('.project-card')];
    cards.forEach((card, i) => {
      expect(card.querySelector('.project-title').textContent).toBe(projects[i].title);
      expect(card.querySelector('.project-desc').textContent).toBe(projects[i].description);
      expect(card.querySelector('.project-emoji').textContent).toBe(projects[i].image);
    });
  });
});

describe('renderContact', () => {
  it('renders each contact with label, value, and icon class', () => {
    renderContact();

    const items = [...document.querySelectorAll('.contact-item')];
    expect(items.length).toBe(contacts.length);

    items.forEach((item, i) => {
      expect(item.querySelector('.contact-label').textContent).toBe(contacts[i].label);
      expect(item.querySelector('.contact-value').textContent).toBe(contacts[i].value);
      expect(item.querySelector('i').classList.contains(contacts[i].icon)).toBe(true);
    });
  });
});

describe('window bindings', () => {
  it('exposes handlers used by inline onclick attributes', () => {
    expect(window.showSection).toBe(showSection);
    expect(window.filterProjects).toBe(filterProjects);
    expect(window.renderSkills).toBe(renderSkills);
    expect(window.renderProjects).toBe(renderProjects);
    expect(window.renderContact).toBe(renderContact);
  });
});
