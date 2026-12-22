# 🎀 Calendrier de l'attente — Pour Lulu

Une page web élégante où **une case s'ouvre chaque jour** (à sa date réelle) jusqu'à
l'anniversaire de Lulu, le **20 janvier 2027**. Chaque case contient un message + une photo.

**Thème : nuit bleu marine · argent · rose** 🩵🩷 — avec ciel étoilé, étoiles filantes,
cœurs qui flottent et cartes en 3D. Pensé pour être ouvert **depuis un téléphone**.

## ✅ Ce qui est déjà prêt
- Compte à rebours en direct jusqu'au jour J.
- **31 cases**, du **21 décembre 2026** au **20 janvier 2027** (la dernière = 🎂 anniversaire).
- Une case verrouillée tant que sa date n'est pas arrivée (impossible d'ouvrir en avance).
- Progression **mémorisée** sur le téléphone (rien ne se perd en fermant la page).
- 100 % responsive (mobile en priorité).

## 🖼️ Ajouter les photos
1. Nomme chaque photo d'après la date, en **`.jpg`** :
   `2026-12-21.jpg`, `2026-12-22.jpg`, … jusqu'à `2027-01-20.jpg`.
2. Dépose-les dans le dossier **`photos/`**.

> Si une photo manque, la case affiche un joli « Photo à venir ». Le site fonctionne donc
> même avant d'ajouter les images.

## 🔐 Mot de passe (site privé)
Le site affiche un écran verrouillé 🔐 : seule la personne qui connaît le mot de passe entre.
- Le mot de passe n'est **jamais stocké en clair** : `assets/js/config.js` ne contient que son **empreinte SHA-256** (`passwordHash`). Impossible à lire en inspectant le code public.
- Sur le téléphone de Lulu, elle ne le saisit **qu'une seule fois** (mémorisé).
- Pour changer le mot de passe : calculer la nouvelle empreinte SHA-256 et la mettre dans `passwordHash`.
- Pour désactiver la barrière : mets `passwordHash: ""`.
- Astuce test : `?reset` efface aussi le mot de passe mémorisé.

## ✍️ Ajouter les messages
Ouvre **`assets/js/config.js`** :

```js
const MESSAGES = {
  "2026-12-21": "Coucou Lulu, premier jour du calendrier…",
  "2026-12-22": "…",
};
```

Tu peux aussi y régler : `sisterName` (Lulu), `yourName` (ta signature),
`birthday` et `startDate`.

## 🚀 Mettre en ligne (gratuit) — pour obtenir l'URL à partager

**Option A — Netlify Drop (le plus simple, ~1 minute)**
1. Ouvre https://app.netlify.com/drop (crée un compte gratuit si besoin).
2. **Glisse-dépose le dossier `anniversaire-soeur/`** (ou le fichier `lulu-calendrier.zip`) dans la page.
3. Tu reçois une adresse du genre `https://ton-lien.netlify.app` → **c'est l'URL à envoyer à Lulu.**
4. (Optionnel) Dans *Site configuration*, tu peux renommer le site, ex. `pour-lulu`.

**Option B — GitHub Pages**
1. Crée un dépôt, envoie ces fichiers dedans.
2. *Settings → Pages* → active sur la branche `main`.
3. Adresse du type `https://ton-pseudo.github.io/...`.

> 💡 Envoie-lui le lien **le 21 décembre** : chaque jour suivant, une nouvelle case
> apparaîtra « prête à ouvrir ».

## 🔁 Tout réinitialiser (pour tester)
Ajoute `?reset` à la fin de l'adresse : `https://ton-lien.netlify.app/?reset`
→ les cases se ferment à nouveau (pratique pour vérifier avant le grand jour).