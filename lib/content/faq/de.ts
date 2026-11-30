import type { FaqDoc } from "../types";

export const faqDe: FaqDoc = {
  title: "Häufig gestellte Fragen",
  intro: "Kurze Antworten zum Verzeichnis, zum Mitwirken und zu deinem Konto.",
  sections: [
    {
      id: "general",
      title: "Allgemein",
      items: [
        {
          q: "Was ist Resource Base?",
          a: "Resource Base ist ein kostenloses Verzeichnis mit drei Teilen: Ressourcen für Entwicklung, Design und mehr; Unternehmen mit Infos zur Bewerbung; und Lebensläufe, die von der Community geteilt werden.",
        },
        { q: "Ist Resource Base kostenlos?", a: "Ja. Stöbern, Suchen und Mitwirken sind kostenlos, und es gibt keinen kostenpflichtigen Tarif." },
        {
          q: "Brauche ich ein Konto?",
          a: "Nicht zum Stöbern in Ressourcen und Unternehmen. Ein kostenloses Konto brauchst du, um Lebensläufe zu öffnen, Favoriten zu speichern, Bewerbungen zu verfolgen und Vorschläge zu senden.",
        },
        {
          q: "In welchen Sprachen gibt es die Seite?",
          a: "Die Oberfläche gibt es auf Englisch, Türkisch, Deutsch, Französisch und Spanisch. Die Beschreibungen der Ressourcen sind überwiegend auf Englisch.",
        },
        {
          q: "Wer betreibt die Seite?",
          a: "Emre Erden hat Resource Base entwickelt und prüft die Beiträge. Der Quellcode ist öffentlich auf GitHub.",
        },
      ],
    },
    {
      id: "resources",
      title: "Ressourcen",
      items: [
        {
          q: "Wie werden Ressourcen ausgewählt?",
          a: "Sie werden von Hand gesammelt und von der Community vorgeschlagen. Jeder Vorschlag wird vor der Veröffentlichung geprüft.",
        },
        {
          q: "Sind alle Ressourcen kostenlos?",
          a: "Nein. Ressourcen können nach Preis gekennzeichnet sein, und du kannst die Liste auf kostenlose filtern.",
        },
        {
          q: "Was passiert mit defekten Links?",
          a: "Eine automatische Prüfung besucht die Links täglich. Ein Link gilt erst nach zwei fehlgeschlagenen Prüfungen in Folge als defekt, sodass ein kurzer Ausfall ihn nicht markiert.",
        },
      ],
    },
    {
      id: "companies",
      title: "Unternehmen und Bewerbungen",
      items: [
        {
          q: "Woher stammen die Unternehmensdaten?",
          a: "Aus öffentlichen Quellen: Bewerbungsadressen, Karriereseiten und LinkedIn. Ein Eintrag bedeutet nicht, dass das Unternehmen gerade einstellt oder mit Resource Base verbunden ist.",
        },
        {
          q: "Kann ein Unternehmen korrigiert oder entfernt werden?",
          a: "Ja. Nutze die Vorschlagsfunktion auf der Unternehmensseite oder schreibe für eine Korrektur oder Entfernung an emreerden@pm.me.",
        },
        {
          q: "Wer kann meine Bewerbungsübersicht sehen?",
          a: "Nur du. Gespeicherte Unternehmen, ihr Status und deine Notizen sind privat.",
        },
      ],
    },
    {
      id: "cvs",
      title: "Lebensläufe",
      items: [
        {
          q: "Wer kann einen geteilten Lebenslauf öffnen?",
          a: "Nur angemeldete Nutzer können einen Lebenslauf öffnen. Die Liste mit Rolle, Bereich und Technologien ist für alle sichtbar.",
        },
        {
          q: "Wie teile ich meinen Lebenslauf?",
          a: "Lade in deinen Profileinstellungen eine PDF-Datei mit höchstens 2 MB hoch. Sie wird vor der Veröffentlichung geprüft, und du kannst sie jederzeit entfernen.",
        },
      ],
    },
    {
      id: "contributing",
      title: "Mitwirken",
      items: [
        {
          q: "Wie schlage ich eine Ressource oder ein Unternehmen vor?",
          a: "Melde dich an, öffne das Formular und sende die Angaben. Sie werden geprüft, und du wirst benachrichtigt, wenn sie angenommen sind oder Änderungen brauchen.",
        },
        {
          q: "Kann ich Fehler korrigieren?",
          a: "Ja. Jede Ressourcen- und Unternehmensseite hat eine Vorschlagsfunktion, um Angaben zu ändern oder zu melden, dass es den Eintrag nicht mehr gibt.",
        },
        {
          q: "Werde ich für meine Beiträge genannt?",
          a: "Ja. Angenommene Ressourcen und Unternehmen zeigen deinen Benutzernamen, und die Seite „Beiträge“ listet alle auf, die geholfen haben.",
        },
      ],
    },
    {
      id: "privacy",
      title: "Konto und Datenschutz",
      items: [
        { q: "Wie kann ich mich anmelden?", a: "Mit Google, GitHub, GitLab oder mit E-Mail-Adresse und Passwort." },
        {
          q: "Kann ich meine Daten exportieren oder löschen?",
          a: "Ja. In den Profileinstellungen kannst du deine Daten als JSON exportieren oder dein Konto endgültig löschen.",
        },
        {
          q: "Verwendet die Seite Cookies?",
          a: "Notwendige Cookies halten dich angemeldet. Google Analytics speichert Cookies nur, wenn du sie im Cookie-Hinweis akzeptierst.",
        },
      ],
    },
  ],
};
