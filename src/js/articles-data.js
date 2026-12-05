import { asset } from './asset';

// Articles I'm featured in, shown as link previews on the About page.
// To add one: save the article's preview image (its og:image) into
// public/img/, then add an entry here, newest first.
export const articles = [
  {
    title: 'Demo Night 2026: Meet the Winners',
    source: 'Tech Exploration Lab',
    date: 'Dec 2026',
    url: 'https://techexplorationlab.wisc.edu/2026/12/01/demo-night-2026-meet-the-winners/',
    image: 'img/article-demo-night.jpg',
    summary: 'BluPrint took 2nd place in Most Impactful / Venture, out of 24 UW–Madison student teams.',
  },
  {
    title: 'UW–Madison’s Tech Exploration Lab: Where the classroom meets the real world',
    source: 'UW–Madison News',
    date: 'Apr 2026',
    url: 'https://news.wisc.edu/uw-madisons-tech-exploration-lab-where-the-classroom-meets-the-real-world/',
    image: 'img/article-tech-exploration-lab.jpg',
    summary: 'Students build for real problems, like a live translation tool between vets and Spanish-speaking dairy workers.',
  },
  {
    title: 'Students attend Harvard’s WECode Conference thanks to generous donor',
    source: 'UW–Madison Computer Sciences',
    date: 'Apr 2026',
    url: 'https://www.cs.wisc.edu/2026/04/14/wacm-attends-wecode-through-donor-support/',
    image: 'img/article-wecode.jpg',
    summary: 'A donor sent WACM members to WECode, the world’s largest student-run women in tech conference.',
  },
];

export function renderArticles(container) {
  if (!container) return;

  container.innerHTML = articles.map(({ title, source, date, url, image, summary }) => `
    <a class="card article-card" href="${url}" target="_blank" rel="noopener noreferrer">
      <span class="article-card__media">
        <img
          class="article-card__image"
          src="${asset(image)}"
          alt=""
          loading="lazy"
          decoding="async"
        >
      </span>
      <span class="card__body">
        <span class="card__eyebrow">${source}<span>${date}</span></span>
        <span class="card__title article-card__title">${title}</span>
        <span class="card__text article-card__summary">${summary}</span>
        <span class="article-card__cta">Read article <span aria-hidden="true">&rarr;</span></span>
      </span>
    </a>`).join('');
}

// Scroll the row one card at a time; the buttons only show when it overflows.
export function initArticleRow(section) {
  if (!section) return;
  const row = section.querySelector('.article-row');
  const prev = section.querySelector('[data-article-prev]');
  const next = section.querySelector('[data-article-next]');
  if (!row || !prev || !next) return;

  const step = () => {
    const card = row.querySelector('.article-card');
    const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
    return card ? card.offsetWidth + gap : row.clientWidth;
  };

  const update = () => {
    const max = row.scrollWidth - row.clientWidth;
    section.classList.toggle('is-scrollable', max > 2);
    prev.disabled = row.scrollLeft <= 2;
    next.disabled = row.scrollLeft >= max - 2;
  };

  prev.addEventListener('click', () => row.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => row.scrollBy({ left: step(), behavior: 'smooth' }));
  row.addEventListener('scroll', update, { passive: true });
  new ResizeObserver(update).observe(row);
  update();
}
