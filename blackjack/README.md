# Blackjack

Jeu de blackjack pour téléphone, **sans publicité** et avec des **jetons virtuels** (pas d'argent réel).
Projet séparé de Fonsai : il n'est pas inclus dans le build du site.

## Jouer

- En local : `npm run dev` puis ouvrir http://localhost:5173/blackjack/
- Ou ouvrir directement `blackjack/index.html` dans un navigateur.
- Installable sur l'écran d'accueil (« Ajouter à l'écran d'accueil ») une fois servi en HTTPS ;
  fonctionne ensuite hors ligne grâce à `sw.js`.

## Progression

- **Accueil** : barre de solde et de niveau, **ton Olympe en 3D** en grand, bouton Jouer, tapis de table qui défilent,
  coffre, bonus du jour et missions du jour. Statistiques, succès et réglages dans le profil.
- **Ton Olympe (encaisser)** : un mont Olympe grec qui flotte au-dessus des nuages, en 3D (`royaume.js`, Three.js).
  On dépense ses jetons pour y bâtir 17 éléments : oliviers, vasques de feu, autel d'Hestia, jardin des Hespérides,
  source sacrée, théâtre, colonne d'Hélios, îlot de l'Aube, temple des Muses, Pégase, casino de l'Olympe, trirème,
  îlot du Couchant, As géant, temple de Zeus, foudre de Zeus, arc-en-ciel d'Iris.
  Ils restent pour toujours, même si on perd ensuite au tapis.
  - On le fait tourner au doigt, on pince pour zoomer, et chaque élément réagit quand on le touche
    (la foudre tombe là où on touche le ciel une fois la foudre de Zeus achetée).
  - Chaque élément peut passer **en or** (3 fois son prix). Jour et nuit suivent l'heure, ou le bouton lune.
  - On peut **nommer** son Olympe, en faire une **photo** à partager (1080×1350) et, si on le veut,
    le montrer dans la **galerie** classée par valeur (capacité `db`, visible des personnes qui ont le lien).
  - Rang selon le nombre d'éléments : Mortel, Héros, Demi-dieu, Titan, Dieu, Dieu de l'Olympe, Roi des dieux,
    puis « Zeus en personne » quand tout est en or.
  - Les anciens achats de l'île sont convertis en éléments de l'Olympe : rien n'est perdu.
  - **Rendu** : ciel en shader (soleil couchant, étoiles et voie lactée la nuit), mer de nuages animée sous les îles
    (avec l'ombre des îlots), cumulus en volume qui dérivent, herbe qui ondule, marbre veiné, poussière dorée
    (lucioles la nuit), colombes. Post-traitement : bloom, rayons de soleil, tonemapping ACES, étalonnage, vignette.
    Sans WebGL2, un rendu plus simple prend le relais ; la résolution baisse toute seule si le téléphone peine.
  - **Architecture** : colonnes ioniques cannelées, frises à rosettes d'or, frontons sculptés, toits de tuiles,
    portes de bronze, lierre, statues sur socles (temples, casino, théâtre, palais des Muses).
  - **Personnalisation** (onglets Bâtiments / Déco / Thèmes, bouton « Aménager ») :
    - **Aménager** : on touche un bâtiment ou une déco et on le fait glisser (anneau vert = place libre, rouge = non),
      « Tourner » par quart de tour ; on touche un îlot pour le faire tourner autour de l'île principale.
    - **Déco** : 12 objets à acheter en plusieurs exemplaires (statues d'Athéna, Apollon, Artémis, Hermès, Poséidon,
      lion de bronze, fontaine, colonne à la chouette, amphore, bannière, brasero, laurier), 6 de chaque, 30 en tout ;
      « Ranger » les met en réserve.
    - **Thèmes** : marbre de Paros, marbre rose, lapis-lazuli, obsidienne veinée d'or (qui brille la nuit).
    - L'aménagement est sauvegardé et visible par les visiteurs de la galerie.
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
| `royaume.js` | L'Olympe en 3D (modèles, déco, thèmes, aménagement, shaders du ciel et des nuages, post-traitement, caméra, foudre, jour/nuit, photo) |
| `three.min.js` | Three.js r158 (licence MIT), chargé seulement pour l'Olympe |
| `Blackjack-Olympe.html` | Tout le jeu dans un seul fichier, hors ligne (refait avec `node outils/fichier.cjs`) |
| `Blackjack-Olympe.apk` | L'appli Android (hors ligne), refaite avec `outils/apk.sh` ; `android/` contient son code |
| `polices/` | Limelight et Outfit, pour le fichier hors ligne |
| `visuels/` | Visuels de l'Olympe : noob, mid, goat, et deux Olympes personnalisés (lapis, obsidienne) |
| `manifest.webmanifest`, `icon*.png`, `icon.svg` | Installation comme une app |
| `sw.js` | Mode hors ligne |
| `thumb.png` | Aperçu du lien |
