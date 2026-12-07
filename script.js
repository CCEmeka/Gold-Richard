// Editable studio content. Replace concept cards and event placeholders with approved agency material.
const projects = [
  { title: 'The Modern Muse', category: 'Photography', image: 'photo-1534528741775-53994a69daeb', description: 'An editorial portrait direction exploring presence, texture and natural light.' },
  { title: 'After the Light', category: 'Film', image: 'photo-1485846234645-a62644f84728', description: 'A cinematic visual study in atmosphere, movement and the in-between moments.' },
  { title: 'Form & Function', category: 'Branding', image: 'photo-1494438639946-1ebd1d20bf85', description: 'A considered visual identity concept built around clarity, material and restraint.' },
  { title: 'The Gathering', category: 'Events', image: 'photo-1511795409834-ef04bbd61622', description: 'An event-storytelling concept capturing energy, connection and detail.' },
  { title: 'New Perspectives', category: 'Design', image: 'photo-1541701494587-cb58502866ab', description: 'A graphic exploration of form, color and a forward-looking visual language.' },
  { title: 'Earth, In Motion', category: 'Film', image: 'photo-1470252649378-9c29740c9fa8', description: 'A visual concept celebrating landscape, light and the beauty of a changing frame.' }
];
const services = [
  ['Photography', 'Portraits, campaigns, products and events—captured with a clear point of view and attention to the details that matter.'],
  ['Film & videography', 'From concept and production through to the final cut, we craft films and moving images with feeling and purpose.'],
  ['Event coverage & production', 'Thoughtful coverage and multimedia support for gatherings, launches, celebrations and live experiences.'],
  ['Branding & graphic design', 'Visual identities and design systems that give a brand a distinctive, consistent and lasting presence.'],
  ['Digital content & social', 'A stream of considered, platform-ready content that helps your story travel across digital channels.'],
  ['Creative consulting', 'A collaborative sounding board for ideas, creative direction and the right production approach for your brief.']
];
const events = [
  { title: 'A night to remember', type: 'EVENT SHOWCASE', image: 'photo-1511795409834-ef04bbd61622', text: 'Replace with event date, venue and approved highlights.' },
  { title: 'Ideas in the room', type: 'CREATIVE GATHERING', image: 'photo-1517248135467-4c7edcad34c4', text: 'Add verified event details, photography and registration link.' },
  { title: 'The celebration', type: 'EVENT STORY', image: 'photo-1464366400600-7168b8af9bc3', text: 'Feature a past or upcoming event with approved information.' }
];
const photo = (id, width=900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;
const grid = document.querySelector('#project-grid');
const filters = document.querySelector('#project-filters');
const categories = ['All work', ...new Set(projects.map(p => p.category))];
let activeCategory = 'All work';
function renderFilters() {
  filters.innerHTML = categories.map(category => `<button class="filter-button" type="button" aria-pressed="${category === activeCategory}" data-category="${category}">${category}</button>`).join('');
}
function renderProjects() {
  const visible = projects.filter(project => activeCategory === 'All work' || project.category === activeCategory);
  grid.innerHTML = visible.length ? visible.map((project, index) => `<article class="project-card" tabindex="0" role="button" aria-label="View ${project.title} project details" data-title="${project.title}" data-category="${project.category}" data-description="${project.description}" data-image="${photo(project.image,1100)}"><div class="project-image"><img src="${photo(project.image)}" alt="Visual placeholder for ${project.title}" loading="lazy"><span class="project-number">0${index+1} / 0${visible.length}</span></div><div class="project-meta"><h3>${project.title}</h3><span>${project.category} · Concept</span></div></article>`).join('') : '<p class="no-results">No projects in this category yet.</p>';
}
renderFilters(); renderProjects();
filters.addEventListener('click', event => { const button = event.target.closest('[data-category]'); if (!button) return; activeCategory = button.dataset.category; renderFilters(); renderProjects(); });

document.querySelector('#services-list').innerHTML = services.map(([title, description], i) => `<div class="service-row ${i===0?'open':''}"><button class="service-trigger" type="button" aria-expanded="${i===0?'true':'false'}"><span class="num">0${i+1}</span><strong>${title}</strong><span class="plus" aria-hidden="true">+</span></button><div class="service-description">${description}</div></div>`).join('');
document.querySelector('#services-list').addEventListener('click', event => { const trigger = event.target.closest('.service-trigger'); if (!trigger) return; const row = trigger.closest('.service-row'); const open = row.classList.toggle('open'); trigger.setAttribute('aria-expanded', String(open)); });
document.querySelector('#event-grid').innerHTML = events.map(event => `<article class="event-card"><div class="event-card-image" role="img" aria-label="Illustrative image for ${event.title}" style="background-image:url('${photo(event.image,800)}')"><span class="event-badge">${event.type}</span></div><div class="event-card-body"><p>EVENT DETAIL PLACEHOLDER</p><h3>${event.title}</h3><span>${event.text}</span></div></article>`).join('');

const dialog = document.querySelector('#project-dialog');
function openProject(card) { document.querySelector('#dialog-title').textContent = card.dataset.title; document.querySelector('#dialog-category').textContent = `${card.dataset.category} · CONCEPT`; document.querySelector('#dialog-description').textContent = card.dataset.description; document.querySelector('.dialog-image').style.backgroundImage = `url('${card.dataset.image}')`; dialog.showModal(); }
grid.addEventListener('click', event => { const card = event.target.closest('.project-card'); if (card) openProject(card); });
grid.addEventListener('keydown', event => { const card = event.target.closest('.project-card'); if (card && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); openProject(card); } });
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

const menu = document.querySelector('.menu-toggle'); const nav = document.querySelector('.primary-nav');
menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); nav.classList.toggle('open', open); });
nav.addEventListener('click', event => { if (event.target.closest('a')) { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Open navigation'); } });
document.querySelector('#year').textContent = new Date().getFullYear();

function showMessage(element, text, state) { element.textContent = text; element.className = `form-message ${state}`; }
const newsletterForm = document.querySelector('#newsletter-form');
newsletterForm.addEventListener('submit', event => { event.preventDefault(); const email = newsletterForm.elements.email; const message = document.querySelector('#newsletter-message'); if (!email.checkValidity()) { email.reportValidity(); showMessage(message, 'Please enter a valid email address.', 'error'); return; } showMessage(message, 'Thanks for your interest. Connect an email platform to activate subscriptions.', 'success'); newsletterForm.reset(); });
const contactForm = document.querySelector('#contact-form');
contactForm.addEventListener('submit', event => { event.preventDefault(); const message = document.querySelector('#contact-message'); if (!contactForm.checkValidity()) { contactForm.reportValidity(); showMessage(message, 'Please complete the required fields with valid information.', 'error'); return; } showMessage(message, 'Thank you—your inquiry is ready. Connect a form service or backend to receive submissions.', 'success'); contactForm.reset(); });
