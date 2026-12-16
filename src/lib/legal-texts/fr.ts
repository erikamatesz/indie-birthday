import type { Doc } from "../legal";

export const legalFr: { privacy: Doc; terms: Doc } = {
  privacy: {
    title: "Politique de confidentialité",
    intro:
      "Indie Birthday est un petit carnet d’anniversaires personnel. Cette politique explique, en termes simples, quelles données l’app conserve, pourquoi, et comment tu peux les effacer.",
    blocks: [
      {
        h: "1. Ce que nous conservons",
        list: [
          "De ton compte Google : ton e-mail et les données de profil de base que Google envoie à la connexion (nom et photo). Nous n’utilisons que l’e-mail et l’identifiant du compte, pour te connecter.",
          "Ce que tu indiques sur toi : ta date d’anniversaire (pour le compte à rebours), ton prénom ou surnom et la couleur du gâteau.",
          "Tes préférences de langue et de thème.",
          "Les anniversaires que tu ajoutes : nom, jour, mois et, si tu veux, année, couleur de la carte, relation, idées de cadeaux et numéro WhatsApp.",
        ],
      },
      {
        h: "2. À quoi ça sert",
        p: [
          "Uniquement au fonctionnement de l’app : afficher tes anniversaires, compter les jours, préparer le calendrier à imprimer et retenir tes préférences. Nous n’utilisons pas tes données pour la publicité, nous ne créons pas de profils et nous ne vendons ni ne partageons de données avec des tiers à des fins commerciales.",
        ],
      },
      {
        h: "3. Qui voit tes données",
        p: [
          "Chaque compte ne voit que ses propres anniversaires. La base de données applique des règles de sécurité par ligne (RLS) qui empêchent un compte de lire ou de modifier les données d’un autre.",
        ],
      },
      {
        h: "4. Où sont stockées les données",
        list: ["Supabase : base de données et connexion.", "Vercel : hébergement du site.", "Google : authentification. Pour l’instant, la connexion avec Google est le seul moyen d’accéder à l’app."],
        p: ["Ces services peuvent stocker des données hors de ton pays, selon leurs propres politiques de sécurité et de confidentialité."],
      },
      {
        h: "5. Cookies et stockage dans le navigateur",
        p: [
          "L’app n’utilise ni cookies publicitaires ni outils d’analyse. Elle ne garde dans ton navigateur que le nécessaire : ta session, la langue choisie (le cookie « lang ») et le thème (stockage local).",
        ],
      },
      {
        h: "6. Les données des autres",
        p: [
          "En ajoutant des anniversaires, tu enregistres des informations sur d’autres personnes, comme le nom, la date et le numéro WhatsApp. Utilise l’app à des fins personnelles et n’ajoute que ce que ces personnes accepteraient de voir noté. Le bouton WhatsApp ouvre seulement une conversation dans WhatsApp quand tu le touches.",
        ],
      },
      {
        h: "7. Durée de conservation",
        p: ["Tant que ton compte existe. Un anniversaire supprimé disparaît aussitôt de la base de données. Supprimer ton compte efface tout."],
      },
      {
        h: "8. Tes droits",
        p: [
          "Tu peux consulter, corriger et effacer tes données à tout moment dans l’app. Dans Réglages, « Supprimer mon compte » efface définitivement ton compte et tous tes anniversaires.",
        ],
      },
      { h: "9. Modifications", p: ["Si cette politique change, la date en haut de cette page sera mise à jour."] },
    ],
  },
  terms: {
    title: "Conditions d’utilisation",
    intro: "En utilisant Indie Birthday, tu acceptes ces conditions. Elles sont courtes exprès.",
    blocks: [
      {
        h: "1. Le service",
        p: [
          "Indie Birthday est une app gratuite pour noter des anniversaires, voir le temps qu’il reste avant chacun et imprimer un calendrier. Elle est fournie telle quelle par un projet indépendant et peut changer, être indisponible ou fermer.",
        ],
      },
      {
        h: "2. Ton compte",
        p: ["Pour l’instant, un compte Google est le seul moyen de se connecter à l’app. Tu es responsable de ce qui se passe dans ton compte. Garde l’accès à ton compte Google en sécurité."],
      },
      {
        h: "3. Bon usage",
        list: [
          "Utilise l’app à des fins personnelles.",
          "Ajoute les données des autres avec bon sens et dans le respect de leur vie privée.",
          "N’essaie pas d’accéder aux données d’autres comptes, de surcharger le service ou de l’utiliser pour quelque chose d’illégal.",
        ],
      },
      {
        h: "4. Tes données",
        p: ["Ce que tu ajoutes reste à toi. Tu peux supprimer des anniversaires ou ton compte à tout moment. Voir la Politique de confidentialité pour les détails."],
      },
      {
        h: "5. Aucune garantie",
        p: [
          "Nous faisons de notre mieux pour que l’app fonctionne bien, mais nous ne garantissons pas qu’elle sera toujours disponible ou sans erreur. Nous ne sommes pas responsables des anniversaires oubliés, des rappels manquants ni des pertes de données. Pour les dates importantes, un calendrier imprimé de secours est une bonne idée.",
        ],
      },
      { h: "6. Fermeture de compte", p: ["Les comptes utilisés de manière abusive ou en violation de ces conditions peuvent être suspendus ou supprimés."] },
      {
        h: "7. Modifications",
        p: ["Ces conditions peuvent être mises à jour. La date en haut indique la version en vigueur, et continuer à utiliser l’app signifie l’accepter."],
      },
    ],
  },
};
