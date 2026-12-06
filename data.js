// Skissdata: tavlorna som de står på ateljelindhall.com/galleri (1/12 2026).
// Priserna höjda 1/12 (Andreas/farmor): 30×30 1200, 30×40 1900, 40×40 2300, 40×50 2800, 50×70 3700.
// Sålda tavlor har kvar sitt gamla pris (visas inte).
const VERK = [
  { nr: 1,  titel: "Balans",                bild: "bilder/01.jpg", storlek: "40×40", pris: 2300,  sald: false, tema: "Stad & människor" },
  { nr: 2,  titel: "Härliga Hugo",          bild: "bilder/02.jpg", storlek: "30×40", pris: 1900,  sald: false, tema: "Djur & natur" },
  { nr: 3,  titel: "Byggarbetsplats",       bild: "bilder/03.jpg", storlek: "50×60", pris: 2900, sald: true,  tema: "Stad & människor" },
  { nr: 4,  titel: "Med sikte på kottarna", bild: "bilder/04.jpg", storlek: "40×50", pris: 2800,  sald: false, tema: "Djur & natur" },
  { nr: 5,  titel: "Staden",                bild: "bilder/05.jpg", storlek: "40×50", pris: 2800,  sald: false, tema: "Stad & människor" },
  { nr: 6,  titel: "7:ans spårvagn",        bild: "bilder/06.jpg", storlek: "40×50", pris: 2800,  sald: true,  tema: "Stad & människor" },
  { nr: 7,  titel: "Stor humla",            bild: "bilder/07.jpg", storlek: "50×40", pris: 2800,  sald: false, tema: "Djur & natur" },
  { nr: 8,  titel: "Stugbyn",               bild: "bilder/08.jpg", storlek: "50×70", pris: 3700,  sald: false, tema: "Landskap & ljus" },
  { nr: 9,  titel: "Skymning",              bild: "bilder/09.jpg", storlek: "50×70", pris: 3200, sald: true,  tema: "Landskap & ljus" },
  { nr: 10, titel: "Prästkrage",            bild: "bilder/10.jpg", storlek: "30×30", pris: 1200,   sald: false, tema: "Djur & natur" },
  { nr: 11, titel: "Solnedgång",            bild: "bilder/11.jpg", storlek: "40×50", pris: 2800,  sald: false, tema: "Landskap & ljus" },
  { nr: 12, titel: "Kallt landskap",        bild: "bilder/12.jpg", storlek: "50×70", pris: 3700,  sald: false, tema: "Landskap & ljus" },
  { nr: 13, titel: "Färgglatt",             bild: "bilder/13.jpg", storlek: "40×50", pris: 2200, sald: true,  tema: "Stad & människor" },
  { nr: 14, titel: "Hand i hand",           bild: "bilder/14.jpg", storlek: "50×40", pris: 2800,  sald: false, tema: "Stad & människor" },
  { nr: 15, titel: "Vänner",                bild: "bilder/15.jpg", storlek: "50×40", pris: 2200, sald: true,  tema: "Landskap & ljus" },
  { nr: 16, titel: "Skogens guld",          bild: "bilder/16.jpg", storlek: "40×40", pris: 2300,  sald: false, tema: "Djur & natur" },
  { nr: 17, titel: "Trandans",              bild: "bilder/17.jpg", storlek: "30×30", pris: 900,  sald: true,  tema: "Djur & natur" },
  { nr: 18, titel: "Kristallkrona",         bild: "bilder/18.jpg", storlek: "50×70", pris: 3700,  sald: false, tema: "Stad & människor" },
  // Nya 5/12 (farmor via sms). Fönstertavlorna 2500 kr/st (farmor rättade 5/12 kväll).
// 7:ans spårvagn såld (Andreas 5/12).
  // Titlarna tolkade efter fönstrets färg: röd tavla med svart fönster = Svart fönster. Inte bekräftat.
  { nr: 19, titel: "Paret", ny: true,                 bild: "bilder/23.jpg", storlek: "40×50", pris: 2800,  sald: false, tema: "Stad & människor" },
  { nr: 20, titel: "Svart fönster", ny: true,         bild: "bilder/24.jpg", storlek: "40×50", pris: 2500,  sald: false, tema: "Stad & människor", teknik: "Akvarell/collage" },
  { nr: 21, titel: "Rött fönster", ny: true,          bild: "bilder/25.jpg", storlek: "40×50", pris: 2500,  sald: false, tema: "Stad & människor", teknik: "Akvarell/collage" },
  // Nya 5/12 kväll (farmor via sms): 2200 kr + 30 % = 2800 kr.
  { nr: 22, titel: "Hästen", ny: true,                bild: "bilder/26.jpg", storlek: "40×50", pris: 2800,  sald: false, tema: "Djur & natur" },
  { nr: 23, titel: "Tågperrong", ny: true,            bild: "bilder/27.jpg", storlek: "50×40", pris: 2800,  sald: false, tema: "Stad & människor" },
  { nr: 24, titel: "Nyköpingshus", ny: true,          bild: "bilder/28.jpg", storlek: "50×40", pris: 2800,  sald: false, tema: "Landskap & ljus" },
  // Nya 6/12 (farmor via sms): tre fåglar 30×30, 900 kr + 30 % = 1200 kr/st.
  { nr: 25, titel: "Blåmes", ny: true,                bild: "bilder/29.jpg", storlek: "30×30", pris: 1200,  sald: false, tema: "Djur & natur" },
  { nr: 26, titel: "Sädesärla", ny: true,             bild: "bilder/30.jpg", storlek: "30×30", pris: 1200,  sald: false, tema: "Djur & natur" },
  { nr: 27, titel: "Koltrast", ny: true,              bild: "bilder/31.jpg", storlek: "30×30", pris: 1200,  sald: false, tema: "Djur & natur" },
  // Renen: 2200 → 2800 kr. Hammarby: 1900 + 30 % = 2500 kr. Farmor skrev 40×50, men båda är liggande = 50×40.
  { nr: 28, titel: "Renen", ny: true,                 bild: "bilder/34.jpg", storlek: "50×40", pris: 2800,  sald: false, tema: "Djur & natur" },
  { nr: 29, titel: "Hammarby", ny: true,              bild: "bilder/35.jpg", storlek: "50×40", pris: 2500,  sald: false, tema: "Stad & människor" },
  // Sålda, storlek inte angiven av farmor (visas då utan mått).
  { nr: 30, titel: "Björkskog",                       bild: "bilder/32.jpg", storlek: null,    pris: null,  sald: true,  tema: "Landskap & ljus" },
  { nr: 31, titel: "Älgvandring",                     bild: "bilder/33.jpg", storlek: null,    pris: null,  sald: true,  tema: "Landskap & ljus" },
];

