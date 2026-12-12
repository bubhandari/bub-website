const dealershipPhone = {
  display: '+91 98811 96633',
  call: 'tel:+919881196633',
  whatsapp: 'https://wa.me/919881196633',
  sms: 'sms:+919881196633',
};

const dealershipMessageLinks =
  `<a href="${dealershipPhone.whatsapp}">WhatsApp</a> · <a href="${dealershipPhone.sms}">SMS</a>`;

function showPendingDelivery(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.namedItem('name');
  if (!name.value.trim()) {
    name.value = '';
    name.reportValidity();
    return;
  }
  const status = form.querySelector('[data-delivery-status]');
  status.hidden = false;
  status.textContent = 'Your details were not sent. Online submission is currently unavailable.';
  status.focus();
}

(() => {
  if (/\/careers(?:\/index\.html|\/)?$/.test(location.pathname)) return;
  const key = 'bub-enquiry-prompt-v2';
  const delay = 10000;
  let start = Date.now();
  try {
    const previous = sessionStorage.getItem(key);
    if (previous === 'shown') return;
    if (previous) start = Number(previous) || start;
    sessionStorage.setItem(key, String(start));
  } catch {
    // The popup can still work when browser storage is disabled.
  }

  function showEnquiry() {
    if (document.hidden || document.querySelector('dialog[open]')) {
      window.setTimeout(showEnquiry, 1000);
      return;
    }

    const dialog = document.createElement('dialog');
    dialog.className = 'dealer-enquiry';
    dialog.setAttribute('aria-labelledby', 'dealer-enquiry-title');
    dialog.innerHTML = `
      <form>
        <button class="dealer-enquiry-close" type="button" aria-label="Close enquiry">×</button>
        <h2 id="dealer-enquiry-title" tabindex="-1" autofocus>Make an enquiry</h2>
        <label>Full name
          <input name="name" type="text" autocomplete="name" maxlength="80" placeholder="Enter your name" required>
        </label>
        <label>What would you like to do?
          <select name="service" required>
            <option value="">Select an option</option>
            <option>Book a vehicle</option>
            <option>Book a test ride</option>
            <option>Insurance enquiry</option>
            <option>Service enquiry</option>
          </select>
        </label>
        <label>Vehicle
          <select name="vehicle" required>
            <option value="">Select your vehicle</option>
            <optgroup label="Scooters">
              <option>Activa 110</option><option>Activa 125</option><option>Dio 110</option>
              <option>Dio 125</option><option>ADV 160</option>
            </optgroup>
            <optgroup label="Motorcycles">
              <option>Shine 100</option><option>Shine 100 DX</option><option>Shine 125</option>
              <option>SP125</option><option>SP160</option><option>Livo</option><option>Unicorn</option>
              <option>CB125 Hornet</option><option>Hornet 2.0</option><option>NX200</option><option>Rebel 300</option>
            </optgroup>
            <optgroup label="Electric scooters">
              <option>Activa e:</option><option>QC1</option><option>QC3</option>
            </optgroup>
            <option>Other Honda model</option><option>Not sure yet</option>
          </select>
        </label>
        <label>Phone number
          <input name="phone" type="tel" inputmode="numeric" autocomplete="tel-national"
                 pattern="[0-9]{10}" maxlength="10" placeholder="10-digit mobile number" required>
        </label>
        <label>Preferred showroom location
          <select name="branch" required>
            <option value="">Select a branch</option>
            <option>Camp</option>
            <option>Viman Nagar</option>
            <option>Bhawani Peth</option>
            <option>Mundhwa</option>
            <option>Baner NX</option>
            <option>Yerwada</option>
          </select>
        </label>
        <button class="dealer-enquiry-submit" type="submit">Submit</button>
        <output data-delivery-status role="status" tabindex="-1" hidden></output>
        <p>Online submissions are coming soon. For enquiries now, <a href="${dealershipPhone.call}">call us</a>, or reach us by ${dealershipMessageLinks}.</p>
      </form>`;

    const form = dialog.querySelector('form');
    dialog.querySelector('.dealer-enquiry-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => dialog.remove(), { once: true });
    form.addEventListener('submit', showPendingDelivery);
    document.body.append(dialog);
    dialog.showModal();
    try {
      sessionStorage.setItem(key, 'shown');
    } catch {
      // Keep the current popup usable even without storage.
    }
  }

  window.setTimeout(showEnquiry, Math.max(0, delay - (Date.now() - start)));
})();
const siteBase = new URL('.', document.currentScript.src).pathname;
const officialPage = document.querySelector('.recreation-notice a').href;
const header = document.querySelector('header');
const search = header?.querySelector('.headerSearchWrap');
const searchInput = search?.querySelector('input');
if (searchInput) {
  const resultList = document.createElement('ul');
  resultList.className = 'recreation-results';
  search.append(resultList);
  const lookup = new Map();
  for (const a of header.querySelectorAll('.menuList a[href], a[href*="contact-us"]')) {
    const label = a.textContent.trim().replace(/\s+/g, ' ');
    if (label && a.getAttribute('href') !== '#') lookup.set(label, a.href);
  }
  function updateSearch() {
    const query = searchInput.value.trim().toLowerCase().replace(/\s+/g, '');
    const matches = [...lookup].filter(([label]) => label.toLowerCase().replace(/\s+/g, '').includes(query)).slice(0, 12);
    resultList.replaceChildren();
    if (!query) return;
    if (!matches.length) {
      const item = document.createElement('li');
      item.textContent = 'No matching pages.';
      resultList.append(item);
    }
    for (const [label, url] of matches) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.textContent = label;
      link.href = url;
      item.append(link);
      resultList.append(item);
    }
  }
  function toggleSearch(open) {
    search.classList.toggle('recreation-search-open', open);
    if (open) searchInput.focus();
  }
  searchInput.addEventListener('input', updateSearch);
  search.querySelector('form').addEventListener('submit', event => {
    event.preventDefault();
    const first = resultList.querySelector('a');
    if (first) location.assign(first.href);
  });
  for (const [selector, action, label] of [
    ['.componentSearch .searchIcon', () => toggleSearch(true), 'Open search'],
    ['.searchCloseIcon', () => toggleSearch(false), 'Close search'],
    ['.hamburgerMenuIcon', () => header.classList.toggle('recreation-mobile-open'), 'Toggle navigation']
  ]) {
    const element = header.querySelector(selector);
    if (!element) continue;
    element.tabIndex = 0;
    element.setAttribute('role', 'button');
    element.setAttribute('aria-label', label);
    element.addEventListener('click', action);
    element.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        action();
      }
    });
  }
  for (const trigger of header.querySelectorAll('a[href="#"]')) {
    const item = trigger.parentElement;
    const menu = item.querySelector(':scope > .subMenu');
    if (!menu) continue;
    trigger.setAttribute('aria-expanded', 'false');
    trigger.addEventListener('click', event => {
      event.preventDefault();
      for (const sibling of item.parentElement.children) {
        if (sibling === item) continue;
        sibling.classList.remove('recreation-menu-open');
        sibling.querySelector(':scope > a[aria-expanded]')?.setAttribute('aria-expanded', 'false');
      }
      trigger.setAttribute('aria-expanded', String(item.classList.toggle('recreation-menu-open')));
    });
  }
  function closeMenus() {
    for (const item of header.querySelectorAll('.recreation-menu-open')) {
      item.classList.remove('recreation-menu-open');
      item.querySelector(':scope > a[aria-expanded]')?.setAttribute('aria-expanded', 'false');
    }
    header.classList.remove('recreation-mobile-open');
    toggleSearch(false);
  }
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenus();
  });
  document.addEventListener('click', event => {
    if (!header.contains(event.target)) closeMenus();
  });

}

