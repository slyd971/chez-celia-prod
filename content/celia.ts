// Tout le contenu du presskit est centralisé ici : textes, chiffres, chemins
// des photos / vidéos, liens et contact. Modifiez ce fichier pour mettre à
// jour le site sans toucher aux composants React (dossier components/).
//
// ⚠️ Les valeurs manquantes sont laissées vides (ou null) et signalées par un
// commentaire « À COMPLÉTER » : l'élément correspondant est alors masqué.
// Elles sont listées dans A_COMPLETER.md à la racine du projet.

export const brand = {
  name: "Chez Célia Prod",
  handle: "@celia.sans.filtre",
  tagline: "Créatrice UGC · Créatrice d'événements · Stratégie digitale",
  // Signature affichée dans le bloc contact
  signature: [
    "Consultante en stratégie digitale",
    "Créatrice d'expériences",
    "chezceliaprod",
  ],
};

export const seo = {
  // Portrait (JPEG) utilisé dans l'image de partage générée (app/og-image.jpg)
  shareImagePhoto: "/images/celia-og.jpg",
  // ≤ 60 caractères (affiché en entier dans Google)
  title: "Chez Célia Prod · UGC, événements & stratégie digitale",
  // ≤ 160 caractères (au-delà, Google tronque)
  description:
    "Presskit de Célia, créatrice UGC et d'événements, consultante en stratégie digitale : vidéos, soirées, chiffres clés et contact pour vos collaborations.",
  // Texte plus long pour les aperçus de partage (Open Graph / réseaux)
  shareDescription:
    "Célia (@celia.sans.filtre) crée des contenus UGC authentiques et des soirées qui ont une identité (Afrogroovers, African Fashion Mob, L'Appart). Presskit, vidéos, événements et contact.",
  keywords: [
    "Chez Célia Prod",
    "chezceliaprod",
    "Célia",
    "celia.sans.filtre",
    "créatrice UGC",
    "UGC",
    "contenu UGC",
    "vidéo UGC",
    "créatrice de contenu",
    "stratégie digitale",
    "consultante stratégie digitale",
    "création d'expériences",
    "créatrice d'événements",
    "conceptrice d'événements",
    "direction artistique événementielle",
    "organisation de soirées Paris",
    "Afrogroovers",
    "African Fashion Mob",
    "presskit",
    "collaboration de marque",
  ],
  // Personne réelle derrière la marque (données structurées schema.org)
  person: {
    givenName: "Célia",
    name: "Célia",
    jobTitle: "Créatrice UGC, créatrice d'événements & consultante en stratégie digitale",
  },
};

export const contactInfo = {
  email: "contact@chezceliaprod.fr",
  phoneDisplay: "+33 6 52 91 04 27",
  phoneHref: "tel:+33652910427",
  // Lien WhatsApp (numéro au format international, sans + ni espaces).
  // `message` pré-remplit la conversation ; le texte est encodé automatiquement.
  whatsapp: {
    number: "33652910427",
    message: "Bonjour Célia, je vous contacte depuis votre presskit Chez Célia Prod au sujet d'une collaboration.",
    label: "WhatsApp",
    get url() {
      // encodeURIComponent ne code pas l'apostrophe : on la code aussi (%27)
      return `https://wa.me/${this.number}?text=${encodeURIComponent(this.message).replace(/'/g, "%27")}`;
    },
  },
  instagram: {
    url: "https://www.instagram.com/celia.sans.filtre/",
    label: "@celia.sans.filtre",
  },
  tiktok: {
    url: "https://www.tiktok.com/@celia.sans.filtre",
    label: "@celia.sans.filtre",
  },
};

export const hero = {
  video: "/videos/celia-hero.mp4",
  poster: "/images/hero-poster.webp",
  eyebrow: "Créatrice UGC · Créatrice d'événements · Stratégie digitale",
  punchline: "Des contenus authentiques pour capter l'attention et marquer les esprits.",
  ctas: [
    { label: "Me contacter", href: "#contact", variant: "primary" },
    { label: "Voir mes vidéos", href: "#videos", variant: "ghost" },
  ],
};

