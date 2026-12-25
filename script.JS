// Modularni JS kod - ZELENI ZALOGAJ (camelCase, W3Schools / Bootstrap 5 obrasci)

const storageKey = "zeleniZalogajOmiljeni";
const dnevnikKey = "zeleniZalogajDnevnik";
let aktivanPrikaz = null;
let aktivnaKategorija = "svi";

const receptiBaza = [
  { id: "salata", naziv: "Salata", kategorija: "lagano", kcal: 190, p: 3, m: 14, uh: 12, vl: 4, modal: "#salata", slika: "./img/salata.jpeg", opis: "Hrskavo povrce, rukola, limun i maslinovo ulje za 10 minuta." },
  { id: "smuti", naziv: "Smuti", kategorija: "dorucak", kcal: 240, p: 9, m: 6, uh: 36, vl: 6, modal: "#smuti", slika: "./img/smuti.jpeg", opis: "Kremasti zeleni napitak od banane, spanaca i mleka." },
  { id: "protein", naziv: "Proteinski obrok", kategorija: "sport", kcal: 480, p: 42, m: 12, uh: 48, vl: 6, modal: "#protein", slika: "./img/proteinski obrok.jpg", opis: "Grilovana piletina, integralni pirinac i brokoli na pari." },
  { id: "kasa", naziv: "Ovsena kasa", kategorija: "dorucak", kcal: 330, p: 13, m: 8, uh: 50, vl: 7, modal: "#kasa", slika: "./img/ovsena kasa.jpg", opis: "Topla ovsena kasa sa sumskim vocem i cimetom." },
  { id: "povrce", naziv: "Grilovano povrce", kategorija: "lagano", kcal: 160, p: 4, m: 9, uh: 16, vl: 5, modal: "#povrce", slika: "./img/grilovano povrće.png", opis: "Tikvice, paprika i sampinjoni sa origanom i belim lukom." },
  { id: "cia", naziv: "Cia puding", kategorija: "uzina", kcal: 260, p: 8, m: 12, uh: 26, vl: 10, modal: "#cia", slika: "./img/chia puding.webp", opis: "Cia semenke, biljno mleko i jagode za uzinu." },
  { id: "grckiJogurt", naziv: "Grcki jogurt cinija", kategorija: "dorucak", kcal: 290, p: 22, m: 14, uh: 20, vl: 4, modal: "#grckiJogurt", slika: "./img/chia puding.webp", opis: "Grcki jogurt, borovnice, orasi i malo meda." },
  { id: "losos", naziv: "Peceni losos", kategorija: "sport", kcal: 410, p: 34, m: 24, uh: 9, vl: 5, modal: "#losos", slika: "./img/proteinski obrok.jpg", opis: "File lososa sa brokolijem i limunovim sokom." },
  { id: "humus", naziv: "Humus cinija", kategorija: "uzina", kcal: 310, p: 10, m: 12, uh: 36, vl: 9, modal: "#humus", slika: "./img/salata.jpeg", opis: "Stapici sargarepe, krastavca i paprike uz humus." },
  { id: "avokado", naziv: "Avokado tost", kategorija: "dorucak", kcal: 340, p: 9, m: 20, uh: 31, vl: 9, modal: "#avokado", slika: "./img/avokado tost.jpg", opis: "Integralni tost sa avokadom, limunom i ceri paradajzom." },
  { id: "desert", naziv: "Zdravi desert", kategorija: "uzina", kcal: 240, p: 6, m: 11, uh: 30, vl: 5, modal: "#desert", slika: "./img/zdrav dezert.webp", opis: "Cokoladni mus od banana, kakaa i putera od kikirikija." },
  { id: "vocniSmuti", naziv: "Vocni smuti", kategorija: "sport", kcal: 250, p: 15, m: 4, uh: 38, vl: 5, modal: "#vocniSmuti", slika: "./img/vocni smuti.webp", opis: "Jagode, maline, banana i grcki jogurt za brzo osvezenje." },
  { id: "potaz", naziv: "Potaz od bundeve", kategorija: "lagano", kcal: 180, p: 5, m: 7, uh: 24, vl: 5, modal: "#potaz", slika: "./img/potaž od bundeve.jpg", opis: "Kremasta corba od bundeve, sargarepe i krompira." },
  { id: "kinoa", naziv: "Kinoa salata", kategorija: "lagano", kcal: 320, p: 10, m: 12, uh: 42, vl: 7, modal: "#kinoa", slika: "./img/kinoa salata.jpg", opis: "Kuvana kinoa, krastavac, paprika, persun i limun." },
  { id: "kuglice", naziv: "Energetske kuglice", kategorija: "uzina", kcal: 190, p: 4, m: 6, uh: 30, vl: 4, modal: "#kuglice", slika: "./img/energetske kuglice.webp", opis: "Urme, ovsene pahuljice, kakao i kokos (2 kuglice)." }
];

