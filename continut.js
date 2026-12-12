/* ============================================================
   AICI EDITEZI CONȚINUTUL: clasele, orarul, soneriile și noutățile.
   Nu e nevoie să atingi restul codului.

   Reguli simple:
   - textul stă între ghilimele "..." ;
   - după fiecare element (în afară de ultimul) pui virgulă ;
   - textul scris între [paranteze drepte] apare cu fundal galben pe site,
     ca să vezi ce mai trebuie completat. Când scrii textul real, scoate parantezele.
   ============================================================ */


/* ---------- CLASELE ----------
   Dacă ai clase paralele, scrie-le cu spațiu: "V A", "V B" etc.
   La fel le folosești mai jos, la orar. */
const CLASE = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

const ZILE = ["Luni", "Marți", "Miercuri", "Joi", "Vineri"];


/* ---------- ORARUL SONERIILOR ---------- */
const SONERII = [
  ["Lecția 1", "[ora – ora]"],
  ["Lecția 2", "[ora – ora]"],
  ["Lecția 3", "[ora – ora]"],
  ["Lecția 4", "[ora – ora]"],
  ["Lecția 5", "[ora – ora]"],
  ["Lecția 6", "[ora – ora]"]
];


/* ---------- ORARUL LECȚIILOR ----------
   Pentru fiecare clasă scrii materiile zilei, în ordine: prima lecție, a doua etc.
   Un loc liber se scrie "" (două ghilimele).
   Clasa care nu apare aici (sau are listele goale) va afișa mesajul
   „Orarul va fi publicat în curând”.

   Exemplu (șterge // de la început ca să-l activezi și înlocuiește cu orarul real):

   "V": {
     "Luni":      ["Limba română", "Matematica", "Istoria", "Educația fizică", ""],
     "Marți":     ["Matematica", "Limba engleză", "Biologia", "", ""],
     "Miercuri":  [],
     "Joi":       [],
     "Vineri":    []
   },
*/
const ORAR = {

  // "V": { ... },

};


/* ---------- NOUTĂȚI ----------
   Cea mai nouă știre se pune PRIMA, sus în listă.
   categorie: scrie una dintre "Evenimente", "Anunțuri", "Concursuri"
              (sau alta, și apare automat în filtrul de pe pagina Noutăți).
   text:      paragrafele se despart cu \n\n
   imagine:   numele unei poze din același folder, ex. "foto/excursie.jpg", sau "" dacă nu ai. */
const NOUTATI = [
  {
    data: "[data]",
    categorie: "Evenimente",
    titlu: "[Titlul știrii principale]",
    text: "[Două-trei propoziții despre eveniment: ce s-a întâmplat, cine a participat.]",
    imagine: ""
  },
  {
    data: "[data]",
    categorie: "Anunțuri",
    titlu: "[Anunț pentru părinți]",
    text: "[Textul anunțului.]",
    imagine: ""
  },
  {
    data: "[data]",
    categorie: "Concursuri",
    titlu: "[Rezultate la un concurs]",
    text: "[Cine a participat și ce rezultate a obținut.]",
    imagine: ""
  },
  {
    data: "[data]",
    categorie: "Evenimente",
    titlu: "[Titlul știrii]",
    text: "[Textul știrii.]",
    imagine: ""
  }
];