for (const carousel of document.querySelectorAll('main .swiper')) {
  const track = carousel.querySelector(':scope > .swiper-wrapper');
  const slides = [...(track?.children ?? [])].filter(slide => slide.classList.contains('swiper-slide'));
  if (slides.length < 2) continue;
  track.classList.add('recreation-track');
  const buttons = document.createElement('div');
  buttons.className = 'recreation-carousel-buttons';
  let active = 0;
  for (const [direction, label, icon] of [[-1, 'Previous slide', '‹'], [1, 'Next slide', '›']]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', label);
    button.textContent = icon;
    button.addEventListener('click', () => {
      active = (active + direction + slides.length) % slides.length;
      track.scrollTo({left: slides[active].offsetLeft - slides[0].offsetLeft, behavior: 'smooth'});
    });
    buttons.append(button);
  }
  carousel.append(buttons);
}

const newsSection = document.querySelector('#news-carousel.animationCarousal');
if (newsSection) {
  const sticky = newsSection.querySelector('[class*="__sticky"]');
  const track = newsSection.querySelector('.recreation-track');
  const progressBar = newsSection.querySelector('[class*="__progressBarContainer"]');
  const progressLabel = newsSection.querySelector('[class*="__valueText"]');
  const slides = [...track.children];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let lastSlide = -1;

  function scrollRange() {
    return Math.max(1, newsSection.offsetHeight - sticky.offsetHeight);
  }

  function updateNews() {
    frame = 0;
    if (reducedMotion.matches) return;
    const top = Number.parseFloat(getComputedStyle(sticky).top) || 0;
    const ratio = Math.min(1, Math.max(0, (top - newsSection.getBoundingClientRect().top) / scrollRange()));
    const percent = Math.round(ratio * 100);
    progressBar.style.setProperty('--news-progress', `${percent}%`);
    progressLabel.textContent = `${percent}%`;
    const index = Math.round(ratio * (slides.length - 1));
    if (index === lastSlide) return;
    lastSlide = index;
    track.scrollTo({left: slides[index].offsetLeft - slides[0].offsetLeft, behavior: 'instant'});
  }

  function queueNewsUpdate() {
    if (!frame) frame = requestAnimationFrame(updateNews);
  }

  function configureNews() {
    newsSection.classList.toggle('recreation-news-scroll', !reducedMotion.matches);
    lastSlide = -1;
    queueNewsUpdate();
  }

  newsSection.classList.add('recreation-news');
  newsSection.addEventListener('click', event => {
    const button = event.target.closest('.recreation-carousel-buttons button');
    if (!button || reducedMotion.matches) return;
    event.stopPropagation();
    const next = button.getAttribute('aria-label') === 'Next slide' ? 1 : -1;
    const index = (lastSlide + next + slides.length) % slides.length;
    const top = Number.parseFloat(getComputedStyle(sticky).top) || 0;
    window.scrollTo({top: window.scrollY + newsSection.getBoundingClientRect().top - top +
      scrollRange() * index / (slides.length - 1), behavior: 'smooth'});
  }, true);
  window.addEventListener('scroll', queueNewsUpdate, {passive: true});
  window.addEventListener('resize', () => {
    lastSlide = -1;
    queueNewsUpdate();
  });
  reducedMotion.addEventListener('change', configureNews);
  configureNews();
}