const sportSaveti = {
  "Tenis": "Slozeni ugljeni hidrati 2-3h pre meca, banana i elektroliti izmedju setova, 25-35 g proteina posle meca.",
  "Plivanje": "Stabilna hidratacija, ovsena kasa pre treninga i brza obnova glikogena (pirinac + riba/piletina) posle bazena.",
  "Gimnastika": "Lagani obroci bez nadimanja, kvalitetni proteini i dovoljan unos kalcijuma, gvozdja i magnezijuma.",
  "Trcanje": "Fokus na ugljene hidrate pre duzih deonica i elektrolite kod toplijeg vremena.",
  "Teretana": "1,6-2,2 g proteina po kg telesne mase dnevno uz balansirane obroke pre i posle treninga."
};

function ucitajOmiljene() {
  const sacuvano = localStorage.getItem(storageKey);
  return sacuvano ? JSON.parse(sacuvano) : [];
}

function sacuvajOmiljene(lista) {
  localStorage.setItem(storageKey, JSON.stringify(lista));
}

function osveziPrikazOmiljenih() {
  const omiljeni = ucitajOmiljene();
  const brojacEl = document.getElementById("brojacOmiljenih");
  if (brojacEl) brojacEl.textContent = String(omiljeni.length);

  document.querySelectorAll(".dugmeSrce").forEach((dugme) => {
    const id = dugme.getAttribute("data-recipe-id");
    const sacuvan = omiljeni.includes(id);
    dugme.textContent = sacuvan ? "♥" : "♡";
    dugme.classList.toggle("aktivan", sacuvan);
  });
}

function prikaziRezultate(lista, naslov) {
  const kontejner = document.getElementById("rezultatPretrage");
  if (!kontejner) return;

  kontejner.innerHTML = "";
  kontejner.classList.remove("d-none");

  const zaglavlje = document.createElement("div");
  zaglavlje.className = "col-12 mb-2 d-flex justify-content-between align-items-center";
  zaglavlje.innerHTML = `<strong>${naslov} (${lista.length})</strong>`;
  kontejner.appendChild(zaglavlje);

  if (lista.length === 0) {
    kontejner.innerHTML += `<div class="col-12 text-muted">Nema recepata za izabrani kriterijum.</div>`;
    return;
  }

  const omiljeni = ucitajOmiljene();
  lista.forEach((r) => {
    const jeSrce = omiljeni.includes(r.id);
    const col = document.createElement("div");
    col.className = "col-md-4 mb-3";
    col.innerHTML = `
      <div class="kartica" data-recipe-id="${r.id}">
        <img src="${r.slika}" class="karticaSlika" alt="${r.naziv}">
        <div class="karticaTelo">
          <h5>${r.naziv} <span class="badge bg-success">${r.kcal} kcal</span></h5>
          <p>${r.opis}</p>
          <small class="text-muted mb-2">${r.p}g P • ${r.m}g M • ${r.uh}g UH • ${r.vl}g VL</small>
          <div class="d-flex gap-2 align-items-center">
            <button type="button" class="btn btn-success btn-sm" data-bs-toggle="modal" data-bs-target="${r.modal}">Pogledaj recept</button>
            <button type="button" class="dugmeSrce ${jeSrce ? "aktivan" : ""}" data-recipe-id="${r.id}">${jeSrce ? "♥" : "♡"}</button>
          </div>
        </div>
      </div>`;
    kontejner.appendChild(col);
  });
}

function inicijalizujSrca() {
  document.addEventListener("click", (event) => {
    const dugme = event.target.closest(".dugmeSrce");
    if (!dugme) return;

    const id = dugme.getAttribute("data-recipe-id");
    const omiljeni = ucitajOmiljene();
    const idx = omiljeni.indexOf(id);
    if (idx === -1) omiljeni.push(id);
    else omiljeni.splice(idx, 1);

    sacuvajOmiljene(omiljeni);
    osveziPrikazOmiljenih();

    if (aktivanPrikaz === "omiljeni") {
      const filtrirani = receptiBaza.filter((r) => omiljeni.includes(r.id));
      prikaziRezultate(filtrirani, "Sacuvani recepti");
    }
  });
}

