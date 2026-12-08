# Blackjack

Jeu de blackjack pour téléphone, **sans publicité** et avec des **jetons virtuels** (pas d'argent réel).
Projet séparé de Fonsai : il n'est pas inclus dans le build du site.

## Jouer

- En local : `npm run dev` puis ouvrir http://localhost:5173/blackjack/
- Ou ouvrir directement `blackjack/index.html` dans un navigateur.
- Installable sur l'écran d'accueil (« Ajouter à l'écran d'accueil ») une fois servi en HTTPS ;
  fonctionne ensuite hors ligne grâce à `sw.js`.

## Progression

- **Accueil** : solde, niveau, bonus du jour, choix de la table, statistiques et succès.
- **Solde suivi** : on commence à 1 000 jetons, sans recharge gratuite à volonté. On gagne des jetons en jouant,
  avec le bonus du jour (100 à 400 selon la série de jours), en montant de niveau et avec les succès.
  Si le solde tombe sous 5, l'« aide de la maison » donne 200 jetons, au plus une fois toutes les 4 heures.
- **Niveaux** : chaque main rapporte de l'XP (10, +10 si gagnée, +25 pour un blackjack) ; chaque niveau donne des jetons.
- **Tables** : Le Salon (5–100), Le Club (25–500, niveau 3), Prestige (100–2 000, niveau 6), Haute mise (500–10 000, niveau 10).
- **Sauvegarde** : sur l'appareil (localStorage) et, dans Claude, sur le compte de la personne (capacité `db`),
  pour retrouver le même solde partout. Une main interrompue (page rechargée) reprend là où elle en était.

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
