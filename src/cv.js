// Tout le texte du CV. Le PDF est tiré de la page : modifier ici, puis régénérer le PDF.
export const identite = {
  marque: 'Diouf Builds',
  nom: 'Mouhamadou Diouf',
  titre: 'Développeur web et IA',
  accroche: 'Vous avez un besoin. J’en fais une application.',
  pile: 'Next.js · React · TypeScript · Supabase · PostgreSQL',
  lieu: 'Dakar, Sénégal · Sur place ou à distance',
};

export const contacts = [
  ['E-mail', 'Mouhamadoud_Diouf@proton.me', 'mailto:Mouhamadoud_Diouf@proton.me'],
  ['WhatsApp', '+221 78 301 99 83', 'https://wa.me/221783019983'],
  ['Portfolio', 'mouhamadou-portfolio.vercel.app', 'https://mouhamadou-portfolio.vercel.app/'],
  ['GitHub', 'github.com/LeM2003', 'https://github.com/LeM2003'],
  ['LinkedIn', 'linkedin.com/in/mouhamadoudiouf', 'https://www.linkedin.com/in/mouhamadoudiouf/'],
];

export const profil =
  'Je pars d’un besoin réel et j’en fais une application : des formateurs qui veulent être payés par Wave ou Orange Money, des vendeurs sans stock, des commerçants qui importent. Je prépare en parallèle un master en Data Science et IA.';

export const projets = [
  {
    nom: 'Liggeyo Campus',
    role: 'Mon produit. Créateur, depuis 2025.',
    lien: ['liggeyo.com', 'https://liggeyo.com'],
    points: [
      'Chaque formateur a sa propre école en ligne : vidéos, quiz, certificats, suivi des élèves.',
      'L’élève paie par Wave ou Orange Money et envoie sa référence ; le formateur vérifie, puis ouvre le cours.',
      'Les données de chaque école restent séparées dans la base (PostgreSQL, règles d’accès par ligne).',
    ],
    pile: 'Next.js, React, TypeScript, Supabase, Sentry, Vercel',
  },
  {
    nom: 'NDIMBEUL',
    role: 'En équipe. Développeur, 2026.',
    lien: ['ndimbeul.app', 'https://ndimbeul.app'],
    texte: 'Vendre sans stock au Sénégal : le vendeur choisit dans un catalogue prêt, à Dakar le client paie à la livraison, le vendeur garde sa marge.',
  },
  {
    nom: 'ImportManager SN',
    lien: ['lem2003.github.io/importmanager-sn', 'https://lem2003.github.io/importmanager-sn/'],
    texte: 'Le vrai coût d’un import vers le Sénégal, puis le suivi du stock.',
  },
  {
    nom: 'MuslimApp',
    lien: ['lem2003.github.io/MuslimApp', 'https://lem2003.github.io/MuslimApp/'],
    texte: 'Lire et écouter le Coran, retrouver les invocations, compter ses dhikr.',
  },
  {
    nom: 'Personal OS',
    lien: ['github.com/LeM2003/personal-os-v2', 'https://github.com/LeM2003/personal-os-v2'],
    texte: 'Études, budget et tâches au même endroit. En pause, je le consolide.',
  },
  {
    nom: 'DABA',
    texte: 'Assistant e-mail, avec Ibrahima Diouf.',
    lien: ['mouhamadou-portfolio.vercel.app/projects/daba-email-assistant', 'https://mouhamadou-portfolio.vercel.app/projects/daba-email-assistant'],
  },
];

export const experiences = [
  {
    nom: 'Auryntix',
    role: 'Agence IA et web, Dakar · depuis 2026',
    points: [
      'Cadrage et développement du site de l’agence (Next.js, TypeScript).',
      'Refonte d’un site d’entreprise : passage de WordPress à Next.js, administration avec des droits selon le rôle.',
    ],
  },
];

export const competences = [
  ['Web', 'Next.js, React, TypeScript, Tailwind CSS, Node.js'],
  ['Données', 'PostgreSQL, Supabase, SQL, Python'],
  ['IA intégrée aux applications', 'Claude, Gemini, Groq'],
  ['Outils', 'Claude Code, Git, Linux, Vercel, Sentry'],
];

export const formations = [
  {
    nom: 'Master Data Science et IA',
    role: 'Swiss UMEF Dakar · en cours, novembre 2025 à novembre 2027',
  },
  {
    nom: 'Licence Statistiques et Informatique Décisionnelle',
    role: 'BEM Dakar · attestation de fin de formation, août 2025 · mémoire soutenu avec la mention « Très bien »',
  },
  {
    nom: 'Bootcamp IA GalsenAI × Umef Tech Community',
    role: 'Octobre 2026 · deuxième sur neuf équipes, avec SénéCare AI (analyse prédictive)',
    lien: ['lnkd.in/p/egf2ctnv', 'https://lnkd.in/p/egf2ctnv'],
  },
  { nom: 'Baccalauréat, série L2', role: '2022' },
];

export const langues = 'Français · Anglais, niveau intermédiaire · Arabe, notions de base';