for (const button of document.querySelectorAll('button[aria-controls]')) {
  const panel = document.getElementById(button.getAttribute('aria-controls'));
  if (!panel || !button.className.includes('accordionHeader')) continue;
  panel.hidden = button.getAttribute('aria-expanded') !== 'true';
  button.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    button.setAttribute('aria-expanded', String(!panel.hidden));
    panel.classList.toggle('recreation-panel-visible', !panel.hidden);
  });
}
for (const section of document.querySelectorAll('main section[class*="__prodEMICalc"]')) {
  const calculator = section.querySelector('div[class*="__emiCalculator"] div[class*="__emiCalculator"]');
  const button = section.querySelector('button[class*="__calculateBtn"]');
  if (!calculator || !button) continue;
  const ranges = [...calculator.querySelectorAll('input[type="range"]')];
  if (ranges.length !== 3) continue;
  const price = document.createElement('input');
  price.type = 'number';
  price.min = '1';
  price.placeholder = 'Enter vehicle price (₹)';
  price.setAttribute('aria-label', 'Vehicle price in rupees');
  price.className = 'recreation-price';
  calculator.querySelector('h3')?.after(price);
  const result = document.createElement('output');
  result.className = 'recreation-emi-result';
  result.setAttribute('aria-live', 'polite');
  button.after(result);
  price.addEventListener('input', () => { ranges[0].max = String(Math.max(0, price.valueAsNumber || 0)); });
  const fields = [...calculator.querySelectorAll('input')].filter(input => input !== price && input.type !== 'range');
  for (const [i, slider] of ranges.entries()) {
    const field = fields[i];
    slider.setAttribute('aria-label', ['Down payment', 'Annual interest rate', 'Loan tenure in months'][i]);
    slider.addEventListener('input', () => {
      if (field) field.value = slider.value;
    });
  }
  button.addEventListener('click', () => {
    const [deposit, annualRate, months] = ranges.map((input, i) => Number(fields[i]?.value || input.value));
    if (!Number.isFinite(price.valueAsNumber) || price.valueAsNumber <= 0 || !Number.isFinite(deposit) || deposit < 0 || deposit > price.valueAsNumber || !Number.isFinite(annualRate) || annualRate < 0 || !Number.isFinite(months) || months < 1) {
      result.textContent = 'Enter a valid price, down payment, annual rate and tenure in months.';
      return;
    }
    const principal = price.valueAsNumber - deposit;
    const monthlyRate = annualRate / 1200;
    const emi = monthlyRate ? principal * monthlyRate / -Math.expm1(-months * Math.log1p(monthlyRate)) : principal / months;
    result.textContent = new Intl.NumberFormat('en-IN', {style:'currency',currency:'INR',maximumFractionDigits:0}).format(emi) + ' per month';
  });
}

