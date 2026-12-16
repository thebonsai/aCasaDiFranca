// ===== DATI MODIFICABILI =====
const SITE = {
  email: "acasadifranca2026@gmail.com",
  phone: "inserire numero",
  cin: "IT039014C1KJB5CJD9",
  logo: "images/logo/logo.jpeg",
  heroImages: ["images/hero/hero-1.jpg", "images/hero/hero-2.jpg", "images/hero/hero-3.jpg"],
  aboutImage: "images/about/about.jpg",

  // Orario in cui la camera deve essere sgombra (valido per tutte le camere).
  // Per una camera diversa, aggiungi un campo "checkout" nella camera (vedi sotto).
  checkout: {
    label: "La camera deve essere libera entro le",
    time: "10:30",
    note: "Ti chiediamo di lasciare la camera sgombra entro questo orario, così da prepararla per i prossimi ospiti."
  },

  // Regole della struttura: una riga = una regola. Aggiungi, togli o riscrivi liberamente.
  rules: [
    "Ogni prenotazione dev'essere di non meno di due notti.",
    "Non sono ammessi animali.",
    "Al momento dell’arrivo degli ospiti, viene fatto il check in e deve essere saldato il costo pernottamento, oltre alla tassa di soggiorno.",
    "La camere sono messe a disposizione degli ospiti a partire dalle ore 14 e fino alle ore 20. Gli ospiti sono tenuti a comunicare l’orario di arrivo, almeno con un giorno di anticipo. Per gli ospiti che dovessero arrivare prima delle ore 14 è sempre possibile lasciare i bagagli presso la struttura, in luogo custodito, fino alla consegna delle camere.",
    "Gli ospiti sono pregati di non spostare i mobili all’interno delle camere e nelle aree comuni, e di non aprire locali o armadi che fossero chiusi a chiave in quanto destinati a scopi privati. Gli eventuali danni arrecati dagli ospiti dovranno essere comunicati tempestivamente alla struttura. Tali danni saranno posti a carico degli ospiti stessi, così come eventuali ammanchi rispetto alla dotazione fornita dalla struttura, con addebito dei relativi costi.",
    "Gli ospiti sono pregati di segnalare eventuali intolleranze o allergie alimentari alla struttura almeno con un giorno di anticipo rispetto all’arrivo.",
    "Per garantire a tutti gli ospiti un piacevole e rilassante soggiorno presso la struttura, si prega di rispettare le ore del silenzio e del riposo dalle ore 14 alle ore 16 e dopo le ore 22.",
    "Non è consentito far entrare parenti e/o amici che non siano alloggiati presso la struttura.",
    "Le camere devono essere lasciate libere dalle ore 10 alle ore 14, al fine di consentire le pulizie quotidiane."
  ]
};

// Per aggiungere una camera: aggiungi un oggetto a questo elenco (e crea la cartella foto).
// La pagina della camera (camera.html?id=...) viene creata in automatico.
const ROOMS = [
    {
    id: "blumarine",
    name: "Blumarine",
    type: "Camera matrimoniale",
    description: "Camera accogliente ed elegante. Dispone di letto matrimoniale, convertibile in letti singoli su richiesta. Bagno privato interno alla camera.",
    images: ["images/rooms/blumarine/blumarine-1.jpg", "images/rooms/blumarine/blumarine-2.jpg"],
    amenities: ["Aria condizionata", "Wi-Fi gratuito", "Balcone", "Letto matrimoniale"]
  },
  {
    id: "skyblue",
    name: "Skyblue",
    type: "Camera singola",
    description: "Comfortevole camera singola, luminosa e ideale per un soggiorno tranquillo.",
    images: ["images/rooms/skyblue/skyblue-1.jpg", "images/rooms/skyblue/skyblue-2.jpg"],
    amenities: ["Aria condizionata", "Wi-Fi gratuito", "Balcone", "Letto matrimoniale"]
  }
];