function primeniFilterPretrage() {
  const input = document.getElementById("pretragaRecepata");
  const kontejner = document.getElementById("rezultatPretrage");
  const upit = input ? input.value.trim().toLowerCase() : "";

  if (aktivanPrikaz === "omiljeni") {
    const omiljeni = ucitajOmiljene();
    const lista = receptiBaza.filter((r) => omiljeni.includes(r.id));
    prikaziRezultate(lista, "Sacuvani recepti");
    return;
  }

  if (!upit && aktivnaKategorija === "svi") {
    aktivanPrikaz = null;
    if (kontejner) {
      kontejner.classList.add("d-none");
      kontejner.innerHTML = "";
    }
    return;
  }

  aktivanPrikaz = "pretraga";
  const lista = receptiBaza.filter((r) => {
    const okKat = aktivnaKategorija === "svi" || r.kategorija === aktivnaKategorija;
    const okUpit = !upit || `${r.naziv} ${r.opis} ${r.kategorija}`.toLowerCase().includes(upit);
    return okKat && okUpit;
  });
  prikaziRezultate(lista, "Rezultati pretrage");
}

function inicijalizujPretragu() {
  const input = document.getElementById("pretragaRecepata");
  const dugmeOmiljeni = document.getElementById("dugmeOmiljeni");
  const resetDugme = document.getElementById("resetPretrage");
  const katDugmad = document.querySelectorAll(".kategorijaFilter");

  if (input) input.addEventListener("input", () => {
    aktivanPrikaz = "pretraga";
    primeniFilterPretrage();
  });

  if (dugmeOmiljeni) dugmeOmiljeni.addEventListener("click", () => {
    aktivanPrikaz = "omiljeni";
    primeniFilterPretrage();
  });

  katDugmad.forEach((btn) => {
    btn.addEventListener("click", () => {
      katDugmad.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      aktivnaKategorija = btn.getAttribute("data-kategorija") || "svi";
      aktivanPrikaz = "pretraga";
      primeniFilterPretrage();
    });
  });

  if (resetDugme) resetDugme.addEventListener("click", () => {
    aktivanPrikaz = null;
    aktivnaKategorija = "svi";
    if (input) input.value = "";
    katDugmad.forEach((b) => b.classList.toggle("active", b.getAttribute("data-kategorija") === "svi"));
    const kontejner = document.getElementById("rezultatPretrage");
    if (kontejner) {
      kontejner.classList.add("d-none");
      kontejner.innerHTML = "";
    }
  });
}

function inicijalizujKalkulator() {
  const forma = document.getElementById("kalkulatorForma");
  const ishod = document.getElementById("kalkulatorRezultat");
  if (!forma || !ishod) return;

  forma.addEventListener("submit", (e) => {
    e.preventDefault();
    const pol = document.getElementById("calcPol").value;
    const tezina = Number(document.getElementById("calcTezina").value) || 65;
    const visina = Number(document.getElementById("calcVisina").value) || 170;
    const godine = Number(document.getElementById("calcGodine").value) || 20;
    const aktivnost = Number(document.getElementById("calcAktivnost").value) || 1.55;
    const cilj = Number(document.getElementById("calcCilj").value) || 0;

    const bmr = pol === "z"
      ? 10 * tezina + 6.25 * visina - 5 * godine - 161
      : 10 * tezina + 6.25 * visina - 5 * godine + 5;
    const kcal = Math.round(bmr * aktivnost + cilj);
    const proteini = Math.round(tezina * 1.8);
    const masti = Math.round((kcal * 0.28) / 9);
    const uh = Math.max(40, Math.round((kcal - proteini * 4 - masti * 9) / 4));
    const voda = (tezina * 0.035).toFixed(1);

    ishod.innerHTML = `
      <div class="alert alert-success mb-0">
        <strong>Preporuceni dnevni okvir: ${kcal} kcal</strong><br>
        Proteini: <strong>${proteini} g</strong> • Masti: <strong>${masti} g</strong> • Ugljeni hidrati: <strong>${uh} g</strong> • Voda: <strong>~${voda} L</strong>
      </div>`;
  });
}