for (const [selector, destination] of [
  ['button[class*="FixedActions"][class*="actionButton"]', '/contact-us/'],
  ['button[class*="__brochureButton"]', '/contact-us/#brochure'],
  ['button[class*="__financingButton"]', '/contact-us/#finance'],
  ['button[class*="__playIcon"]:not([data-recreation-video])', '/#community-videos']
]) {
  for (const button of document.querySelectorAll(selector)) {
    button.addEventListener('click', () => location.assign(siteBase + destination.slice(1)));
  }
}

for (const button of document.querySelectorAll('button[class*="__tenureToggleBtn"]')) {
  button.hidden = true;
}
for (const form of document.querySelectorAll('form[data-recreated-form], form:has(button[class*="FooterNewsLetterForm"])')) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    let status = form.querySelector('output');
    if (!status) {
      status = document.createElement('output');
      status.setAttribute('role', 'status');
      form.append(status);
    }
    status.textContent = 'Online signup is unavailable. Contact honda@bubhandari.net for dealership updates.';
  });
}

const banner = document.querySelector('main [class*="__mediaFrame"]');
const mute = banner?.querySelector('button[class*="__videoAudioToggle"]');
const videoUrl = banner?.dataset.recreationVideo;
const playHero = banner?.querySelector('.hero-play');
if (playHero && videoUrl) {
  playHero.addEventListener('click', () => {
    const video = document.createElement('video');
    video.className = 'recreation-video';
    video.playsInline = true;
    video.controls = true;
    video.src = videoUrl;
    playHero.hidden = true;
    const restorePoster = () => {
      video.remove();
      banner.classList.remove('recreation-video-playing');
      playHero.hidden = false;
    };
    video.addEventListener('playing', () => {
      banner.classList.add('recreation-video-playing');
    });
    video.addEventListener('ended', restorePoster, { once: true });
    video.addEventListener('error', restorePoster, { once: true });
    banner.prepend(video);
    video.play().catch(restorePoster);
  });
} else if (mute && videoUrl) {
  const video = document.createElement('video');
  video.muted = true;
  video.autoplay = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = 'none';
  video.className = 'recreation-video';
  video.src = videoUrl;
  banner.prepend(video);
  video.addEventListener('playing', () => {
    banner.style.setProperty('--hero-video-aspect', `${video.videoWidth} / ${video.videoHeight}`);
    banner.classList.add('recreation-video-playing');
  });
  video.addEventListener('error', () => {
    banner.classList.remove('recreation-video-playing');
    mute.hidden = true;
  });
  mute.addEventListener('click', () => {
    video.muted = !video.muted;
    video.play().catch(() => {});
    mute.setAttribute('aria-label', video.muted ? 'Unmute video' : 'Mute video');
    const icon = mute.querySelector('img');
    if (icon) icon.style.opacity = video.muted ? '' : '.66';
  });
} else if (mute) mute.hidden = true;

