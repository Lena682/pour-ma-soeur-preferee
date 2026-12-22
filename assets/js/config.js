/* =========================================================================
   CONFIG  —  Tout se personnalise ici 👇
   ========================================================================= */

const CONFIG = {
  sisterName: "Lulu",          // ← son surnom (affiché en grand)
  fullName:   "Lucie",         // ← son prénom (optionnel, pour la suite)
  age:        18,              // ← l'âge qu'elle fête (mets null pour un texte générique)
  yourName:   "Ta sœur, je t'aime",  // ← signature des messages
  birthday:   "2027-01-20",    // ← son anniversaire (format AAAA-MM-JJ)
  startDate:  "2026-12-21",    // ← 1er jour où une case peut s'ouvrir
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
  // "2026-12-21": "Coucou Lulu…",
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