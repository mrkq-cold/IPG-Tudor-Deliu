/* ============================================================
   COMPORTAMENTUL SITE-ULUI (meniu, orar, noutăți)
   Conținutul se editează în continut.js, nu aici.
   ============================================================ */

/* ---------- Meniul de pe telefon + anul din subsol ---------- */
(function () {
  const buton = document.getElementById('buton-meniu');
  const meniu = document.getElementById('meniu');
  if (buton && meniu) {
    buton.addEventListener('click', function () {
      const deschis = meniu.classList.toggle('deschis');
      buton.setAttribute('aria-expanded', String(deschis));
    });
    meniu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        meniu.classList.remove('deschis');
        buton.setAttribute('aria-expanded', 'false');
      }
    });
  }
  const an = document.getElementById('an');
  if (an) an.textContent = new Date().getFullYear();
})();


/* ---------- Ajutoare ---------- */

/* Scrie un text într-un element. Ce e între [paranteze drepte] devine galben (de completat). */
function scrieText(element, text) {
  element.textContent = '';
  String(text).split(/(\[[^\]]*\])/).forEach(function (parte) {
    if (!parte) return;
    if (/^\[[^\]]*\]$/.test(parte)) {
      const s = document.createElement('span');
      s.className = 'ph';
      s.textContent = parte;
      element.appendChild(s);
    } else {
      element.appendChild(document.createTextNode(parte));
    }
  });
  return element;
}

/* Creează un element: nod('p', 'clasa-css', 'text') */
function nod(tag, clasa, text) {
  const e = document.createElement(tag);
  if (clasa) e.className = clasa;
  if (text !== undefined) scrieText(e, text);
  return e;
}

/* "V" -> "Clasa a V-a", "I" -> "Clasa I", "V A" -> "Clasa a V-a A" */
function numeClasa(c) {
  const parti = c.split(' ');
  const baza = parti[0];
  const litera = parti.slice(1).join(' ');
  const nume = baza === 'I' ? 'Clasa I' : 'Clasa a ' + baza + '-a';
  return litera ? nume + ' ' + litera : nume;
}


/* ---------- Prima pagină: ultimele noutăți ---------- */
(function () {
  const loc = document.getElementById('stiri-acasa');
  if (!loc || typeof NOUTATI === 'undefined') return;

  const prima = NOUTATI[0];
  if (!prima) {
    loc.appendChild(nod('p', '', 'Nu sunt noutăți încă.'));
    return;
  }

  const mare = nod('article', 'stire-mare');
  if (prima.imagine) {
    const img = document.createElement('img');
    img.src = prima.imagine;
    img.alt = '';
    mare.appendChild(img);
  }
  mare.appendChild(nod('p', 'data', prima.data));
  const h = nod('h3');
  const a = document.createElement('a');
  a.href = 'noutati.html#stire-0';
  scrieText(a, prima.titlu);
  h.appendChild(a);
  mare.appendChild(h);
  mare.appendChild(nod('p', '', String(prima.text).split('\n\n')[0]));
  loc.appendChild(mare);

  const ul = nod('ul', 'lista-stiri');
  NOUTATI.slice(1, 4).forEach(function (s, i) {
    const li = document.createElement('li');
    const link = document.createElement('a');
    link.href = 'noutati.html#stire-' + (i + 1);
    link.appendChild(nod('p', 'data', s.data));
    link.appendChild(nod('h3', '', s.titlu));
    li.appendChild(link);
    ul.appendChild(li);
  });
  loc.appendChild(ul);
})();


