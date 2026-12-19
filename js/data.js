// ===== DATI MODIFICABILI =====
const SITE = {
  email: "acasadifranca2026@gmail.com",
  phone: "+39 339 323 7871",
  cin: "IT039014C1KJB5CJD9",
  logo: "images/logo/logo.jpg",
  heroImages: ["images/hero/hero-1.jpg", "images/hero/hero-2.jpg", "images/hero/hero-3.jpg"],
  aboutImage: "images/about/about.jpg",

  // Orario in cui la camera deve essere sgombra (valido per tutte le camere).
  // Per una camera diversa, aggiungi un campo "checkout" nella camera (vedi sotto).

  // Regole della struttura: una riga = una regola. Aggiungi, togli o riscrivi liberamente.
  rules: [
    "Ogni prenotazione deve essere per non meno di due notti.",
    "Non sono ammessi animali.",
    "Non è consentito fumare all'interno della struttura",
    "Non è consentito consumare pasti in camera.",
    "Al momento dell’arrivo degli ospiti, viene fatto il check in e deve essere saldato il costo del pernottamento, oltre alla tassa di soggiorno che corrisponde a 2€ a persona al giorno (esenti under 12 e studenti), fino ad un massimo di 5 giorni.",
    "L'orario di arrivo è previsto dalle 14 alle 20. Per gli ospiti che dovessero arrivare prima delle ore 14 è sempre possibile lasciare i bagagli presso la struttura, in luogo custodito, fino alla consegna delle camere.",
    "La partenza deve essere effettuata entro le 10:30 per consentire la preparazione della camera per i prossimi ospiti.",
    "Gli eventuali danni arrecati dagli ospiti dovranno essere comunicati tempestivamente alla struttura. Tali danni saranno posti a carico degli ospiti stessi, così come eventuali ammanchi rispetto alla dotazione fornita dalla struttura, con addebito dei relativi costi.",
    "Gli ospiti sono pregati di segnalare eventuali intolleranze o allergie alimentari alla struttura almeno con un giorno di anticipo rispetto all’arrivo.",
    "Per consentire le pulizie quotidiane sarà necessario lasciare le camere libere entro le 10. Oltre quell'orario non saranno più effettuate le pulizie."
  ]
};

// Per aggiungere una camera: aggiungi un oggetto a questo elenco (e crea la cartella foto).
// La pagina della camera (camera.html?id=...) viene creata in automatico.
const ROOMS = [
    {
    id: "blumarine",
    name: "Blumarine",
    type: "Camera matrimoniale",
    description: "Camera accogliente ed elegante. Dispone di letto matrimoniale, convertibile in letti singoli su richiesta. Bagno interno alla camera, wi-fi gratuito, aria condizionata.",
    images: ["images/rooms/blumarine/blumarine-1.jpg", "images/rooms/blumarine/blumarine-2.jpg"],
  },
  {
    id: "skyblue",
    name: "Skyblue",
    type: "Camera singola",
    description: "Comfortevole camera singola, luminosa e ideale per un soggiorno tranquillo. Wi-fi gratuito, aria condizionata, bagno privato.",
    images: ["images/rooms/skyblue/skyblue-1.jpg", "images/rooms/skyblue/skyblue-2.jpg"],
  }
];
