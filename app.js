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
  link = (url, t) => `<a class=btn href="${url}">${t} ↗</a>`,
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
let cart = JSON.parse(localStorage.cart || "[]"),
  fav = JSON.parse(localStorage.fav || "[]"),
  timer,
  slide = 0;
const icon = (path) =>
  `<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="${path}"/></svg>`;
$("header").innerHTML =
  brand +
  "<nav>" +
  nav +
  '</nav><aside><button aria-label="Favoris" onclick="favorites()">' +
  icon("M12 21 3 12C-3 4 7 0 12 7C17 0 27 4 21 12Z") +
  '</button><button aria-label="Panier" onclick="basket()">' +
  icon("M4 7H20L21 22H3ZM8 10V6A4 4 0 0 1 16 6V10") +
  '<b id=count></b></button><button class=menu aria-label="Menu" onclick="show(nav)">' +
  icon("M2 7H22M2 16H22") +
  "</button></aside>";
$("footer").innerHTML =
  brand +
  "<section>" +
  nav +
  '</section><section><button onclick="remind()">Mes rappels</button><a href="tel:+243840718364">084 071 8364</a><a href="' +
  wa("Bonjour, je souhaite un renseignement.") +
  '">WhatsApp ↗</a></section><small>Visuels d’illustration · Prix indicatifs en USD · BinaireCraft</small>';
function save() {
  localStorage.cart = JSON.stringify(cart);
  localStorage.fav = JSON.stringify(fav);
  $("#count").textContent = cart.reduce((a, b) => a + b.q, 0);
}
save();
function show(html) {
  d.innerHTML =
    '<button class=close aria-label="Fermer" onclick="d.close()">×</button>' +
    html;
  d.showModal();
  d.scrollTop = 0;
}
d.onclick = (e) => {
  if (
    e.target.closest('a[href^="#"]') ||
    (e.clientX < d.getBoundingClientRect().left && e.detail)
  )
    d.close();
};
const slides = [
  [1, "Le bonheur<br><i>se déguste.</i>", "L’Intense"],
  [3, "La vie en<br><i>framboise.</i>", "Le Framboisier"],
  [13, "À offrir,<br><i>à partager.</i>", "Macarons pastel"],
];
function hero(i, k, title, body = "") {
  return `<section class="hero"><img alt="" src="${pic(i)}"><article><small>${k}</small><h1>${title}</h1>${body}</article></section>`;
}
function change(n) {
  clearInterval(timer);
  slide = (n + 3) % 3;
  let [i, title, name] = slides[slide];
  $(".stage").innerHTML =
    hero(
      i,
      "Maison de pâtisserie",
      title,
      link("#1", "Découvrir la collection"),
    ) +
    `<div class=controls><button onclick="change(${slide - 1})" aria-label="Précédent">←</button> 0${slide + 1} <progress max=3 value=${slide + 1}></progress> 03 <button onclick="change(${slide + 1})" aria-label="Suivant">→</button><button onclick="detail(${slide})">${name} ↗</button></div>`;
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    timer = setInterval(() => change(slide + 1), 8500);
}
const card = (i) =>
    `<article class=card><button onclick="detail(${i})"><img loading=lazy src="${pic(p[i][0])}" alt="${p[i][1]}"><h3>${p[i][1]}</h3>${p[i][3]} $</button><button class=heart aria-label="Favori" onclick="toggle(${i},this)">${fav.includes(i) ? "♥" : "♡"}</button><button class=plus aria-label="Ajouter" onclick="add(${i})">+</button></article>`,
  grid = (a) => "<div class=grid>" + a.map(card).join("") + "</div>",
  cats = ["Tout", "Gâteaux", "Individuels", "Coffrets", "Tartes"],
  actions =
    '<div class=actions><button onclick="custom()">Créer mon gâteau ↗</button><button onclick="quiz()">Assistant gourmand ↗</button><button onclick="remind()">Mes dates à célébrer ↗</button></div>';