// Originalkort och kalender. Tryckta kort och julklappspaketet borttagna 5/12 (Andreas).
const BUTIK = [
  { typ: "kort",     titel: "Originalkort",           text: "Handmålade akvareller i kortformat, med kuvert. Varje kort är unikt – se några exempel nedan.", pris: "125 kr", bild: "bilder/kort/k03.jpg" },
  { typ: "kalender", titel: "Almanacka 2027",         text: "Väggalmanacka med mina akvareller.", pris: "250 kr", bild: "bilder/kalender.jpg" },
];

// Exempel på originalkort (farmors foton 5/12). Varje kort är unikt, så de som visas kan vara sålda.
const KORT = ["k01","k02","k03","k04","k05","k06","k07","k08","k09","k10","k11","k12"].map(k => "bilder/kort/" + k + ".jpg");

const OM_MIG = [
  "Jag heter Louice Pettersson och bor i Runtuna, 15 km från Nyköping utmed väg 223. Där har jag min Ateljé Lindhäll i en f.d. bilverkstad.",
  "Jag har alltid varit intresserad av att teckna och måla och fastnade för akvarellen efter min första akvarellkurs år 2007. När man målar akvarell får man måla på akvarellens villkor. Det gäller att ta vara på det som händer på pappret. Jag tycker om att prova olika motiv och färgskalor.",
  "Inom akvarellmåleriet är jag huvudsakligen självlärd men har gått kurser hos olika konstnärer för att utveckla mitt måleri och få inspiration.",
];

// Tillägg för ram per storlek (glas, passepartout, syrafri bakskiva + arbete). Beslutat 1/12:
// små +450, mellan +550, stora +650. Andra mått = offert (saknas i listan → "offert").
const RAM = { "30×30": 450, "30×40": 450, "40×40": 550, "40×50": 550, "50×40": 550, "50×50": 650, "50×60": 650, "50×70": 650 };

// Frakt inom Sverige. Uppskattning 1/12 (hurbra.se 15/11: 1 kg 73–105 kr) + förpackning.
// Gäller tills Louice provat en riktig försändelse.
const FRAKT = { tavla: 150, kort: 75 };

const kr = (n) => n == null ? "pris kommer" : n.toLocaleString("sv-SE") + " kr";

// Förfrågan: i skissen skickas ingenting.
function skissSkicka(e, el) {
  e.preventDefault();
  el.innerHTML = '<p class="tack"><strong>Tack!</strong><br>I skissen skickas ingenting. På den riktiga sidan kommer förfrågan till Louices mejl, och hon svarar och bestämmer betalning (Swish eller vid hämtning) och frakt.</p>';
}