for (const button of document.querySelectorAll('button[data-recreation-video]')) {
  button.addEventListener('click', () => {
    const dialog = document.createElement('dialog');
    dialog.className = 'recreation-gallery';
    const close = document.createElement('button');
    close.type = 'button';
    close.textContent = 'Close video';
    close.addEventListener('click', () => dialog.close());
    const video = document.createElement('video');
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    video.src = button.dataset.recreationVideo;
    dialog.append(close, video);
    dialog.addEventListener('close', () => {
      video.pause();
      dialog.remove();
    }, {once: true});
    document.body.append(dialog);
    dialog.showModal();
  });
}

const catalogueRoute = ('/' + location.pathname.slice(siteBase.length)).replace(/\/$/, '');
if (['/scooter', '/motorcycle'].includes(catalogueRoute)) {
  const placeholder = [...document.querySelectorAll('main *')].find(element => !element.children.length && element.textContent.trim() === 'Loading products...');
  if (placeholder) {
    const links = [...(header?.querySelectorAll('.menuList li a[href]') ?? [])];
    const categoryPrefix = catalogueRoute + '/';
    const catalogue = new Map();
    for (const link of links) {
      const photo = link.querySelector('img');
      const path = '/' + new URL(link.href).pathname.slice(siteBase.length);
      if (photo?.alt && path.startsWith(categoryPrefix) && !catalogue.has(path)) catalogue.set(path, link);
    }
    const section = document.createElement('section');
    section.className = 'recreation-catalogue';
    const title = document.createElement('h2');
    title.textContent = catalogueRoute === '/scooter' ? 'Explore all scooters' : 'Explore all motorcycles';
    const query = document.createElement('input');
    query.type = 'search';
    query.placeholder = 'Search models';
    query.setAttribute('aria-label', 'Search models');
    const grid = document.createElement('div');
    grid.className = 'recreation-catalogue-grid';
    for (const original of catalogue.values()) {
      const link = original.cloneNode(true);
      const photo = link.querySelector('img');
      const label = document.createElement('span');
      label.textContent = photo.alt.replace(/<[^>]+>/g, ' ');
      link.replaceChildren(photo, label);
      link.className = 'recreation-catalogue-model';
      grid.append(link);
    }
    query.addEventListener('input', () => {
      const normalize = value => value.toLowerCase().replace(/\s+/g, '');
      for (const card of grid.children) card.hidden = !normalize(card.textContent).includes(normalize(query.value.trim()));
    });
    section.append(title, query, grid);
    placeholder.replaceWith(section);
  }
}

for (const turntable of document.querySelectorAll('section[class*="__prod360P"]')) {
  const productPath = new URL(officialPage).pathname;
  const headerPhoto = [...(header?.querySelectorAll('a[href] img[alt]') ?? [])].find(img =>
    new URL(img.parentElement.href).pathname.replace(/\/$/, '') === productPath);
  const panel = document.createElement('section');
  panel.className = 'recreation-turntable';
  const title = document.createElement('h2');
  title.textContent = 'Explore this model';
  panel.append(title);
  if (productPath === '/scooter/activa110' || headerPhoto) {
    const photo = document.createElement('img');
    photo.alt = headerPhoto?.alt || 'Activa 110';
    photo.loading = 'lazy';
    photo.src = headerPhoto?.src || '';
    panel.append(photo);
    if (productPath === '/scooter/activa110') {
      const frameBase = 'https://edge.sitecorecloud.io/hondamotorc388f-hmsi8ece-prodb777-e813/media/Project/HONDA2WI/honda2wheelersindia/scooter/Activa-110/';
      const slider = document.createElement('input');
      slider.type = 'range';
      slider.min = '1';
      slider.max = '24';
      slider.value = '1';
      slider.setAttribute('aria-label', 'Rotate Activa 110');
      const rotate = () => { photo.src = frameBase + slider.value.padStart(2, '0') + '.png'; };
      slider.addEventListener('input', rotate);
      rotate();
      panel.append(slider);
    }
  }
  const more = document.createElement('a');
  more.href = officialPage;
  more.textContent = 'See colours and specifications on Honda';
  panel.append(more);
  turntable.replaceWith(panel);
}