// Compteurs animés. `value` est le nombre animé, `decimals` le nombre de
// décimales affichées, `suffix` le texte collé après le nombre.
// Pour un chiffre inconnu, utilisez `display` (texte affiché tel quel).
export type Stat =
  | { value: number; decimals?: number; prefix?: string; suffix?: string; label: string }
  | { display: string; label: string };

export const stats: Stat[] = [
  // Source : captures « Quelques résultats » de chezceliaprod.fr/portfolio
  // (1 150 498 + 495 665 + 105 K + 64 K vues)
  { value: 1.8, decimals: 1, suffix: " M+", label: "Vues cumulées\nsur 4 Reels" },
  { value: 1.15, decimals: 2, suffix: " M", label: "Vues sur\nun seul Reel" },
  // 18 K + 7,1 K + 3,1 K + 1,2 K
  { value: 29, suffix: " K+", label: "J'aime cumulés\nsur ces 4 Reels" },
  // Communiqué par Célia (sept. 2026)
  { value: 11.5, decimals: 1, suffix: " K", label: "Abonnés\nInstagram" },
];

export const bio = {
  eyebrow: "Qui suis-je ?",
  title: "Passionnée, engagée… et sans filtre",
  photo: {
    src: "/images/celia-bio.webp",
    alt: "Portrait de Célia, créatrice UGC — Chez Célia Prod",
    width: 720,
    height: 960,
  },
  paragraphs: [
    "Je suis Célia, consultante en stratégie digitale et créatrice UGC. Passionnée et engagée, j'accompagne les entreprises qui veulent transformer leur image et booster leur présence en ligne.",
    "Mon objectif : aider les marques à se démarquer, optimiser leur visibilité et créer une connexion authentique avec leur audience.",
    "En tant que créatrice UGC, je réalise des vidéos et des visuels authentiques qui mettent en valeur les produits et services de manière naturelle et impactante, pour capter l'attention et générer de l'engagement.",
  ],
  signature: "Célia",
};

export const universe = {
  eyebrow: "Univers",
  title: "Ma façon de travailler",
  intro:
    "L'UGC, c'est ce contenu qui semble façonné par vos clients, mais qui est en réalité conçu par une professionnelle. Un format parfait pour donner une âme authentique à votre marque et séduire votre audience.",
  pillars: [
    {
      title: "Authenticité",
      text: "Un contenu qui capture l'essence de la vie réelle et tisse une connexion naturelle avec vos clients.",
    },
    {
      title: "Engagement",
      text: "Votre audience se sent plus proche de votre marque et s'investit davantage.",
    },
    {
      title: "Crédibilité",
      text: "Un style spontané qui inspire confiance et attire toujours plus de clients.",
    },
  ],
  valuesTitle: "Mes valeurs",
  skillsTitle: "Domaines de compétences",
  skills: [
    {
      label: "Stratégie digitale",
      text: "Des stratégies sur mesure pour élever votre visibilité et optimiser votre présence en ligne.",
    },
    {
      label: "Vidéos UGC",
      text: "Des vidéos authentiques et engageantes qui mettent en valeur vos produits et services.",
    },
    {
      label: "Photos & mises en scène",
      text: "Des visuels soignés et des mises en scène de vos produits et services.",
    },
    {
      label: "Contenu optimisé réseaux",
      text: "Des formats pensés pour les réseaux sociaux, qui attirent, inspirent et convertissent.",
    },
    {
      label: "Création d'expériences",
      text: "Des concepts événementiels uniques pour capter l'attention et marquer les esprits.",
    },
    {
      label: "Image de marque",
      text: "Affiner votre identité digitale en mettant en lumière vos valeurs et votre expertise.",
    },
  ],
};

