const home = document.querySelector('.hero') ? '' : 'index.html';
document.querySelector('header').innerHTML = `
  <div class="wrap bar">
    <a class="brand" href="${home}#inicio"><img width="40" src="mark.svg" alt="">ESCARX <span>Games</span></a>
    <nav>
      <a href="${home}#inicio" data-en="Home">Inicio</a>
      <a href="${home}#juegos" data-en="Games">Juegos</a>
      <a href="${home}#contacto" data-en="Contact">Contacto</a>
    </nav>
    <div class="lang"><button lang="es" title="Español">ES</button> / <button lang="en" title="English">EN</button></div>
  </div>`;
document.querySelector('footer').innerHTML = `
  <div class="wrap bar">
    <span>© ${new Date().getFullYear()} ESCARX Games</span>
    <strong>Dodge Survival</strong>
    <a href="privacy.html" data-en="Privacy policy">Política de privacidad</a>
    <a href="terms.html" data-en="Terms of service">Términos de servicio</a>
  </div>`;

const labels = document.querySelectorAll('[data-en]');
labels.forEach(el => el.dataset.es = el.textContent);
const buttons = document.querySelectorAll('.lang button');
function translate(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-document]').forEach(doc => {
    doc.hidden = doc.lang !== lang;
  });
  labels.forEach(el => el.textContent = el.dataset[lang]);
  buttons.forEach(btn => btn.setAttribute('aria-pressed', btn.lang === lang));
}
let initial = 'es';
try {
  if (localStorage.getItem('escarx.lang') === 'en') initial = 'en';
} catch {}
translate(initial);
buttons.forEach(btn => btn.onclick = () => {
  translate(btn.lang);
  try { localStorage.setItem('escarx.lang', btn.lang); } catch {}
});

if (!home) {
  const links = document.querySelectorAll('nav a');
  function highlight() {
    links.forEach(link => link.classList.toggle('active', link.hash === (location.hash || '#inicio')));
  }
  window.addEventListener('hashchange', highlight);
  highlight();
}