for (const [index, section] of [...document.querySelectorAll('footer [class*="__FooterAccordionWrapp"]')].entries()) {
  const heading = section.querySelector(':scope > h3');
  const panel = section.querySelector(':scope > div[class*="__FooterAccordionlinks"]');
  if (!heading || !panel) continue;

  const arrow = heading.querySelector('img');
  if (!arrow) continue;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'recreation-footer-toggle';
  button.textContent = heading.textContent.trim();
  arrow.alt = '';
  button.append(arrow);
  heading.replaceChildren(button);

  panel.id = `footer-section-${index}`;
  button.setAttribute('aria-controls', panel.id);
  const arrowOpenClass = 'FooterMenuAccordion-module-scss-module__7ZfBbq__Open';

  function toggleFooter(open) {
    button.setAttribute('aria-expanded', String(open));
    arrow.classList.toggle(arrowOpenClass, open);
    panel.classList.toggle('recreation-footer-panel-open', open);
    panel.classList.toggle('recreation-footer-panel-closed', !open);
  }

  toggleFooter(section.classList.contains('defaultOpen'));
  button.addEventListener('click', () => toggleFooter(button.getAttribute('aria-expanded') === 'false'));
}

if (/\/careers(?:\/index\.html|\/)?$/.test(location.pathname)) {
  const careers = document.querySelector('main .dealer-page');
  if (careers) {
    const application = document.createElement('section');
    application.className = 'career-application';
    application.innerHTML = `
      <h2>Apply to B.U. Bhandari Honda</h2>
      <form>
        <label>Full name <input name="name" autocomplete="name" maxlength="100" required></label>
        <label>Would you like to apply for
          <select name="role" required>
            <option value="">Select a role</option>
            <option>Sales Executive</option><option>Service Advisor</option><option>Technician</option>
            <option>Customer Relations Executive</option><option>Back Office / Operations</option>
            <option>Other</option>
          </select>
        </label>
        <label>Resume (PDF, DOC or DOCX)
          <input name="resume" type="file" accept=".pdf,.doc,.docx" aria-describedby="resume-instructions" required>
        </label>
        <p id="resume-instructions">You can select a resume here. Online applications and uploads are coming soon.</p>
        <label>Where do you live? <textarea name="address" autocomplete="street-address" rows="2" maxlength="300" required></textarea></label>
        <label>Highest education <input name="education" maxlength="120" required></label>
        <label>Expected monthly salary (₹) <input name="salary" type="number" inputmode="numeric" min="0" max="10000000" required></label>
        <button class="dealer-enquiry-submit" type="submit">Submit</button>
        <output data-delivery-status role="status" tabindex="-1" hidden></output>
      </form>`;
    careers.append(application);
    application.querySelector('form').addEventListener('submit', showPendingDelivery);
  }
}