export const videos = {
  eyebrow: "Vidéos",
  title: "Exemples de contenus UGC",
  intro: "Format vertical, prêt pour les Reels. Cliquez sur une vidéo pour la lancer, le son s'active avec l'icône haut-parleur.",
  items: [
    {
      src: "/videos/celia-pour-afroboat.mp4",
      poster: "/images/poster-afroboat.webp",
      caption: "Célia pour Afroboat",
    },
    {
      src: "/videos/celia-pour-afrogroovers.mp4",
      poster: "/images/poster-afrogroovers.webp",
      caption: "Célia pour Afrogroovers",
    },
    {
      src: "/videos/celia-pour-sefia.mp4",
      poster: "/images/poster-sefia.webp",
      caption: "Célia pour Séfia",
    },
    {
      src: "/videos/celia-pour-peggy-sage.mp4",
      poster: "/images/poster-peggy-sage.webp",
      caption: "Célia pour Peggy Sage",
    },
    {
      src: "/videos/celia-pour-moneybounce.mp4",
      poster: "/images/poster-moneybounce.webp",
      caption: "Célia pour Moneybounce",
    },
    {
      src: "/videos/celia-resto-afro-vegan.mp4",
      poster: "/images/poster-resto-afro-vegan.webp",
      caption: "Bon plan resto afro-vegan",
    },
    {
      src: "/videos/celia-appli-rencontre.mp4",
      poster: "/images/poster-appli-rencontre.webp",
      caption: "Célia pour une appli de rencontre",
    },
    {
      src: "/videos/celia-lifestyle-running.mp4",
      poster: "/images/poster-lifestyle-running.webp",
      caption: "Lifestyle & running",
    },
  ],
  cta: {
    label: "Voir plus de vidéos sur Instagram",
    href: "https://www.instagram.com/celia.sans.filtre/",
  },
};

// Section « Événementiel ». Les 3 événements phares ont un visuel au format
// 4:5 (`video` facultatif : lue en boucle, sans son, quand elle est à l'écran ;
// `poster` sert d'image fixe). Les autres événements sont listés en texte.
export const events = {
  eyebrow: "Événementiel",
  title: "Conceptrice d'événements & direction artistique",
  intro:
    "Je crée des soirées qui ont une identité : un nom, une ambiance, un public. Des concepts pensés pour remplir une salle et faire revenir les gens.",
  featuredTitle: "Mes événements",
  featured: [
    {
      name: "Afrogroovers",
      facts: ["8 éditions", "De 200 à 1 000 personnes", "Sold out"],
      note: "",
      video: "/videos/evenement-afrogroovers.mp4",
      poster: "/images/evenements/afrogroovers.webp",
      alt: "Vidéo promotionnelle de la soirée Afrogroovers",
      sound: true,
    },
    {
      name: "AFMOD – African Fashion Mob",
      facts: ["2 éditions", "De 600 à 1 000 personnes"],
      note: "J'ai participé à la création des idées.",
      video: "",
      poster: "/images/evenements/afmod.webp",
      alt: "Affiche African Fashion Mob, The Lounge Edition, avec Célia en couverture",
      sound: false,
    },
    {
      name: "L'Appart",
      facts: ["RnB, hip-hop & rap", "Paris", "200 personnes"],
      note: "",
      video: "/videos/evenement-lappart.mp4",
      poster: "/images/evenements/lappart.webp",
      alt: "Flyer animé de la soirée L'Appart, édition 01",
      sound: false,
    },
  ],
  others: [
    {
      name: "Love Mystery chez Mama Kossa",
      text: "Un speed dating où chacun doit découvrir le secret de l'autre.",
      facts: ["40 personnes", "Sold out"],
    },
    {
      name: "Comedy Club chez Mama Kossa",
      text: "",
      facts: [] as string[],
    },
  ],
  offerTitle: "Ce que je propose",
  offer: [
    { label: "Concept", text: "Le nom, le thème, le public visé et le déroulé de la soirée." },
    { label: "Direction artistique", text: "L'ambiance, les couleurs, la musique, la déco et le dress code." },
    { label: "Brief graphiste & plan de com'", text: "Les affiches, puis les posts, stories et reels de J-15 au lendemain." },
    { label: "Programmation", text: "Je trouve les DJ, artistes et humoristes, je négocie leur cachet et j'écris la feuille de route." },
    { label: "Formats récurrents", text: "Un rendez-vous qui revient, sur plusieurs dates." },
    { label: "Accompagnement réseaux", text: "Une ligne éditoriale et un planning d'un mois pour votre Instagram." },
  ],
  audienceTitle: "Pour qui",
  audience: ["Restaurants", "Bars", "Rooftops", "Clubs", "Marques", "Festivals"],
  pricing: "Tarifs sur demande, avec une offre spéciale pour la première soirée.",
  cta: { label: "Parlons de votre soirée", href: "#contact" },
};

