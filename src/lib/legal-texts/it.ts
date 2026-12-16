import type { Doc } from "../legal";

export const legalIt: { privacy: Doc; terms: Doc } = {
  privacy: {
    title: "Informativa sulla privacy",
    intro:
      "Indie Birthday è un quadernino personale di compleanni. Questa informativa spiega, in parole semplici, quali dati conserva l’app, a cosa servono e come puoi cancellarli.",
    blocks: [
      {
        h: "1. Cosa conserviamo",
        list: [
          "Dal tuo account Google: la tua e-mail e i dati di profilo di base che Google invia all’accesso (nome e foto). Usiamo solo l’e-mail e l’identificativo dell’account, per farti entrare.",
          "Quello che ci dici di te: la data del tuo compleanno (per il conto alla rovescia), il nome o soprannome e il colore della torta.",
          "Le tue preferenze di lingua e tema.",
          "I compleanni che aggiungi: nome, giorno, mese e, se vuoi, anno, colore della scheda, relazione, idee regalo e numero WhatsApp.",
        ],
      },
      {
        h: "2. A cosa servono",
        p: [
          "Solo a far funzionare l’app: mostrare i tuoi compleanni, contare i giorni, preparare il calendario da stampare e ricordare le tue preferenze. Non usiamo i tuoi dati per pubblicità, non creiamo profili e non vendiamo né condividiamo dati con terzi a fini commerciali.",
        ],
      },
      {
        h: "3. Chi vede i tuoi dati",
        p: [
          "Ogni account vede solo i propri compleanni. Il database usa regole di sicurezza per riga (RLS) che impediscono a un account di leggere o modificare i dati di un altro.",
        ],
      },
      {
        h: "4. Dove sono conservati i dati",
        list: ["Supabase: database e accesso.", "Vercel: hosting del sito.", "Google: autenticazione. Al momento, l’accesso con Google è l’unico modo per usare l’app."],
        p: ["Questi servizi possono conservare dati fuori dal tuo paese, secondo le proprie politiche di sicurezza e privacy."],
      },
      {
        h: "5. Cookie e memoria del browser",
        p: [
          "L’app non usa cookie pubblicitari né strumenti di analisi. Conserva nel browser solo il necessario: la sessione, la lingua scelta (il cookie \"lang\") e il tema (memoria locale).",
        ],
      },
      {
        h: "6. Dati di altre persone",
        p: [
          "Quando aggiungi compleanni, salvi informazioni su altre persone, come nome, data e numero WhatsApp. Usa l’app per scopi personali e aggiungi solo ciò che quelle persone sarebbero contente di vedere annotato. Il pulsante WhatsApp apre una chat su WhatsApp solo quando lo tocchi.",
        ],
      },
      {
        h: "7. Per quanto tempo",
        p: ["Finché il tuo account esiste. Un compleanno eliminato esce subito dal database. Eliminando l’account si cancella tutto."],
      },
      {
        h: "8. I tuoi diritti",
        p: [
          "Puoi vedere, correggere e cancellare i tuoi dati in qualsiasi momento dall’app. In Impostazioni, \"Elimina il mio account\" cancella definitivamente il tuo account e tutti i tuoi compleanni.",
        ],
      },
      { h: "9. Modifiche", p: ["Se questa informativa cambia, la data in cima alla pagina verrà aggiornata."] },
    ],
  },
  terms: {
    title: "Termini d’uso",
    intro: "Usando Indie Birthday accetti questi termini. Sono brevi apposta.",
    blocks: [
      {
        h: "1. Il servizio",
        p: [
          "Indie Birthday è un’app gratuita per annotare compleanni, vedere quanto manca a ciascuno e stampare un calendario. È offerta così com’è da un progetto indipendente e può cambiare, non essere disponibile o chiudere.",
        ],
      },
      {
        h: "2. Il tuo account",
        p: ["Al momento, l’unico modo per accedere all’app è un account Google. Sei responsabile di ciò che accade nel tuo account. Tieni al sicuro l’accesso al tuo account Google."],
      },
      {
        h: "3. Uso corretto",
        list: [
          "Usa l’app per scopi personali.",
          "Aggiungi dati di altre persone con buon senso e nel rispetto della loro privacy.",
          "Non cercare di accedere ai dati di altri account, di sovraccaricare il servizio o di usarlo per qualcosa di illegale.",
        ],
      },
      {
        h: "4. I tuoi dati",
        p: ["Ciò che aggiungi resta tuo. Puoi eliminare compleanni o l’account quando vuoi. Vedi l’Informativa sulla privacy per i dettagli."],
      },
      {
        h: "5. Nessuna garanzia",
        p: [
          "Facciamo il possibile perché l’app funzioni bene, ma non garantiamo che sia sempre disponibile o priva di errori. Non siamo responsabili di compleanni dimenticati, promemoria mancati o perdita di dati. Per le date importanti, conviene avere anche un calendario stampato.",
        ],
      },
      { h: "6. Chiusura degli account", p: ["Gli account usati per abusi o in violazione di questi termini possono essere sospesi o eliminati."] },
      {
        h: "7. Modifiche",
        p: ["Questi termini possono essere aggiornati. La data in cima indica la versione in vigore, e continuare a usare l’app significa accettarla."],
      },
    ],
  },
};
