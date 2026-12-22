/* ============================================================
   HUSARA – zajednički kod za sve stranice
   >>> SVE KONTAKT PODATKE MIJENJATE SAMO OVDJE <<<
   ============================================================ */
const HUSARA = {
  telPrikaz: '+387 6X XXX XXX',        // kako se broj prikazuje
  tel: '+3876XXXXXXX',                 // broj za poziv (bez razmaka)
  whatsapp: '3876XXXXXXX',             // broj za WhatsApp (bez +)
  email: 'email@primjer.ba',
  adresa: 'Ulica i broj, Grad',
  radnoVrijeme: 'Pon – Sub: 07:00 – 19:00',
  hitno: 'Hitne intervencije po dogovoru',
  mapaUpit: 'Bosna i Hercegovina',     // adresa ili naziv mjesta za Google mapu
  podrucje: 'Bosna i Hercegovina'
};

const ICONS = {
  phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  pin:'<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  drop:'<path d="M12 3c3.500 4.500 6 7.500 6 11a6 6 0 0 1-12 0c0-3.500 2.500-6.500 6-11z"/>',
  pipe:'<path d="M3 8h8a3 3 0 0 1 3 3v10M3 14h5v7"/><path d="M3 6v10M11 21h6"/>',
  pump:'<circle cx="10" cy="13" r="5"/><path d="M15 13h6M10 8V4h6M10 13l2-2M3 20h14"/>',
  wall:'<rect x="5" y="3" width="14" height="12" rx="2"/><rect x="9" y="6.500" width="6" height="4" rx="1"/><path d="M8 15v3a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-3"/>',
  wrench:'<path d="M14.500 6.500a4 4 0 0 0-5.300 5.300L3 18l3 3 6.200-6.200a4 4 0 0 0 5.300-5.300L15 12l-3-3 2.500-2.500z"/>',
  calc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M12 12h0M16 12h0M8 16h2M12 16h0M16 16h0"/>',
  cube:'<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9L12 3z"/><path d="M4 7.500l8 4.500 8-4.500M12 12v9"/>',
  shield:'<path d="M12 3l8 3v6c0 4.500-3.400 7.800-8 9-4.600-1.200-8-4.500-8-9V6l8-3z"/><path d="M9 12l2.200 2.200L15.500 10"/>',
  doc:'<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',
  bath:'<path d="M4 12V6a2 2 0 0 1 4 0M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-2zM7 19l-1 2M17 19l1 2"/>',
  spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.500 2.500M15.500 15.500L18 18M18 6l-2.500 2.500M8.500 15.500L6 18"/>'
};
const ico = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(ICONS[n]||'').replace(/(\d)\.(\d)00/g,'$1.$2')}</svg>`;
const LOGO = `<svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="none" stroke="currentColor" stroke-width="6" stroke-dasharray="37.840 3" transform="rotate(-88 32 32)"/><rect x="25" y="17" width="14" height="3.200" rx="1"/><rect x="30.400" y="19" width="3.200" height="6"/><rect x="28" y="24" width="8" height="4"/><path d="M48 28H27a7 7 0 0 0-7 7v4h6.500v-3.500a1 1 0 0 1 1-1H48z"/><path d="M23.200 42c2.200 3 3.300 4.600 3.300 6.200a3.300 3.300 0 0 1-6.600 0c0-1.600 1.100-3.200 3.300-6.200z"/></svg>`;

const NAV = [
  ['index.html','Početna'],
  ['usluge.html','Usluge',[['usluge.html','Sve usluge'],['usluge.html#grubi','Grubi radovi (razvod vode i odvoda)'],['usluge.html#fini','Fini radovi (sanitarija)'],['pumpe-hidropak.html','Pumpe i hidropak'],['ugradbeni-elementi.html','Ugradbeni elementi']]],
  ['galerija.html','Galerija'],
  ['cjenovnik.html','Cjenovnik'],
  ['kalkulator.html','Kalkulator'],
  ['projekat-3d.html','3D projekat'],
  ['o-nama.html','O nama'],
  ['kontakt.html','Kontakt']
];
const page = (location.pathname.split('/').pop() || 'index.html');
const act = h => h === page ? ' class="active"' : '';

function buildHeader(){
  const links = NAV.map(([h,t,sub]) => sub
    ? `<div class="has-dd"><button class="dd" type="button" aria-haspopup="true">${t} ▾</button><div class="dropdown">${sub.map(([sh,st])=>`<a href="${sh}"${act(sh)}>${st}</a>`).join('')}</div></div>`
    : `<a href="${h}"${act(h)}>${t}</a>`).join('');
  document.getElementById('header').outerHTML = `
  <div class="topbar"><div class="container"><span>${HUSARA.radnoVrijeme} &nbsp;·&nbsp; ${HUSARA.hitno}</span><span>Pozovite: <a href="tel:${HUSARA.tel}">${HUSARA.telPrikaz}</a></span></div></div>
  <header class="header"><div class="container">
    <a class="brand" href="index.html" aria-label="Husara – početna">${LOGO}<span><b>HUSARA</b><small>Vodoinstalaterski radovi</small></span></a>
    <nav class="nav" id="nav">${links}</nav>
    <a class="btn btn-primary call" href="tel:${HUSARA.tel}">${ico('phone')} Pozovi</a>
    <button class="burger" id="burger" aria-label="Meni" aria-expanded="false"><span></span><span></span><span></span></button>
  </div></header>`;
  const b = document.getElementById('burger'), n = document.getElementById('nav');
  b.onclick = () => { const o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o); };
}

function buildFooter(){
  document.getElementById('footer').outerHTML = `
  <footer class="footer"><div class="container">
    <div class="cols">
      <div><img class="logo-img" src="images/logo.webp" alt="Vodoinstalaterski radovi Husara" loading="lazy">
        <p>Grubi i fini vodoinstalaterski radovi, pumpe, hidropaci i ugradbeni elementi. Uredno, precizno i na vrijeme.</p></div>
      <div><h4>Usluge</h4><a href="usluge.html#grubi">Grubi radovi</a><a href="usluge.html#fini">Fini radovi – sanitarije</a><a href="pumpe-hidropak.html">Pumpe i hidropak</a><a href="ugradbeni-elementi.html">Ugradbeni elementi</a><a href="projekat-3d.html">3D i 2D projekat kupatila</a></div>
      <div><h4>Brzi linkovi</h4><a href="galerija.html">Galerija radova</a><a href="cjenovnik.html">Cjenovnik usluga</a><a href="kalkulator.html">Kalkulator razvoda</a><a href="o-nama.html">O nama</a><a href="kontakt.html">Kontakt i lokacija</a></div>
      <div><h4>Kontakt</h4><a href="tel:${HUSARA.tel}">${HUSARA.telPrikaz}</a><a href="mailto:${HUSARA.email}">${HUSARA.email}</a><span>${HUSARA.adresa}</span><br><span>${HUSARA.radnoVrijeme}</span>
        <div class="counter" title="Brojčanik posjeta"><span>Posjeta:</span><span class="digits" id="digits"></span></div></div>
    </div>
    <div class="bottom"><span>© ${new Date().getFullYear()} Vodoinstalaterski radovi Husara. Sva prava zadržana.</span><span>Područje rada: ${HUSARA.podrucje}</span></div>
  </div></footer>
  <a class="fab" href="tel:${HUSARA.tel}" aria-label="Pozovi">${ico('phone')}</a>`;
}

/* Brojčanik posjeta: counter.php na hostingu (PHP); bez PHP-a prikazuje lokalni broj */
function visitCounter(){
  const show = n => { document.getElementById('digits').innerHTML = String(n).padStart(6,'0').split('').map(d=>`<i>${d}</i>`).join(''); };
  fetch('counter.php',{cache:'no-store'}).then(r=>r.json()).then(d=>show(d.n)).catch(()=>{
    let n = +(localStorage.getItem('husara_v')||0);
    if(!sessionStorage.getItem('husara_s')){ n++; localStorage.setItem('husara_v',n); sessionStorage.setItem('husara_s','1'); }
    show(n);
  });
}

function enhance(){
  document.querySelectorAll('[data-ico]').forEach(e => e.innerHTML = ico(e.dataset.ico));
  document.querySelectorAll('[data-tel]').forEach(e => { e.href = 'tel:'+HUSARA.tel; if(e.dataset.tel==='text') e.textContent = HUSARA.telPrikaz; });
  document.querySelectorAll('[data-cfg]').forEach(e => { e.textContent = HUSARA[e.dataset.cfg]; });
  document.querySelectorAll('[data-mail]').forEach(e => { e.href='mailto:'+HUSARA.email; e.textContent = HUSARA.email; });
  document.querySelectorAll('iframe[data-map]').forEach(e => e.src = 'https://www.google.com/maps?q='+encodeURIComponent(HUSARA.mapaUpit)+'&output=embed');
  document.querySelectorAll('.hero,.page-hero').forEach(e => e.insertAdjacentHTML('beforeend',
    `<svg class="wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path fill="${e.dataset.wave||'#fff'}" d="M0 50c180 40 360 40 540 12s360-50 540-22 270 40 360 30v20H0z"/><path fill="${e.dataset.wave||'#fff'}" opacity=".35" d="M0 30c200 45 400 30 600 5s400-30 600 0 180 30 240 25v30H0z"/></svg>`));
  const io = new IntersectionObserver(es => es.forEach(x => { if(x.isIntersecting){ x.target.classList.add('in'); io.unobserve(x.target); } }),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(e => io.observe(e));
}