// Section « Elles m'ont fait confiance ». Si `items` est vide, la section est
// masquée. Exemple d'item :
//   { name: "Mixa", logo: "/images/marques/mixa.webp", width: 445, height: 200 }
export const brands = {
  eyebrow: "Références",
  title: "Elles m'ont fait confiance",
  // Logos : WebP transparent dans public/images/marques/ (affichés en blanc
  // monochrome sur la section sombre). width / height = dimensions du fichier.
  items: [
    { name: "Byoma", logo: "/images/marques/byoma.webp", width: 549, height: 112 },
    { name: "L'Oréal Paris", logo: "/images/marques/loreal-paris.webp", width: 560, height: 150 },
    { name: "Maybelline New York", logo: "/images/marques/maybelline-new-york.webp", width: 560, height: 87 },
    { name: "Mixa", logo: "/images/marques/mixa.webp", width: 445, height: 200 },
    { name: "My Lubie", logo: "/images/marques/my-lubie.webp", width: 560, height: 121 },
    { name: "NYX Professional Makeup", logo: "/images/marques/nyx.webp", width: 560, height: 154 },
  ] as { name: string; logo: string; width: number; height: number }[],
};

// La vidéo est en paysage (16:9) : elle est affichée dans son ratio d'origine,
// sans recadrage.
export const youtube = {
  // false = bloc « Projet YouTube » masqué (section + lien du menu).
  // Le lien vers la chaîne reste dans le bandeau réseaux sociaux.
  visible: false,
  eyebrow: "Projet YouTube",
  // Texte fourni par Célia (25/09/2026), sans mention de l'âge
  title: "Beauty Maxing",
  description:
    "Beauty Maxing est une série digitale dans laquelle Célia documente pendant six mois sa transformation. Bien au-delà d'un simple glow up, elle part à la découverte de ce qui lui correspond réellement : beauté, style, coiffure, sport, bien-être, confiance en soi et nouvelles expériences. Accompagnée de professionnels, d'experts et de marques, elle teste, apprend et partage son évolution sans filtre sur YouTube, TikTok et Instagram, jusqu'à son bilan final en mars 2027.",
  video: "/videos/video-projet-youtube.mp4",
  poster: "/images/poster-projet-youtube.webp",
  width: 848,
  height: 480,
  cta: {
    label: "Voir sur YouTube",
    // Chaîne YouTube de Célia (si vide, le bouton est masqué)
    href: "https://www.youtube.com/@celia.sans.filtre",
  },
};

// Bandeau des réseaux sociaux, sous le hero
export const socials = {
  label: "Retrouvez-moi sur",
  items: [
    { network: "instagram", name: "Instagram", url: contactInfo.instagram.url },
    { network: "tiktok", name: "TikTok", url: contactInfo.tiktok.url },
    { network: "youtube", name: "YouTube", url: youtube.cta.href },
  ] as const,
};

export const contact = {
  eyebrow: "Collaborations & contact",
  title: "Travaillons ensemble !",
  description:
    "Je crée des stratégies et des concepts uniques pour donner à votre marque une présence impactante. J'ai hâte de discuter avec vous !",
  photo: {
    src: "/images/celia-contact.webp",
    alt: "Célia, souriante, prête pour votre prochaine collaboration",
    width: 720,
    height: 960,
  },
  cta: "M'écrire",
};

// Utilisé par le header (desktop + mobile) et le footer.
export const navLinks = [
  { label: "Bio", href: "#bio" },
  { label: "Univers", href: "#univers" },
  { label: "Vidéos", href: "#videos" },
  { label: "Événements", href: "#evenements" },
  ...(youtube.visible ? [{ label: "YouTube", href: "#youtube" }] : []),
  { label: "Contact", href: "#contact" },
];

export const footer = {
  credit: { label: "Presskit réalisé par presskit.fr", href: "https://presskit.fr" },
};