/* ---------- Pagina Noutăți: lista + filtrare pe categorii ---------- */
(function () {
  const lista = document.getElementById('lista-noutati');
  const filtre = document.getElementById('filtre');
  if (!lista || !filtre || typeof NOUTATI === 'undefined') return;

  const categorii = ['Toate'];
  NOUTATI.forEach(function (s) {
    if (s.categorie && categorii.indexOf(s.categorie) === -1) categorii.push(s.categorie);
  });

  const cerut = new URLSearchParams(location.search).get('categorie');
  let curenta = categorii.indexOf(cerut) !== -1 ? cerut : 'Toate';

  function deseneaza() {
    lista.textContent = '';
    let nr = 0;
    NOUTATI.forEach(function (s, i) {
      if (curenta !== 'Toate' && s.categorie !== curenta) return;
      nr++;
      const art = nod('article', 'stire');
      art.id = 'stire-' + i;

      if (s.imagine) {
        const img = document.createElement('img');
        img.src = s.imagine;
        img.alt = '';
        art.appendChild(img);
      }
      const d = nod('p', 'data', s.data);
      if (s.categorie) d.appendChild(nod('span', 'eticheta', s.categorie));
      art.appendChild(d);
      art.appendChild(nod('h2', '', s.titlu));
      String(s.text).split('\n\n').forEach(function (p) {
        art.appendChild(nod('p', '', p));
      });
      lista.appendChild(art);
    });
    if (!nr) lista.appendChild(nod('p', '', 'Nu sunt noutăți în această categorie.'));

    filtre.querySelectorAll('button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.cat === curenta));
    });
  }

  categorii.forEach(function (c) {
    const b = nod('button', '', c);
    b.type = 'button';
    b.dataset.cat = c;
    b.addEventListener('click', function () {
      curenta = c;
      deseneaza();
    });
    filtre.appendChild(b);
  });

  deseneaza();

  if (location.hash.length > 1) {
    const tinta = document.getElementById(location.hash.slice(1));
    if (tinta) tinta.scrollIntoView();
  }
})();


/* ---------- Pagina Orar: alegi clasa, vezi orarul ---------- */
(function () {
  const radacina = document.getElementById('orar');
  if (!radacina || typeof CLASE === 'undefined') return;

  const butoane = document.getElementById('alege-clasa');
  const titlu = document.getElementById('titlu-clasa');
  const nota = document.getElementById('nota-orar');
  const tabel = document.getElementById('tabel-orar');

  function arata(clasa) {
    butoane.querySelectorAll('button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.clasa === clasa));
    });
    scrieText(titlu, numeClasa(clasa));

    const date = ORAR[clasa] || {};
    let nrOre = 6;
    ZILE.forEach(function (z) {
      nrOre = Math.max(nrOre, (date[z] || []).length);
    });
    const areDate = ZILE.some(function (z) {
      return (date[z] || []).some(Boolean);
    });
    nota.hidden = areDate;

    const t = document.createElement('table');
    t.className = 'orar';
    t.setAttribute('aria-label', 'Orarul pentru ' + numeClasa(clasa));

    const cap = document.createElement('thead');
    const rc = document.createElement('tr');
    ['Ora'].concat(ZILE).forEach(function (z) {
      const th = document.createElement('th');
      th.scope = 'col';
      th.textContent = z;
      rc.appendChild(th);
    });
    cap.appendChild(rc);
    t.appendChild(cap);

    const corp = document.createElement('tbody');
    for (let i = 0; i < nrOre; i++) {
      const tr = document.createElement('tr');
      const th = document.createElement('th');
      th.scope = 'row';
      th.textContent = i + 1;
      tr.appendChild(th);
      ZILE.forEach(function (z) {
        const materie = (date[z] || [])[i];
        const td = document.createElement('td');
        if (!materie) td.className = 'gol';
        scrieText(td, materie || '–');
        tr.appendChild(td);
      });
      corp.appendChild(tr);
    }
    t.appendChild(corp);

    tabel.textContent = '';
    tabel.appendChild(t);
  }

  CLASE.forEach(function (c) {
    const b = nod('button', '', c);
    b.type = 'button';
    b.dataset.clasa = c;
    b.addEventListener('click', function () {
      arata(c);
      try { history.replaceState(null, '', '#clasa-' + encodeURIComponent(c)); } catch (e) {}
    });
    butoane.appendChild(b);
  });

  function clasaDinAdresa() {
    try {
      const h = decodeURIComponent(location.hash);
      if (h.indexOf('#clasa-') === 0 && CLASE.indexOf(h.slice(7)) !== -1) return h.slice(7);
    } catch (e) {}
    return CLASE[0];
  }
  arata(clasaDinAdresa());

  const print = document.getElementById('printeaza');
  if (print) print.addEventListener('click', function () { window.print(); });

  /* Orarul soneriilor */
  const sonerii = document.getElementById('sonerii-tabel');
  if (sonerii && typeof SONERII !== 'undefined') {
    const t = document.createElement('table');
    t.className = 'sonerii-tabel';
    SONERII.forEach(function (rand) {
      const tr = document.createElement('tr');
      const th = document.createElement('th');
      th.scope = 'row';
      th.textContent = rand[0];
      const td = nod('td', '', rand[1]);
      tr.appendChild(th);
      tr.appendChild(td);
      t.appendChild(tr);
    });
    sonerii.appendChild(t);
  }
})();
