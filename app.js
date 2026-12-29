const $ = (s) => document.querySelector(s),
  main = $("main"),
  d = $("dialog"),
  p = produits,
  wa = (t) => "https://wa.me/243840718364?text=" + encodeURIComponent(t),
  pic = (i) => i + ".jpg",
  esc = (s) =>
    String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;"),
  link = (url, t) => `<a class=btn href="${url}">${t}</a>`,
  opts = (a) => a.map((x) => `<option>${x}</option>`).join(""),
  field = (n, type = "text", extra = "required") =>
    `<label>${n}<input name="${n}" type="${type}" ${extra}></label>`,
  select = (n, a) =>
    `<label>${n}<select name="${n}">${opts(a)}</select></label>`,
  today = () => new Date(Date.now() + 7200000).toISOString().slice(0, 10),
  dateField = () => field("Date souhaitée", "date", "required min=" + today()),
  paths = [
    "Accueil",
    "Nos pâtisseries",
    "Notre maison",
    "Livraison",
    "Contact",
  ],
  nav = paths.map((x, i) => `<a href="#${i}">${x}</a>`).join(""),
  brand =
    '<a class=brand href="#0">Maison <i>Délice</i><small>PÂTISSERIE</small></a>';
const storage = {
  get(key) {
    try {
      return JSON.parse(localStorage.getItem("delice-" + key) || "[]");
    } catch {
      return [];
    }
  },
  set(key, val) {
    try {
      localStorage.setItem("delice-" + key, JSON.stringify(val));
    } catch {}
  },
};
let cart = storage.get("cart"),
  fav = storage.get("fav"),
  slide = 0,
  chosen = "",
  page = 0;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const icon = (path) =>
  `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
const bag = icon("M4 7H20L21 22H3ZM8 10V6A4 4 0 0 1 16 6V10"),
  heart = icon("M12 21 3 12C-3 4 7 0 12 7C17 0 27 4 21 12Z");
const count = () => cart.reduce((a, x) => a + x.q, 0);
function bagButton() {
  return `<button class=bag aria-label="Panier" onclick="basket()">${bag}<b aria-live="polite">${count()}</b></button>`;
}
$("header").innerHTML =
  brand +
  "<nav>" +
  nav +
  '</nav><aside><button aria-label="Favoris" onclick="favorites()">' +
  heart +
  "</button>" +
  bagButton() +
  '<button class=menu aria-label="Menu" onclick="show(nav)">' +
  icon("M2 8H22M2 16H22") +
  "</button></aside><div class=progress></div>";
const { instagram, tiktok, facebook, email, adresse, studio } = coordonnees;
const socialIcons = [
  [
    "Instagram",
    instagram,
    "M8 2h8q6 0 6 6v8q0 6-6 6H8q-6 0-6-6V8q0-6 6-6 M16 12a4 4 0 1 0-8 0 4 4 0 1 0 8 0 M18 6h.1",
  ],
  [
    "TikTok",
    tiktok,
    "M14 2h3q1 5 5 5v4q-3 0-5-2v7a7 7 0 1 1-8-7v4a3 3 0 1 0 4 3V2Z",
  ],
  ["Facebook", facebook, "M10 22v-9H7V9h3V6q0-5 7-4v4q-3 0-3 2v1h4l-1 4h-3v9Z"],
];
$("footer").innerHTML =
  `<div class=contacts><div><small>Contact</small><a href="tel:+243840718364">084 071 8364</a>${email ? '<a href="mailto:' + email + '">' + email + "</a>" : ""}</div><div><small>${adresse ? "Adresse" : "Livraison"}</small><a href="#3">${adresse || "Zones et horaires"}</a></div></div><div class=social>${socialIcons
    .filter((a) => a[1])
    .map(
      ([name, url, path]) =>
        '<a aria-label="' +
        name +
        '" href="' +
        url +
        '">' +
        icon(path) +
        "</a>",
    )
    .join(
      "",
    )}</div><div class=credit>by <a href="${studio}" target="_blank" rel="noopener">Binary Craft</a></div>`;
function save() {
  storage.set("cart", cart);
  storage.set("fav", fav);
  document
    .querySelectorAll(".bag b")
    .forEach((el) => (el.textContent = count()));
}
function show(html) {
  d.removeAttribute("style");
  d.innerHTML =
    "<div class=bar>" +
    bagButton() +
    '<button class=close aria-label="Fermer" onclick="d.close()">×</button></div>' +
    html;
  if (!d.open) d.showModal();
  d.scrollTop = 0;
}
d.onclick = (e) => {
  if (
    e.target.closest('a[href^="#"]') ||
    (e.detail && e.clientX < d.getBoundingClientRect().left)
  )
    d.close();
};
document.addEventListener("click", (e) => {
  let a = e.target.closest('a[href^="#"]');
  if (a && Number(a.hash.slice(1)) === page) {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: reduced.matches ? "instant" : "smooth",
    });
  }
});
const slides = [
  [
    1,
    "Pâtisserie sur commande",
    "Le bonheur",
    "se déguste.",
    "Des gâteaux à partager, des douceurs à offrir.",
    "Découvrir la collection",
    "L’Intense",
  ],
  [
    3,
    "Le fruit à l’honneur",
    "La vie en",
    "framboise.",
    "La fraîcheur des fruits, la légèreté de la crème.",
    "Choisir ce gâteau",
    "Le Framboisier",
  ],
  [
    13,
    "Les coffrets",
    "À offrir,",
    "à partager.",
    "Six macarons, autant de raisons de faire plaisir.",
    "Découvrir le coffret",
    "Macarons pastel",
  ],
];
const scenes = [
  null,
  [
    3,
    "La collection",
    "Nos",
    "pâtisseries",
    "Du dessert individuel au gâteau à partager. Tout se prépare sur commande.",
    "Voir les desserts",
  ],
  [
    12,
    "Dans les coulisses",
    "Notre",
    "maison",
    "Entrez dans l’univers des textures, des parfums et des petits détails.",
    "Découvrir la maison",
  ],
  [
    5,
    "À domicile",
    "La",
    "livraison",
    "Choisissez votre quartier et découvrez le tarif de livraison.",
    "Consulter les tarifs",
  ],
  [
    7,
    "Une question, une envie ?",
    "Parlons",
    "dessert",
    "Un gâteau à imaginer ensemble ou une précision avant de commander ?",
    "Écrire à la maison",
  ],
];
function jump() {
  document
    .getElementById("contenu")
    .scrollIntoView({ behavior: reduced.matches ? "instant" : "smooth" });
}
function hero(arr) {
  const [i, k, title, em, txt, cta, name] = arr;
  const go = page
    ? "jump()"
    : slide
      ? "detail(" + slide + ")"
      : "category('Tout')";
  return `<section class="hero frame${i}"><div class=still><img fetchpriority=high alt="" src="${pic(i)}"></div><article><small>${k}</small><h1>${title}<br><i>${em}</i></h1><p>${txt}</p><button class=btn onclick="${go}">${cta}</button></article>${name ? `<div class=controls><div class=tracks>${slides.map((a, j) => `<button aria-label="${a[6]}" aria-pressed="${slide === j}" onclick="change(${j})">0${j + 1}</button>`).join("")}</div><button class=signature onclick="detail(${slide})"><span>À la une</span>${name}</button></div>` : ""}</section>`;
}
function change(n) {
  slide = (n + 3) % 3;
  $(".stage").innerHTML = hero(slides[slide]);
  readyHero();
}
function readyHero() {
  const h = $(".hero"),
    img = h.querySelector("img");
  const ready = () => h.classList.add("ready");
  img.decode().then(ready, ready);
  setTimeout(ready, 1100);
}
const tones = {
  Chocolat: "#edd8c7",
  Fruits: "#f8dce3",
  Vanille: "#f6e7ba",
  Café: "#e5cbbb",
  Assorti: "#f3d6ce",
};
function tint(i) {
  return tones[p[i][5]] || "#f7e7d7";
}
const card = (i) =>
  `<article class=card data-i="${i}" style="--tone:${tint(i)}"><button onclick="detail(${i})"><span class=cut><img loading=lazy src="${pic(p[i][0])}" alt="${p[i][1]}"></span><h3>${p[i][1]}</h3><span class=price>${p[i][3]} $</span></button><button class="heart f${i}" aria-label="Favori" aria-pressed="${fav.includes(i)}" onclick="toggle(${i},this)">${heart}</button><button class=plus aria-label="Ajouter ${p[i][1]}" onclick="add(${i})">+</button></article>`;
const grid = (a) => "<div class=grid>" + a.map(card).join("") + "</div>",
  cats = ["Tout", "Gâteaux", "Individuels", "Coffrets", "Tartes"];
const actions = `<div class=actions><button onclick="custom()"><small>01 · Sur mesure</small>Créer mon gâteau</button><button onclick="quiz()"><small>02 · Assistant gourmand</small>Trouver mon dessert</button><button onclick="remind()"><small>03 · Rappels</small>Mes dates à célébrer</button></div>`;
const route = `<svg class=route viewBox="0 0 400 90" fill=none stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path id=trail pathLength="1" d="M10 48C90 130 110 -40 202 44S330 0 389 40"/><circle cx="10" cy="48" r="5"/><circle cx="389" cy="40" r="5"/></svg>`;
const phone = `<svg class=phone viewBox="0 0 200 170" stroke=currentColor stroke-width="2" fill="none" aria-hidden="true"><rect x="45" y="15" width="85" height="137" rx="13"/><path d="M75 25h25M80 143h14"/><g><path fill="#f8e2ca" d="M88 45h85v42h-58l-13 12v-12H88Z"/><path d="M100 61h55m-55 11h32"/></g><g><path fill="#fffaf1" d="M14 91h82v34H39l-11 10v-10H14Z"/><path d="M26 106h54m-54 8h22"/></g></svg>`;
function render() {
  d.close();
  let i = Number(location.hash.slice(1)) || 0;
  if (!paths[i]) i = 0;
  page = i;
  document.title = paths[i] + " · Maison Délice";
  document
    .querySelectorAll("nav a")
    .forEach((a, j) => a.classList.toggle("active", i === j));
  main.innerHTML =
    (i ? hero(scenes[i]) : "<div class=stage></div>") +
    "<div id=contenu>" +
    [
      `<section class="wrap collection"><small>La collection</small><h2>Nos <i>signatures</i></h2><div class=tabs>${cats.map((c) => `<button onclick="category('${c}')">${c}</button>`).join("")}</div>${grid([0, 1, 2, 3])}</section><div class=split><img src="${pic(12)}" alt="Vitrine de pâtisserie"><article><small>Notre maison</small><h2>Au fil des <i>saveurs</i></h2>${link("#2", "Entrer dans la maison")}</article></div>${actions}<section class="wrap steps"><small>Comment commander</small><h2>Du choix à la <i>livraison</i></h2>${route}<p>Composez votre panier, précisez la date et l’adresse, puis envoyez votre demande sur WhatsApp.</p>${link("#3", "Horaires et livraison")}</section><div class=gallery>${[4, 5, 6, 7, 8].map((j) => `<button onclick="detail(${j})"><img loading=lazy src="${pic(p[j][0])}" alt="${p[j][1]}"></button>`).join("")}</div>`,
      `<section class="wrap collection"><small>Sur commande</small><h2>La <i>carte</i></h2><div class=filters><input type=search placeholder="Rechercher" aria-label="Rechercher un dessert" oninput="filterList()"><select aria-label=Catégorie onchange="filterList()">${opts(cats)}</select><select aria-label=Saveur onchange="filterList()">${opts(["Toutes les saveurs", ...new Set(p.map((x) => x[5]))])}</select><select aria-label=Tri onchange="filterList()">${opts(["Sélection", "Prix croissant", "Prix décroissant"])}</select></div><div id=list></div><p class=caption>Photos d’illustration · Tarifs indicatifs en USD</p></section>` +
        actions,
      `<div class=split><img src="${pic(17)}" alt="Éclats de chocolat"><article><small>Le goût du détail</small><h2>Une histoire de <i>textures</i></h2><p>Le croquant du chocolat, le fondant de la ganache, le moelleux du biscuit. Trois textures à retrouver dans L’Intense.</p><button class=btn onclick="detail(0)">Découvrir L’Intense</button></article></div><div class="split reverse"><img src="${pic(15)}" alt="Gâteau multicolore"><article><h2>À votre <i>image</i></h2><p>Une couleur préférée, un prénom, une date. Racontez-nous ce que vous fêtez et imaginons ensemble votre gâteau.</p><button class=btn onclick="custom()">Créer mon gâteau</button></article></div>`,
      `<section class="wrap narrow"><h2>Votre <i>quartier</i></h2>${route}${select("Zone de livraison", Object.keys(zones))}<h3 id=rate></h3><p>Tarifs indicatifs à confirmer avec la maison.</p><div class=faq><i aria-hidden=true>?</i><i aria-hidden=true>?</i><h3>Questions fréquentes</h3><details open><summary>Jours et horaires</summary><p>Indiquez le jour et l’heure souhaités. La maison confirme le créneau et le délai de préparation sur WhatsApp avant le paiement.</p></details><details><summary>Comment régler ma commande ?</summary><p>La maison vous communique le numéro de paiement après vérification du récapitulatif.</p></details></div>${link(wa("Bonjour, quels sont vos horaires et vos prochains créneaux de livraison ?"), "Vérifier les horaires")}</section>`,
      `<section class="wrap narrow"><div class=write><h2>Écrivez-<i>nous</i></h2>${phone}</div>${request("Prise de contact", field("Nom") + select("Sujet", ["Commande", "Adresse et horaires", "Événement", "Autre"]) + '<textarea name=Message placeholder="Votre message" required></textarea>')}</section>` +
        actions,
    ][i] +
    "</div>";
  if (!i) {
    change(0);
    let x;
    $(".stage").ontouchstart = (e) => (x = e.touches[0].clientX);
    $(".stage").ontouchend = (e) => {
      let dx = x - e.changedTouches[0].clientX;
      if (Math.abs(dx) > 55) change(slide + Math.sign(dx));
    };
  } else readyHero();
  let auto = !!chosen;
  if (i === 1) filterList();
  if (i === 3) {
    let s = $("main select");
    s.onchange = () =>
      ($("#rate").textContent = zones[s.value]
        ? zones[s.value] + " $"
        : "Sur demande");
    s.onchange();
  }
  window.scrollTo(0, 0);
  observe();
  paint();
  if (auto) requestAnimationFrame(jump);
}
function category(c) {
  chosen = c;
  location.hash = 1;
}
function filterList() {
  let [q, c, f, o] = document.querySelectorAll(".filters>*");
  if (chosen) {
    c.value = chosen;
    chosen = "";
  }
  let a = p
    .map((_, i) => i)
    .filter(
      (i) =>
        (!c.selectedIndex || p[i][2] == c.value) &&
        (!f.selectedIndex || p[i][5] == f.value) &&
        p[i].join(" ").toLowerCase().includes(q.value.trim().toLowerCase()),
    );
  if (o.selectedIndex)
    a.sort((i, j) => (p[i][3] - p[j][3]) * (o.selectedIndex === 1 ? 1 : -1));
  $("#list").innerHTML = a.length
    ? grid(a)
    : "Aucun dessert trouvé. Essayez une autre saveur.";
  schedule();
}
function toggle(i, b) {
  fav = fav.includes(i) ? fav.filter((j) => j !== i) : fav.concat(i);
  save();
  document
    .querySelectorAll(".f" + i)
    .forEach((el) => el.setAttribute("aria-pressed", fav.includes(i)));
  if (d.open && d.querySelector("h2")?.textContent === "Mes favoris")
    favorites();
}
function favorites() {
  show(
    "<h2>Mes favoris</h2>" +
      (fav.length ? grid(fav) : link("#1", "Explorer la collection")),
  );
}
function detail(i) {
  let [img, n, c, v, t] = p[i],
    big = ["Gâteaux", "Tartes"].includes(c);
  show(
    `<img class=photo src="${pic(img)}" onclick="this.classList.toggle('zoom')" alt="${n}"><h2>${n}</h2><small>La recette</small><p>${t}.</p><details><summary>Allergènes et conservation</summary>Demandez la liste exacte des allergènes et les conseils de conservation à la maison avant de commander. ${link(wa("Bonjour, quels sont les allergènes et les conseils de conservation pour " + n + " ?"), "Demander les détails")}</details><form id=product>${big ? select("Format", ["6 parts", "10 parts"]) + field("Inscription", "text", "maxlength=45") : ""}<label>Quantité<input type=number min=1 max=99 required value=1></label><h3 id=price></h3><button class=btn>Ajouter au panier</button><button class=btn value=go>Commander maintenant</button></form><h3>À découvrir aussi</h3>${grid([(i + 1) % 12, (i + 2) % 12])}`,
  );
  d.style.backgroundColor = tint(i);
  let f = $("#product"),
    unit = () => v + (big && f.querySelector("select").selectedIndex ? 12 : 0),
    q = () => +f.querySelector("[type=number]").value;
  f.oninput = () => ($("#price").textContent = unit() * q() + " $");
  f.oninput();
  f.onsubmit = (e) => {
    e.preventDefault();
    add(
      i,
      q(),
      unit(),
      big ? f.elements[0].value + " " + f.elements[1].value : "",
    );
    if (e.submitter?.value) checkout();
  };
}
function add(
  i,
  q = 1,
  v = p[i][3],
  note = ["Gâteaux", "Tartes"].includes(p[i][2]) ? "6 parts" : "",
) {
  note = note.trim();
  const match = cart.find((x) => x.i === i && x.note === note && x.v === v);
  if (match) match.q += q;
  else cart.push({ i, q, v, note });
  save();
}
const sum = () => cart.reduce((a, x) => a + x.q * x.v, 0),
  desc = (x) => p[x.i][1] + " " + x.note;
function basket() {
  show(
    "<h2>Mon panier</h2>" +
      cart
        .map(
          (x, j) =>
            `<div class=row><img src="${pic(p[x.i][0])}"><div>${esc(desc(x))}<br><button onclick="adjust(${j},-1)">−</button> ${x.q} <button onclick="adjust(${j},1)">+</button></div>${x.q * x.v} $<button onclick="adjust(${j},-9999)">×</button></div>`,
        )
        .join("") +
      (cart.length
        ? `<h3>Sous-total　${sum()} $</h3><button class=btn onclick="checkout()">Passer commande</button>`
        : "") +
      link("#1", "Continuer mes achats"),
  );
}
function adjust(j, k) {
  if ((cart[j].q += k) < 1) cart.splice(j, 1);
  save();
  basket();
}
function request(title, fields) {
  return `<form onsubmit="send(event,this)" data-title="${title}">${fields}<button class=btn>Préparer mon message</button></form>`;
}
function send(e, f) {
  e.preventDefault();
  let msg =
    "Bonjour Maison Délice !\n" +
    f.dataset.title +
    "\n" +
    [...new FormData(f)]
      .filter((x) => x[1])
      .map((x) => x.join(" : "))
      .join("\n");
  if (f.id === "order")
    msg +=
      "\n" +
      cart
        .map((x) => x.q + " × " + desc(x) + " — " + x.q * x.v + " $")
        .join("\n") +
      "\n" +
      $("#total").innerText +
      "\nMerci de confirmer le créneau et le numéro de paiement.";
  let html =
    '<h2>Récapitulatif</h2><p style="white-space:pre-line">' +
    esc(msg) +
    "</p>" +
    link(wa(msg), "Ouvrir WhatsApp") +
    "<p>Appuyez sur Envoyer dans WhatsApp pour transmettre votre demande.</p>";
  if (d.contains(f)) {
    f.hidden = true;
    f.insertAdjacentHTML(
      "afterend",
      "<section>" +
        html +
        '<button onclick="this.parentNode.previousElementSibling.hidden=false;this.parentNode.remove()">Modifier</button></section>',
    );
    d.scrollTop = 0;
  } else show(html);
}
function checkout() {
  show(
    "<h2>Livraison</h2>" +
      request(
        "Commande",
        field("Nom") +
          field("Téléphone", "tel") +
          select("Quartier", Object.keys(zones)) +
          field("Adresse et repère") +
          dateField() +
          field("Heure", "time") +
          '<label><input type=checkbox name=Surprise value=Oui onchange="this.parentNode.nextSibling.disabled=this.parentNode.nextSibling.hidden=!this.checked"> Offrir une surprise</label><fieldset hidden disabled>' +
          field("Destinataire") +
          field("Téléphone du destinataire", "tel") +
          field("Petit mot", "text", "") +
          '</fieldset><textarea name=Instructions placeholder="Instructions particulières"></textarea><p id=total></p>',
      ).replace("<form ", "<form id=order "),
  );
  let s = $("dialog select");
  s.onchange = () => {
    let z = zones[s.value];
    $("#total").textContent = z
      ? "Livraison " + z + " $ · Total indicatif " + (sum() + z) + " $"
      : "Sous-total " + sum() + " $ · Livraison à confirmer";
  };
  s.onchange();
}
function custom() {
  show(
    "<h2>Sur mesure</h2>" +
      request(
        "Demande de devis",
        field("Occasion") +
          dateField() +
          field("Personnes", "number", "min=1 required") +
          select("Forme", ["Rond", "Carré", "Cœur", "Autre"]) +
          field("Saveur et garniture") +
          field("Couleurs et inscription", "text", "") +
          field("Budget en USD", "number", "min=1") +
          "<p>Ajoutez votre photo d’inspiration dans WhatsApp.</p>",
      ),
  );
}
function quiz() {
  show(
    "<h2>Assistant gourmand</h2><form>" +
      select("Occasion", ["À partager", "Pour moi", "Un cadeau"]) +
      select("Envie", ["Au choix", "Chocolat", "Fruits", "Vanille", "Café"]) +
      field("Budget maximal en USD", "number", "min=1 required value=35") +
      "<button class=btn>Trouver ma recette</button></form><section></section>",
  );
  $("dialog form").onsubmit = (e) => {
    e.preventDefault();
    let [o, f, b] = e.target.elements,
      a = p
        .map((_, i) => i)
        .filter(
          (i) =>
            p[i][3] <= +b.value && (!f.selectedIndex || p[i][5] == f.value),
        ),
      match = (i) =>
        [["Gâteaux", "Tartes"], ["Individuels"], ["Coffrets"]][
          o.selectedIndex
        ].includes(p[i][2]);
    $("dialog section").innerHTML = a.length
      ? "<p>Dans votre budget, avec priorité à votre occasion</p>" +
        grid(a.sort((i, j) => match(j) - match(i)).slice(0, 4))
      : "Essayez une autre saveur ou un autre budget.";
  };
}
function remind() {
  show(
    "<h2>Dates à célébrer</h2><p>Ajoutez un rappel à votre agenda pour penser au gâteau avant le grand jour.</p><form>" +
      select("Événement", ["Anniversaire", "Noël", "Mariage", "Autre fête"]) +
      field("Prénom ou occasion", "text", "maxlength=45") +
      dateField() +
      select("Me rappeler", [
        "7 jours avant",
        "3 jours avant",
        "1 jour avant",
      ]) +
      "<button class=btn>Ajouter au calendrier</button><output></output></form><h3>Offres de Noël</h3>" +
      link(
        wa("Bonjour, je souhaite recevoir vos offres de Noël sur WhatsApp."),
        "Demander les offres",
      ),
  );
  let f = $("dialog form"),
    [a, b, c, l] = f.elements;
  a.onchange = () => {
    if (a.selectedIndex === 1)
      c.value = +today().slice(0, 4) + (today().slice(5) > "12-25") + "-12-25";
  };
  f.onsubmit = (e) => {
    e.preventDefault();
    let day = new Date(c.value);
    day.setUTCDate(day.getUTCDate() - parseInt(l.value));
    let when = day.toISOString().slice(0, 10);
    if (when <= today()) {
      $("output").textContent =
        "Cette date est trop proche. Choisissez un délai plus court ou une date plus éloignée.";
      return;
    }
    let stamp = (t) => t.replace(/[-:]/g, "").split(".")[0],
      url = URL.createObjectURL(
        new Blob(
          [
            [
              "BEGIN:VCALENDAR",
              "VERSION:2.0",
              "PRODID:-//Maison Delice//FR",
              "BEGIN:VEVENT",
              "UID:" + Date.now() + "@maisondelice",
              "DTSTAMP:" + stamp(new Date().toISOString()) + "Z",
              "DTSTART:" + stamp(when) + "T090000",
              "SUMMARY:Commander le gâteau - " +
                a.value +
                " " +
                b.value.replace(/[;,]/g, " "),
              "DESCRIPTION:Pour le " + c.value + " https://wa.me/243840718364",
              "BEGIN:VALARM",
              "ACTION:DISPLAY",
              "DESCRIPTION:Penser au gâteau",
              "TRIGGER:PT0M",
              "END:VALARM",
              "END:VEVENT",
              "END:VCALENDAR",
              "",
            ].join("\r\n"),
          ],
          { type: "text/calendar" },
        ),
      ),
      x = document.createElement("a");
    x.href = url;
    x.download = "Maison-Delice.ics";
    x.click();
    $("output").textContent =
      "Ouvrez le fichier et enregistrez le rappel du " +
      when +
      " à 9 h dans votre agenda.";
  };
}
let observer,
  scrolling = false;
function observe() {
  observer?.disconnect();
  observer = new IntersectionObserver(
    (entries) => {
      for (let a of entries)
        if (a.isIntersecting) {
          a.target.classList.add("seen");
          observer.unobserve(a.target);
        }
    },
    { threshold: 0.04 },
  );
  document
    .querySelectorAll(
      "main .wrap>small, main h2, .actions button,.split article,.split img,.gallery button,.tabs,.filters,main form,.faq",
    )
    .forEach((el, i) => {
      el.classList.add("reveal");
      el.style.setProperty(
        "--delay",
        (el.matches("button") ? i % 3 : 0) * 90 + "ms",
      );
      observer.observe(el);
    });
}
const clamp = (x) => Math.min(1, Math.max(0, x));
function paint() {
  scrolling = false;
  const h = $(".hero"),
    y = window.scrollY,
    height = window.innerHeight;
  $("header").classList.toggle("solid", y > 32);
  $(".progress").style.transform =
    "scaleX(" +
    clamp(y / Math.max(1, document.documentElement.scrollHeight - height)) +
    ")";
  if (reduced.matches || !h) return;
  let ratio = clamp(y / h.offsetHeight);
  h.style.setProperty("--scene", ratio);
  for (let el of main.querySelectorAll(".phone,.route,.faq,.split,.card")) {
    let rect = el.getBoundingClientRect();
    if (rect.bottom < -20 || rect.top > height + 50) continue;
    let v = clamp((height - rect.top) / (height + rect.height));
    el.style.setProperty("--travel", v);
    if (el.matches(".route"))
      el.querySelector("path").style.strokeDashoffset =
        1 - clamp((v - 0.06) * 1.65);
    if (el.matches(".card") && v > 0.05) el.classList.add("present");
  }
}
function schedule() {
  if (!scrolling) {
    scrolling = true;
    requestAnimationFrame(paint);
  }
}
addEventListener("scroll", schedule, { passive: true });
addEventListener("resize", schedule);
main.addEventListener("pointerover", (e) => {
  let item = e.target.closest(".card");
  if (item)
    item.closest(".collection").style.backgroundColor = tint(+item.dataset.i);
});
main.addEventListener("pointerout", (e) => {
  let item = e.target.closest(".card");
  if (item && !item.contains(e.relatedTarget))
    item.closest(".collection").style.backgroundColor = "";
});
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
onhashchange = render;
render();
