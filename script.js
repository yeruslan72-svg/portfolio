// Подсветка активного раздела в навигации
const links = [...document.querySelectorAll('.nav__links a')];
const sections = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(s => navObserver.observe(s));

// Плавное появление блоков при прокрутке
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); revealObserver.unobserve(e.target); }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Слайдер «до / после»
document.querySelectorAll('.ba').forEach(ba => {
  const range = ba.querySelector('input[type=range]');
  if (!range) return;
  const update = () => ba.style.setProperty('--pos', range.value + '%');
  range.addEventListener('input', update);
  update();
});

// Видео YouTube загружается по клику на постер
document.querySelectorAll('.milo__play').forEach(box => {
  const load = () => {
    if (box.querySelector('iframe')) return;
    const f = document.createElement('iframe');
    f.src = box.dataset.src;
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    f.allowFullscreen = true;
    f.title = 'Captain Milo & Pip — YouTube';
    box.innerHTML = '';
    box.appendChild(f);
    box.style.cursor = 'default';
  };
  box.addEventListener('click', load);
  box.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); load(); } });
});
