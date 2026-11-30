import type { AboutDoc } from "../types";

export const aboutFr: AboutDoc = {
  title: "À propos de Resource Base",
  intro:
    "Resource Base est un annuaire gratuit, entretenu par la communauté, qui réunit des ressources pour le développement, le design et plus encore, des entreprises avec la façon d’y postuler, et des CV.",
  sections: [
    {
      heading: "Ce que vous pouvez faire ici",
      body: [
        "Ressources : parcourez des outils, cours, documentations et références choisis à la main, par catégorie, étiquette, prix et langue.",
        "Entreprises : trouvez les adresses de candidature, les pages carrières et le LinkedIn de chaque entreprise, puis suivez vos candidatures jusqu’à l’offre avec des notes privées.",
        "CV : voyez comment d’autres personnes de votre domaine présentent leur expérience, et partagez le vôtre.",
      ],
    },
    {
      heading: "Comment ça marche",
      body: [
        "Tout le monde peut proposer une ressource ou une entreprise, ou une correction. Rien n’est publié automatiquement : chaque contribution est d’abord examinée, et les contributeurs sont crédités par leur nom d’utilisateur.",
        "Les liens sont vérifiés chaque jour ; un lien qui continue d’échouer est signalé comme cassé.",
        "Les entreprises apparaissent dans un ordre aléatoire à chaque visite. Il n’y a ni classement ni mise en avant payante.",
      ],
    },
    {
      heading: "Qui le réalise",
      body: [
        "Resource Base est réalisé par Emre Erden, développeur, comme projet indépendant. Il n’a pas de but lucratif ; les frais sont couverts par son auteur et un soutien facultatif.",
        "Le code source est public sur GitHub, où vous pouvez aussi signaler des bugs.",
      ],
    },
    {
      heading: "Contact",
      body: ["Pour une correction, un retrait ou toute autre demande, écrivez à emreerden@pm.me."],
    },
  ],
};