function inicijalizujDnevnik() {
  const forma = document.getElementById("dnevnikForma");
  const listaEl = document.getElementById("dnevnikLista");
  const zbirEl = document.getElementById("dnevnikZbir");
  const ocistiBtn = document.getElementById("ocistiDnevnik");
  if (!forma || !listaEl || !zbirEl) return;

  function ucitaj() {
    return JSON.parse(localStorage.getItem(dnevnikKey) || "[]");
  }

  function render() {
    const stavke = ucitaj();
    const ukupno = stavke.reduce((s, x) => s + x.kcal, 0);
    const p = stavke.reduce((s, x) => s + x.p, 0);
    zbirEl.textContent = `Ukupno: ${ukupno} kcal • ${p} g proteina`;
    listaEl.innerHTML = stavke.length
      ? stavke.map((x, i) => `<li class="list-group-item d-flex justify-content-between align-items-center"><span><strong>${x.naziv}</strong> (${x.kcal} kcal, ${x.p}g P)</span><button type="button" class="btn btn-sm btn-outline-danger" data-idx="${i}">×</button></li>`).join("")
      : `<li class="list-group-item text-muted">Jos nema dodatih obroka za danas.</li>`;
  }

  forma.addEventListener("submit", (e) => {
    e.preventDefault();
    const naziv = document.getElementById("dnevnikNaziv").value.trim();
    const kcal = Number(document.getElementById("dnevnikKcal").value) || 0;
    const p = Number(document.getElementById("dnevnikProteini").value) || 0;
    if (!naziv || kcal <= 0) return;
    const stavke = ucitaj();
    stavke.push({ naziv, kcal, p });
    localStorage.setItem(dnevnikKey, JSON.stringify(stavke));
    forma.reset();
    render();
  });

  listaEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-idx]");
    if (!btn) return;
    const stavke = ucitaj();
    stavke.splice(Number(btn.getAttribute("data-idx")), 1);
    localStorage.setItem(dnevnikKey, JSON.stringify(stavke));
    render();
  });

  if (ocistiBtn) ocistiBtn.addEventListener("click", () => {
    localStorage.removeItem(dnevnikKey);
    render();
  });

  render();
}

function inicijalizujSportSekciju() {
  const tabovi = document.querySelectorAll(".sportTab");
  const kartice = document.querySelectorAll("#sportKartice [data-sport-grupa]");
  const sportDugmad = document.querySelectorAll(".sportFilter");
  const savetEl = document.getElementById("sportSavet");

  tabovi.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabovi.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const grupa = tab.getAttribute("data-sport-tab");
      kartice.forEach((k) => k.classList.toggle("border-warning", k.getAttribute("data-sport-grupa") === grupa));
    });
  });

  sportDugmad.forEach((btn) => {
    btn.addEventListener("click", () => {
      sportDugmad.forEach((d) => {
        d.classList.remove("btn-light");
        d.classList.add("btn-outline-light");
      });
      btn.classList.remove("btn-outline-light");
      btn.classList.add("btn-light");
      const sport = btn.getAttribute("data-sport");
      if (savetEl && sportSaveti[sport]) {
        savetEl.innerHTML = `<strong>${sport}:</strong> ${sportSaveti[sport]}`;
      }
    });
  });
}

function inicijalizujKontaktFormu() {
  const forma = document.getElementById("kontaktForma");
  const obavestenje = document.getElementById("kontaktObavestenje");
  if (!forma || !obavestenje) return;

  forma.addEventListener("submit", (e) => {
    e.preventDefault();
    const ime = document.getElementById("imeKontakt")?.value.trim() || "korisnice";
    obavestenje.textContent = `Hvala, ${ime}! Poruka je uspesno zabelezena.`;
    obavestenje.classList.remove("d-none");
    forma.reset();
  });
}

function inicijalizujDugmeVrh() {
  const dugme = document.getElementById("nazadNaVrh");
  if (!dugme) return;
  window.addEventListener("scroll", () => dugme.classList.toggle("d-none", window.scrollY < 350));
  dugme.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

document.addEventListener("DOMContentLoaded", () => {
  inicijalizujSrca();
  osveziPrikazOmiljenih();
  inicijalizujPretragu();
  inicijalizujKalkulator();
  inicijalizujDnevnik();
  inicijalizujSportSekciju();
  inicijalizujKontaktFormu();
  inicijalizujDugmeVrh();
});