if (/\/contact-us(?:\/index\.html|\/)?$/.test(location.pathname)) {
  const leadership = document.createElement('section');
  leadership.className = 'dealer-leadership';
  const contacts = [
    ['MD', 'Managing Director', 'Deven Bhandari', 'Corporate and dealership leadership enquiries.', 'deven-bhandari.webp'],
    ['CEO', 'Chief Executive Officer', 'Umesh Borhade', 'Business and dealership operations enquiries.', 'umesh-borhade.webp'],
    ['Sales', 'Sales Head', 'Akshay Nanaware', 'Showroom sales, vehicle bookings and test ride enquiries.', 'akshay-nanaware.webp'],
    ['Service', 'Service Head', '', 'Workshop, servicing and after-sales support enquiries.']
  ];
  const contactAction = (href, label, type) => {
    const icon = type === 'phone'
      ? '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.4 2.8a2 2 0 0 1-.6 2.1L7.7 9.9a16 16 0 0 0 6.4 6.4l1.3-1.3a2 2 0 0 1 2.1-.5l2.8.4a2 2 0 0 1 1.7 2z"/>'
      : '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/>';
    return `<a class="bub-contact-action" href="${href}" aria-label="${label}"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icon}</svg>${type === 'phone' ? 'Call' : 'Email'}</a>`;
  };
  leadership.innerHTML = `<h2>Leadership contacts</h2><p>Use the dealership contact below and we’ll route your enquiry to the right office.</p><div class="dealer-page-grid">${contacts.map(([label, role, name, intro, portrait]) => `
    <article>
      ${portrait ? `<img src="/bub-website/assets/contacts/${portrait}" alt="${name}" width="128" height="128" loading="lazy" decoding="async" style="display:block;max-width:100%;height:auto;border-radius:.5rem;margin-bottom:.75rem">` : `<span class="leadership-avatar" aria-hidden="true">${label}</span>`}
      <h3>${name || role}</h3>
      ${name ? `<p>${role}</p>` : ''}
      <p>${intro}</p>
      <div class="bub-contact-actions">
        ${contactAction(dealershipPhone.call, 'Call the ' + role + ' office at ' + dealershipPhone.display, 'phone')}
        ${contactAction('mailto:honda@bubhandari.net?subject=' + encodeURIComponent(role + ' enquiry'), 'Email the ' + role + ' office', 'email')}
      </div>
    </article>`).join('')}
    <article aria-labelledby="sales-crm-heading">
      <span class="leadership-avatar" aria-hidden="true">CRM</span>
      <h3 id="sales-crm-heading">Sales CRM</h3>
      <dl>
        <dt>Person name</dt><dd>Coming soon</dd>
        <dt>Department</dt><dd>Sales</dd>
        <dt>Contact details</dt><dd>Coming soon</dd>
      </dl>
    </article>
    <article aria-labelledby="service-crm-heading">
      <img src="/bub-website/assets/contacts/amruta-deepak-kekane.webp" alt="Amruta Deepak Kekane" width="128" height="128" loading="lazy" decoding="async" style="display:block;max-width:100%;height:auto;border-radius:.5rem;margin-bottom:.75rem">
      <h3 id="service-crm-heading">Service CRM</h3>
      <dl>
        <dt>Person name</dt><dd>Amruta Deepak Kekane</dd>
        <dt>Department</dt><dd>Service</dd>
        <dt>Contact details</dt>
        <dd><div class="bub-contact-actions">${contactAction('tel:+919881036633', 'Call Service CRM at +91 98810 36633', 'phone')}${contactAction('mailto:service.care@bubhandari.net', 'Email Service CRM', 'email')}</div></dd>
      </dl>
    </article>
  </div>`;
  const contactPage = document.querySelector('main.dealer-page');
  const enquiryCards = contactPage?.querySelector(':scope > .dealer-page-grid:has(> #booking)');
  if (enquiryCards) {
    const leadershipCards = leadership.querySelectorAll('article');
    for (const [id, card] of [
      ['booking', leadershipCards[2]], ['finance', leadershipCards[2]],
      ['brochure', leadershipCards[2]], ['service', leadershipCards[3]]
    ]) {
      const anchor = document.createElement('span');
      anchor.id = id;
      anchor.className = 'leadership-contact-anchor';
      card.prepend(anchor);
    }
    enquiryCards.replaceWith(leadership);
    const target = document.getElementById(location.hash.slice(1));
    if (target?.classList.contains('leadership-contact-anchor')) {
      requestAnimationFrame(() => target.parentElement.scrollIntoView());
    }
  } else {
    contactPage?.append(leadership);
  }
}

// Apply the shared contact number to phone links in the static page templates.
for (const link of document.querySelectorAll('a[href^="tel:"]')) {
  const digits = decodeURIComponent(link.getAttribute('href').slice(4)).replace(/\D/g, '');
  if (!/^(?:91)?9484[89]\d{5}$/.test(digits)) continue;

  link.href = dealershipPhone.call;
  const walker = document.createTreeWalker(link, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    node.textContent = node.textContent.replace(/(?:\+91[\s-]*)?9484[\s-]*[89](?:[\s-]*\d){5}/g, dealershipPhone.display);
  }
}

for (const contact of document.querySelectorAll('.dealer-page-actions, footer p')) {
  const call = contact.querySelector(`a[href="${dealershipPhone.call}"]`);
  if (!call) continue;

  const messages = document.createElement('span');
  messages.innerHTML = dealershipMessageLinks;
  if (contact.matches('.dealer-page-actions')) {
    call.after(...messages.querySelectorAll('a'));
  } else {
    messages.prepend(' · ');
    call.after(messages);
  }
}
