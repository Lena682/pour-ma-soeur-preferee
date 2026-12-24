/* =========================================================================
   CONFIG  —  Tout se personnalise ici 👇
   ========================================================================= */

const CONFIG = {
  sisterName: "Lulu",          // ← son surnom (affiché en grand)
  fullName:   "Lucie",         // ← son prénom (optionnel, pour la suite)
  age:        18,              // ← l'âge qu'elle fête (mets null pour un texte générique)
  yourName:   "Ta sœur, je t'aime",  // ← signature des messages
  birthday:   "2027-01-20",    // ← son anniversaire (format AAAA-MM-JJ)
  startDate:  "2026-12-25",    // ← 1er jour où une case peut s'ouvrir
  photoFolder:"photos",        // ← dossier qui contient les photos
  // 🔐 Le mot de passe n'est JAMAIS écrit ici : seulement son empreinte SHA-256.
  // On ne peut donc pas le lire en inspectant le code du site public.
  passwordHash: "7ef32be424c529c36a1041a5ef855ae87f4def27bb61b815b3b4e84dd98bde19", // ← empreinte du mot de passe (laisse "" pour désactiver)
};

/* -----------------------------------------------------------------------
   MESSAGES  —  un message par jour. La clé = la date (AAAA-MM-JJ).
   (On remplira ce soir avec les vrais messages.)
   ----------------------------------------------------------------------- */
const MESSAGES = {
  "2026-12-25": "Ma petite bergère 🐑🌷",
  "2026-12-26": "Trop studieuse ma Lulu ! N'oublie pas : tu es la meilleure ❤️✨",
  "2026-12-27": "C'est Zoomarine sur nous ou quoi ? 😆🏖️",
  "2026-12-28": "Toujours le petit lutin qui s'inscruste 🧚😏",
  "2026-12-29": "On est trop des jumelles 😉👯‍♀️",
  "2026-12-30": "Ii Lulu saoulée 🥴🍷",
  "2026-12-31": "T'es trop trop mignnone sur cette photo 🥰📸",
  "2027-01-01": "Alalala les Dos Santos… qu'est-ce qu'on est beaux 💖",
  "2027-01-02": "Ma petite astronaute 🚀💫",
  "2027-01-03": "Bientôt le permis… tu grandis trop vite, ma sœur 💗🥹",
  "2027-01-04": "Le Portugal nous manque un peu… 🌊",
  "2027-01-05": "Déjà petite, t'étais chiante (je rigole mdrr) 😇🤭",
  "2027-01-06": "La reine de Paris 👑🗼",
  "2027-01-07": "Mais tu es trop bronzée, ma sœurrr ☀️😍",
  "2027-01-08": "Tu fais trop la belle… mais bon, on t'excuse parce que t'es belle 😜❤️",
  "2027-01-09": "Qu'est-ce qu'il ne faut pas faire pour être belle 💅🙃",
  "2027-01-10": "J'adore cette photo 🤩😻",
  "2027-01-11": "Bon fallait bien que je mette une photo des chats, car toi sans chat c'est pas possible 🐈🫶",
  "2027-01-12": "iii au restaurant ça mange bien 😋🍽️",
  "2027-01-13": "Le bébéb a sa maman 👶💕",
  "2027-01-14": "Vous êtes trop beaux et tropp mignons 🌅😘",
  "2027-01-15": "Iii vous faites peurs 🤣😱",
  "2027-01-16": "Avec Tiago, on peut jamais oublier d'où on vient 😂",
  "2027-01-17": "Vous prenez grave la confiance 😎🤪",
  "2027-01-18": "Ya une vraie ressemblance je trouve 😹🐾",
  "2027-01-19": "Et demain… c'est toi qui auras 18 ans 🎈🥳",
  "2027-01-20": "Joyeux anniversaire ma préférée de l'univers 💗 Tu as 18 ans… je n'arrive pas à le croire, c'est un rêve. Tu grandis trop vite, ma sœur. Sache que tu es la meilleure — mais surtout la meilleure sœur qui existe — et je serai toujours là pour toi. Je t'aime à la folie, et au-delà. 🎂",
};

/* -----------------------------------------------------------------------
   PHOTOS (optionnel). Par défaut : photos/AAAA-MM-JJ.jpg
   ----------------------------------------------------------------------- */
const PHOTOS = {
  // "2026-12-21": "photos/photo-1.jpg",
};

/* -----------------------------------------------------------------------
   Messages d'EXEMPLE tant que les vrais ne sont pas mis.
   ----------------------------------------------------------------------- */
const PLACEHOLDER_MESSAGES = [
  "Une petite pensée pour toi aujourd'hui 💗",
  "Tu comptes énormément pour moi ✨",
  "J'espère que ta journée sera aussi belle que toi 💙",
  "Merci d'exister, Lulu 🥰",
  "Rien de spécial, juste envie de te dire que je t'aime 💖",
  "Garde le sourire aujourd'hui 😊",
  "Tu es ma personne préférée au monde.",
  "Hâte de fêter ton anniversaire avec toi 🎉",
  "Tu m'inspires, et ça se sent tous les jours.",
  "Un câlin virtuel en forme de message 💌",
];