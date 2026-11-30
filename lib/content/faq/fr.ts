import type { FaqDoc } from "../types";

export const faqFr: FaqDoc = {
  title: "Questions fréquentes",
  intro: "Des réponses courtes sur l’annuaire, les contributions et votre compte.",
  sections: [
    {
      id: "general",
      title: "Général",
      items: [
        {
          q: "Qu’est-ce que Resource Base ?",
          a: "Resource Base est un annuaire gratuit en trois parties : des ressources pour le développement, le design et plus encore ; des entreprises avec la façon d’y postuler ; et des CV partagés par la communauté.",
        },
        { q: "Resource Base est-il gratuit ?", a: "Oui. La navigation, la recherche et les contributions sont gratuites, et il n’existe pas d’offre payante." },
        {
          q: "Ai-je besoin d’un compte ?",
          a: "Pas pour parcourir les ressources et les entreprises. Un compte gratuit est nécessaire pour ouvrir les CV, enregistrer des favoris, suivre vos candidatures et envoyer des suggestions.",
        },
        {
          q: "Dans quelles langues le site est-il disponible ?",
          a: "L’interface est disponible en anglais, turc, allemand, français et espagnol. Les descriptions des ressources sont surtout en anglais.",
        },
        {
          q: "Qui s’occupe du site ?",
          a: "Emre Erden a créé Resource Base et examine les contributions. Le code source est public sur GitHub.",
        },
      ],
    },
    {
      id: "resources",
      title: "Ressources",
      items: [
        {
          q: "Comment les ressources sont-elles choisies ?",
          a: "Elles sont rassemblées à la main et proposées par la communauté. Chaque suggestion est examinée avant d’être publiée.",
        },
        {
          q: "Toutes les ressources sont-elles gratuites ?",
          a: "Non. Les ressources peuvent porter une indication de prix, et vous pouvez filtrer la liste pour ne voir que les gratuites.",
        },
        {
          q: "Que deviennent les liens cassés ?",
          a: "Une vérification automatique visite les liens chaque jour. Un lien n’est signalé comme cassé qu’après deux échecs consécutifs, pour qu’une courte panne ne suffise pas.",
        },
      ],
    },
    {
      id: "companies",
      title: "Entreprises et candidatures",
      items: [
        {
          q: "D’où viennent les informations sur les entreprises ?",
          a: "De sources publiques : adresses de candidature, pages carrières et LinkedIn. Une fiche ne signifie pas que l’entreprise recrute en ce moment ni qu’elle est liée à Resource Base.",
        },
        {
          q: "Une entreprise peut-elle être corrigée ou retirée ?",
          a: "Oui. Utilisez le bouton de suggestion sur la page de l’entreprise, ou écrivez à emreerden@pm.me pour une correction ou un retrait.",
        },
        {
          q: "Qui peut voir mon suivi de candidatures ?",
          a: "Vous seul. Les entreprises enregistrées, leur statut et vos notes sont privés.",
        },
      ],
    },
    {
      id: "cvs",
      title: "CV",
      items: [
        {
          q: "Qui peut ouvrir un CV partagé ?",
          a: "Seuls les utilisateurs connectés peuvent ouvrir un CV. La liste, avec le poste, le domaine et les technologies, est visible par tous.",
        },
        {
          q: "Comment partager mon CV ?",
          a: "Importez un PDF de 2 Mo maximum dans les paramètres de votre profil. Il est examiné avant d’être publié, et vous pouvez le retirer à tout moment.",
        },
      ],
    },
    {
      id: "contributing",
      title: "Contribuer",
      items: [
        {
          q: "Comment proposer une ressource ou une entreprise ?",
          a: "Connectez-vous, ouvrez le formulaire et envoyez les informations. La proposition est examinée, et vous êtes averti lorsqu’elle est approuvée ou doit être modifiée.",
        },
        {
          q: "Puis-je corriger une erreur ?",
          a: "Oui. Chaque page de ressource ou d’entreprise a un bouton de suggestion pour modifier ses informations ou signaler qu’elle n’existe plus.",
        },
        {
          q: "Mes contributions sont-elles créditées ?",
          a: "Oui. Les ressources et entreprises approuvées affichent votre nom d’utilisateur, et la page Contributions liste toutes les personnes qui ont aidé.",
        },
      ],
    },
    {
      id: "privacy",
      title: "Compte et confidentialité",
      items: [
        { q: "Comment puis-je me connecter ?", a: "Avec Google, GitHub, GitLab ou une adresse e-mail et un mot de passe." },
        {
          q: "Puis-je exporter ou supprimer mes données ?",
          a: "Oui. Dans les paramètres du profil, vous pouvez exporter vos données en JSON ou supprimer définitivement votre compte.",
        },
        {
          q: "Le site utilise-t-il des cookies ?",
          a: "Les cookies essentiels vous gardent connecté. Google Analytics n’enregistre des cookies que si vous les acceptez dans le bandeau.",
        },
      ],
    },
  ],
};
