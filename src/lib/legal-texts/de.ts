import type { Doc } from "../legal";

export const legalDe: { privacy: Doc; terms: Doc } = {
  privacy: {
    title: "Datenschutzerklärung",
    intro:
      "Indie Birthday ist ein kleines, persönliches Geburtstagsbuch. Diese Erklärung beschreibt in einfachen Worten, welche Daten die App speichert, wozu, und wie du sie löschen kannst.",
    blocks: [
      {
        h: "1. Was wir speichern",
        list: [
          "Aus deinem Google-Konto: deine E-Mail-Adresse und die grundlegenden Profildaten, die Google bei der Anmeldung sendet (Name und Foto). Wir nutzen nur die E-Mail-Adresse und die Konto-ID, damit du dich anmelden kannst.",
          "Was du über dich angibst: dein Geburtstag (für den Countdown), Name oder Spitzname und die Farbe des Kuchens.",
          "Deine Einstellungen für Sprache und Design.",
          "Die Geburtstage, die du hinzufügst: Name, Tag, Monat und, wenn du willst, Jahr, Kartenfarbe, Beziehung, Geschenkideen und WhatsApp-Nummer.",
        ],
      },
      {
        h: "2. Wozu wir sie nutzen",
        p: [
          "Nur damit die App funktioniert: deine Geburtstage anzeigen, die Tage zählen, den Kalender zum Drucken erstellen und deine Einstellungen merken. Wir nutzen deine Daten nicht für Werbung, erstellen keine Profile und verkaufen oder teilen keine Daten mit Dritten zu kommerziellen Zwecken.",
        ],
      },
      {
        h: "3. Wer deine Daten sieht",
        p: [
          "Jedes Konto sieht nur seine eigenen Geburtstage. Die Datenbank verwendet Sicherheitsregeln auf Zeilenebene (RLS), die verhindern, dass ein Konto die Daten eines anderen liest oder ändert.",
        ],
      },
      {
        h: "4. Wo die Daten gespeichert werden",
        list: ["Supabase: Datenbank und Anmeldung.", "Vercel: Hosting der Website.", "Google: Authentifizierung. Derzeit ist die Anmeldung mit Google der einzige Weg in die App."],
        p: ["Diese Dienste können Daten außerhalb deines Landes speichern, gemäß ihren eigenen Sicherheits- und Datenschutzrichtlinien."],
      },
      {
        h: "5. Cookies und Speicher im Browser",
        p: [
          "Die App verwendet keine Werbe-Cookies und keine Analysewerkzeuge. Sie speichert in deinem Browser nur das Nötige: deine Sitzung, die gewählte Sprache (das Cookie „lang“) und das Design (lokaler Speicher).",
        ],
      },
      {
        h: "6. Daten anderer Personen",
        p: [
          "Wenn du Geburtstage hinzufügst, speicherst du Informationen über andere Personen, etwa Name, Datum und WhatsApp-Nummer. Nutze die App für private Zwecke und trage nur ein, womit diese Personen einverstanden wären. Der WhatsApp-Button öffnet nur dann einen Chat in WhatsApp, wenn du ihn antippst.",
        ],
      },
      {
        h: "7. Wie lange",
        p: ["Solange dein Konto besteht. Ein gelöschter Geburtstag wird sofort aus der Datenbank entfernt. Wenn du dein Konto löschst, wird alles gelöscht."],
      },
      {
        h: "8. Deine Rechte",
        p: [
          "Du kannst deine Daten jederzeit in der App ansehen, korrigieren und löschen. Unter Einstellungen löscht „Mein Konto löschen“ dein Konto und alle deine Geburtstage endgültig.",
        ],
      },
      { h: "9. Änderungen", p: ["Wenn sich diese Erklärung ändert, wird das Datum oben auf der Seite aktualisiert."] },
    ],
  },
  terms: {
    title: "Nutzungsbedingungen",
    intro: "Mit der Nutzung von Indie Birthday stimmst du diesen Bedingungen zu. Sie sind absichtlich kurz.",
    blocks: [
      {
        h: "1. Der Dienst",
        p: [
          "Indie Birthday ist eine kostenlose App, um Geburtstage zu notieren, zu sehen, wie lange es bis zu jedem noch dauert, und einen Kalender zu drucken. Sie wird von einem unabhängigen Projekt so bereitgestellt, wie sie ist, und kann sich ändern, ausfallen oder eingestellt werden.",
        ],
      },
      {
        h: "2. Dein Konto",
        p: ["Derzeit kann man sich nur mit einem Google-Konto bei der App anmelden. Du bist für alles verantwortlich, was in deinem Konto passiert. Schütze den Zugang zu deinem Google-Konto."],
      },
      {
        h: "3. Angemessene Nutzung",
        list: [
          "Nutze die App für private Zwecke.",
          "Trage Daten anderer Personen mit Bedacht und unter Achtung ihrer Privatsphäre ein.",
          "Versuche nicht, auf Daten anderer Konten zuzugreifen, den Dienst zu überlasten oder ihn für Illegales zu nutzen.",
        ],
      },
      {
        h: "4. Deine Daten",
        p: ["Was du einträgst, gehört weiter dir. Du kannst Geburtstage oder dein Konto jederzeit löschen. Details findest du in der Datenschutzerklärung."],
      },
      {
        h: "5. Keine Gewährleistung",
        p: [
          "Wir geben uns Mühe, dass die App gut funktioniert, garantieren aber nicht, dass sie immer verfügbar oder fehlerfrei ist. Wir haften nicht für vergessene Geburtstage, ausbleibende Erinnerungen oder Datenverlust. Für wichtige Termine lohnt sich ein gedruckter Kalender als Reserve.",
        ],
      },
      { h: "6. Kündigung", p: ["Konten, die missbräuchlich oder entgegen diesen Bedingungen genutzt werden, können gesperrt oder gelöscht werden."] },
      {
        h: "7. Änderungen",
        p: ["Diese Bedingungen können aktualisiert werden. Das Datum oben zeigt die gültige Fassung, und wer die App weiter nutzt, akzeptiert sie."],
      },
    ],
  },
};
