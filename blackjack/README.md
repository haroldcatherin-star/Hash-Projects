# Blackjack

Jeu de blackjack pour téléphone, **sans publicité** et avec des **jetons virtuels** (pas d'argent réel).
Projet séparé de Fonsai : il n'est pas inclus dans le build du site.

## Jouer

- En local : `npm run dev` puis ouvrir http://localhost:5173/blackjack/
- Ou ouvrir directement `blackjack/index.html` dans un navigateur.
- Installable sur l'écran d'accueil (« Ajouter à l'écran d'accueil ») une fois servi en HTTPS ;
  fonctionne ensuite hors ligne grâce à `sw.js`.

## Règles de la table

- Sabot de 6 jeux, remélangé quand il en reste un quart.
- La banque tire jusqu'à 16 et reste sur tous les 17.
- Blackjack payé 3 contre 2, assurance 2 contre 1.
- Doubler sur les 2 premières cartes (aussi après séparation), séparer jusqu'à 4 mains.
- Conseils de stratégie de base activables dans le menu.

Raccourcis clavier : `T`/`H` tirer, `R`/`S` rester, `D` doubler, `P` séparer, `Entrée` distribuer / rejouer.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Tout le jeu (HTML, CSS, JS) |
| `manifest.webmanifest`, `icon*.png`, `icon.svg` | Installation comme une app |
| `sw.js` | Mode hors ligne |