/* Forme: poruka se šalje preko WhatsAppa, Vibera ili e-maila */
function formText(f){
  const out = {}, title = f.dataset.send || 'Upit sa web stranice';
  new FormData(f).forEach((v,k) => { if(String(v).trim()) out[k] = out[k] ? out[k]+', '+v : v; });
  return [title, ...Object.entries(out).map(([k,v]) => `${k}: ${v}`)].join('\n');
}
function sendVia(via, text, subject){
  const t = encodeURIComponent(text);
  const url = via==='viber' ? 'viber://forward?text='+t
            : via==='mail' ? `mailto:${HUSARA.email}?subject=${encodeURIComponent(subject||'Upit')}&body=${t}`
            : `https://wa.me/${HUSARA.whatsapp}?text=${t}`;
  window.open(url, via==='wa' ? '_blank' : '_self');
}
function forms(){
  document.querySelectorAll('form[data-send]').forEach(f => {
    f.addEventListener('submit', e => e.preventDefault());
    f.querySelectorAll('[data-via]').forEach(b => b.addEventListener('click', () => {
      if(!f.reportValidity()) return;
      sendVia(b.dataset.via, formText(f), f.dataset.send);
    }));
  });
}

/* Galerija: filteri + uvećani prikaz */
function gallery(){
  const g = document.querySelector('.gallery'); if(!g) return;
  const items = [...g.querySelectorAll('a')];
  document.querySelectorAll('.filters button').forEach(b => b.onclick = () => {
    document.querySelectorAll('.filters button').forEach(x => x.classList.toggle('on', x===b));
    items.forEach(a => a.classList.toggle('hide', b.dataset.f!=='sve' && a.dataset.cat!==b.dataset.f));
  });
  document.body.insertAdjacentHTML('beforeend','<div class="lightbox" id="lb"><button class="lb-x" aria-label="Zatvori">×</button><button class="lb-p" aria-label="Prethodna">‹</button><button class="lb-n" aria-label="Sljedeća">›</button><img alt=""><p></p></div>');
  const lb = document.getElementById('lb'), img = lb.querySelector('img'), cap = lb.querySelector('p'); let i = 0;
  const vis = () => items.filter(a => !a.classList.contains('hide'));
  const show = k => { const v = vis(); i = (k+v.length)%v.length; img.src = v[i].href; cap.textContent = v[i].dataset.title||''; lb.classList.add('open'); };
  items.forEach(a => a.onclick = e => { e.preventDefault(); show(vis().indexOf(a)); });
  lb.querySelector('.lb-x').onclick = () => lb.classList.remove('open');
  lb.querySelector('.lb-p').onclick = () => show(i-1);
  lb.querySelector('.lb-n').onclick = () => show(i+1);
  lb.onclick = e => { if(e.target===lb) lb.classList.remove('open'); };
  document.addEventListener('keydown', e => { if(!lb.classList.contains('open')) return; if(e.key==='Escape') lb.classList.remove('open'); if(e.key==='ArrowLeft') show(i-1); if(e.key==='ArrowRight') show(i+1); });
  const h = location.hash.slice(1); if(h){ const b = document.querySelector(`.filters button[data-f="${h}"]`); if(b) b.click(); }
}

buildHeader(); buildFooter(); enhance(); forms(); gallery(); visitCounter();
window.HUSARA = HUSARA; window.husaraSend = sendVia;
