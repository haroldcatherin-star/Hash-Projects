# Blackjack

Jeu de blackjack pour téléphone, **sans publicité** et avec des **jetons virtuels** (pas d'argent réel).
Projet séparé de Fonsai : il n'est pas inclus dans le build du site.

## Jouer

- En local : `npm run dev` puis ouvrir http://localhost:5173/blackjack/
- Ou ouvrir directement `blackjack/index.html` dans un navigateur.
- Installable sur l'écran d'accueil (« Ajouter à l'écran d'accueil ») une fois servi en HTTPS ;
  fonctionne ensuite hors ligne grâce à `sw.js`.

## Progression

- **Accueil** : barre de solde et de niveau, **ton île** en grand, bouton Jouer, tapis de table qui défilent,
  coffre, bonus du jour et missions du jour. Statistiques, succès et réglages dans le profil.
- **Ton île (encaisser)** : on dépense ses jetons pour poser 13 éléments dessinés (palmier, feu de camp,
  cabane, jardin, ponton, moulin, phare, villa, montgolfière, casino doré, yacht, As géant, feu d'artifice).
  Ils restent pour toujours, même si on perd ensuite au tapis. L'île change de rang en se remplissant.
- **Solde suivi** : on commence à 1 000 jetons, sans recharge gratuite à volonté. Jetons gagnés en jouant,
  avec le bonus du jour (100 à 400 selon la série), le coffre (toutes les 3 h), les missions du jour (3 par jour),
  les niveaux et les succès.
- **Niveaux** : chaque main rapporte de l'XP (10, +10 si gagnée, +25 pour un blackjack), multipliée par la série
  de victoires (jusqu'à ×2). Les tables se débloquent aux niveaux 3, 6 et 10.
- **Sons** synthétisés (aucun fichier), jetons qui volent vers le solde, confettis aux montées de niveau.
- **Sauvegarde** : sur l'appareil (localStorage) et, dans Claude, sur le compte de la personne (capacité `db`).
  Une main interrompue (page rechargée) reprend là où elle en était.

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
| `thumb.png` | Aperçu du lien |