function render() {
  clearInterval(timer);
  d.close();
  let i = Number(location.hash.slice(1)) || 0;
  document
    .querySelectorAll("nav a")
    .forEach((a, j) => a.classList.toggle("active", i === j));
  main.innerHTML =
    [
      `<div class=stage></div><section class=wrap><small>La collection</small><h2>Nos <i>signatures</i></h2><div class=tabs>${cats.map((c) => `<button onclick="category('${c}')">${c}</button>`).join("")}</div>${grid([0, 1, 2, 3])}</section><div class=split><img src="${pic(12)}"><article><small>Notre maison</small><h2>Au fil des <i>saveurs</i></h2>${link("#2", "Entrer dans la maison")}</article></div>${actions}<section class=wrap><h2>Du choix à la <i>livraison</i></h2><p>01　Composez votre panier　 ·　 02　Indiquez la date et l’adresse　 ·　 03　Confirmez sur WhatsApp</p>${link("#3", "Horaires et livraison")}</section><div class=gallery>${[4, 5, 6, 7, 8].map((j) => `<button onclick="detail(${j})"><img src="${pic(p[j][0])}" alt="${p[j][1]}"></button>`).join("")}</div>`,
      hero(
        3,
        "La collection",
        "Nos <i>pâtisseries</i>",
        "Chaque douceur se prépare sur commande.",
      ) +
        `<section class=wrap><div class=filters><input type=search placeholder="Rechercher un dessert" oninput="filterList()"><select aria-label=Catégorie onchange="filterList()">${opts(cats)}</select><select aria-label=Saveur onchange="filterList()">${opts(["Toutes les saveurs", ...new Set(p.map((x) => x[5]))])}</select><select aria-label=Tri onchange="filterList()">${opts(["Sélection", "Prix croissant", "Prix décroissant"])}</select></div><div id=list></div></section>` +
        actions,
      hero(
        12,
        "Entrez dans notre univers",
        "Notre <i>maison</i>",
        link("#1", "Voir la vitrine"),
      ) +
        `<div class=split><img src="${pic(17)}"><article><small>Le goût du détail</small><h2>Une histoire de <i>textures</i></h2><p>Tout commence avec une bouchée. Le croquant d’un éclat de chocolat, le fondant de la ganache, le moelleux du biscuit. Trois textures à retrouver dans L’Intense.</p><button class=btn onclick="detail(0)">Découvrir L’Intense ↗</button></article></div><div class="split reverse"><img src="${pic(15)}"><article><h2>À votre <i>image</i></h2><p>Une couleur préférée, un prénom, une date. Racontez-nous ce que vous fêtez et imaginons ensemble votre gâteau.</p><button class=btn onclick="custom()">Créer mon gâteau ↗</button></article></div>`,
      hero(
        13,
        "À domicile",
        "La <i>livraison</i>",
        "Une attention à déposer à la bonne adresse.",
      ) +
        `<section class="wrap narrow"><h2>Votre <i>quartier</i></h2>${select("Zone de livraison", Object.keys(zones))}<h3 id=rate></h3><p>Tarifs indicatifs à confirmer avec la maison.</p><details open><summary>Jours et horaires</summary><p>Indiquez le jour et l’heure souhaités. La maison confirme le créneau et le délai de préparation sur WhatsApp avant le paiement.</p></details><details><summary>Comment régler ma commande ?</summary><p>La maison vous communique le numéro de paiement après vérification du récapitulatif.</p></details>${link(wa("Bonjour, quels sont vos horaires et vos prochains créneaux de livraison ?"), "Vérifier les horaires")}</section>`,
      hero(
        6,
        "Un projet, une question ?",
        "Parlons <i>dessert</i>",
        '<a href="tel:+243840718364">084 071 8364 ↗</a>',
      ) +
        `<section class="wrap narrow"><h2>Écrivez-<i>nous</i></h2>${request("Prise de contact", field("Nom") + select("Sujet", ["Commande", "Adresse et horaires", "Événement", "Autre"]) + '<textarea name=Message placeholder="Votre message" required></textarea>')}</section>` +
        actions,
    ][i] || "";
  if (!i) {
    change(0);
    let x;
    $(".stage").ontouchstart = (e) => (x = e.touches[0].clientX);
    $(".stage").ontouchend = (e) => {
      let dx = x - e.changedTouches[0].clientX;
      if (Math.abs(dx) > 55) change(slide + Math.sign(dx));
    };
  }
  if (i === 1) filterList();
  if (i === 3) {
    let s = $("main select");
    s.onchange = () =>
      ($("#rate").textContent = zones[s.value]
        ? zones[s.value] + " $"
        : "Sur demande");
    s.onchange();
  }
  scrollTo(0, 0);
}
function category(c) {
  location.hash = 1;
  chosen = c;
}
let chosen = "";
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
}
function toggle(i, b) {
  fav = fav.includes(i) ? fav.filter((j) => j !== i) : fav.concat(i);
  save();
  b.textContent = fav.includes(i) ? "♥" : "♡";
  if (d.open) favorites();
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
    if (e.submitter.value) checkout();
  };
}
function add(
  i,
  q = 1,
  v = p[i][3],
  note = ["Gâteaux", "Tartes"].includes(p[i][2]) ? "6 parts" : "",
) {
  cart.push({ i, q, v, note });
  save();
  basket();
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
        ? `<h3>Sous-total　${sum()} $</h3><button class=btn onclick="checkout()">Passer commande →</button>`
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
  return `<form onsubmit="send(event,this)" data-title="${title}">${fields}<button class=btn>Préparer mon message →</button></form>`;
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
      "<button class=btn>Ajouter au calendrier ↓</button><output></output></form><h3>Offres de Noël</h3>" +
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
onhashchange = render;
render();
