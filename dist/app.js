const $ = (s) => document.querySelector(s);
const featured = ['158-eden-on-the-bay', 'biccardi', '184-eden-on-the-bay'];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let properties = [];
let filter = 'featured';

/* Reveal on scroll: section parts rise in, staggered, once. Content stays visible without script. */
const revealObserver = 'IntersectionObserver' in window && !reduceMotion.matches
  ? new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
  : null;

function reveal(elements, step = 0.08) {
  if (!revealObserver) return;
  elements.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.setProperty('--delay', `${Math.min(i, 6) * step}s`);
    revealObserver.observe(el);
  });
}

function setupReveals() {
  const groups = [
    '.welcome-strip > *',
    '.intro h2, .intro-copy > *',
    '.stays .section-heading > *, .collection-tools',
    '.coast-photo',
    '.coast-copy > h2, .coast-copy > p, .destination, .coast-copy > .text-link',
    '.owner-intro > *',
    '.services article',
    '.testimonial h2, .review',
    '.team .section-heading > *',
    '.team-grid article',
    '.contact-content > *',
  ];
  for (const selector of groups) reveal([...document.querySelectorAll(selector)]);
}

/* Catalogue */
function render() {
  const query = $('#property-search').value.trim().toLowerCase();
  const items = properties.filter((p) =>
    (filter === 'all' || (filter === 'featured' ? featured.includes(p.id) : p.region === filter)) &&
    `${p.name} ${p.region}`.toLowerCase().includes(query));
  if (filter === 'featured') items.sort((a, b) => featured.indexOf(a.id) - featured.indexOf(b.id));

  const grid = $('#property-grid');
  grid.replaceChildren();
  const cards = [];

  for (const p of items) {
    const card = document.createElement('article');
    card.className = 'property-card';

    const picture = document.createElement('button');
    picture.className = 'property-image';
    picture.setAttribute('aria-label', `View details for ${p.name}`);
    const img = document.createElement('img');
    img.src = p.image;
    img.alt = p.name;
    img.loading = 'lazy';
    picture.append(img);
    picture.addEventListener('click', () => openProperty(p));

    const location = document.createElement('p');
    location.className = 'property-meta';
    location.textContent = p.region;

    const title = document.createElement('h3');
    const titleBtn = document.createElement('button');
    titleBtn.textContent = p.name;
    titleBtn.addEventListener('click', () => openProperty(p));
    title.append(titleBtn);

    const short = document.createElement('p');
    short.className = 'property-detail';
    short.textContent = p.short || 'Explore the property & enquire';

    card.append(picture, title, location, short);
    grid.append(card);
    cards.push(card);
  }

  if (!items.length) {
    const empty = document.createElement('p');
    empty.className = 'no-results';
    empty.textContent = filter === 'Langebaan'
      ? 'Planning a Langebaan escape? Contact our team for the latest stays.'
      : 'No stays match your search. Try another name or view all stays.';
    grid.append(empty);
    if (filter === 'Langebaan') {
      const link = document.createElement('a');
      link.className = 'button';
      link.href = 'mailto:info@capecoaststays.com?subject=Langebaan%20stay%20enquiry';
      link.textContent = 'Enquire about Langebaan';
      grid.append(link);
    }
  }

  reveal(cards, 0.07);
  $('#result-count').textContent = `${items.length} ${items.length === 1 ? 'stay' : 'stays'} shown`;
  $('#view-all').hidden = filter === 'all';
}

function setFilter(value) {
  filter = value;
  document.querySelectorAll('[data-filter]').forEach((b) => {
    b.classList.toggle('active', b.dataset.filter === filter);
    b.setAttribute('aria-pressed', String(b.dataset.filter === filter));
  });
  render();
}

/* Property dialog */
const dialog = $('#property-dialog');

function openProperty(p) {
  $('#dialog-image').src = p.image;
  $('#dialog-image').alt = p.name;
  $('#dialog-title').textContent = p.name;
  $('#dialog-region').textContent = p.region;
  $('#dialog-short').textContent = p.short || '';
  $('#dialog-short').hidden = !p.short;
  $('#dialog-description').textContent = p.description ||
    `Discover ${p.name}, part of the Cape Coast Stays collection. Contact the team for the property's latest details and availability.`;
  $('#dialog-book').href = p.url;
  $('#dialog-enquire').href = 'mailto:info@capecoaststays.com?subject=' + encodeURIComponent('Stay enquiry: ' + p.name);
  dialog.showModal();
  document.body.style.overflow = 'hidden';
}

$('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => { document.body.style.overflow = ''; });
dialog.addEventListener('click', (e) => {
  if (e.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
});

document.querySelectorAll('[data-filter]').forEach((b) => b.addEventListener('click', () => setFilter(b.dataset.filter)));
$('#property-search').addEventListener('input', () => {
  if ($('#property-search').value.trim() && filter === 'featured') setFilter('all');
  else render();
});
$('#view-all').addEventListener('click', () => { setFilter('all'); $('#stays').scrollIntoView(); });
$('#langebaan-link').addEventListener('click', () => {
  $('#property-search').value = '';
  setFilter('Langebaan');
  $('#stays').scrollIntoView();
});

fetch('properties.json')
  .then((r) => { if (!r.ok) throw Error('Properties unavailable'); return r.json(); })
  .then((data) => { properties = data; render(); })
  .catch(() => {
    $('#property-grid').innerHTML = '<p class="no-results">Our collection is available on the booking website. <a class="text-link" href="https://capecoaststays.com/bookyourstay/">Browse all stays</a></p>';
  });

/* Mobile navigation */
const menu = $('.menu-toggle');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  menu.textContent = open ? 'Close' : 'Menu';
  $('#navigation').classList.toggle('open', open);
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.querySelectorAll('nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('#navigation').classList.contains('open')) setMenu(false); });

/* Hero video */
const video = $('#coast-video');
const toggle = $('#video-toggle');
function videoState() {
  toggle.classList.toggle('playing', !video.paused);
  toggle.setAttribute('aria-label', video.paused ? 'Play background video' : 'Pause background video');
}
video.addEventListener('play', videoState);
video.addEventListener('pause', videoState);
toggle.addEventListener('click', () => { if (video.paused) video.play().catch(videoState); else video.pause(); });
if (!reduceMotion.matches && !navigator.connection?.saveData) video.play().catch(videoState);
reduceMotion.addEventListener('change', (e) => { if (e.matches) video.pause(); });

/* Guest reviews */
const reviews = [
  { quote: "Lovely apartment in a fantastic location, we'll be back", name: 'Guy', date: 'October 2024' },
  { quote: 'An absolutely fabulous place and location. Michelle was a wonderful host catering to our needs. We will be back!', name: 'Andrea', date: 'December 2023' },
  { quote: 'A great place and a very professional, friendly host - would book again anytime!', name: 'Christian', date: 'December 2024' },
];
let review = 0;
function updateReview(step) {
  review = (review + step + reviews.length) % reviews.length;
  const r = reviews[review];
  const quote = $('#quote');
  const apply = () => {
    quote.textContent = '“' + r.quote + '”';
    $('#review-name').textContent = r.name;
    $('#review-date').textContent = 'Airbnb guest · ' + r.date;
    $('#review-page').textContent = `${review + 1} of ${reviews.length}`;
    quote.classList.remove('swap');
  };
  if (reduceMotion.matches) return apply();
  quote.classList.add('swap');
  setTimeout(apply, 220);
}
$('#review-prev').addEventListener('click', () => updateReview(-1));
$('#review-next').addEventListener('click', () => updateReview(1));

$('#year').textContent = new Date().getFullYear();
setupReveals();
