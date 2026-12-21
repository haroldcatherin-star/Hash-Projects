# ¡Olé! : jeu de corrida en 3D

Jeu autonome (indépendant de Fonsai), en Three.js, avec une vue à la 3ᵉ personne derrière le torero.
Le but : attendre la charge du taureau et faire la passe de cape au dernier moment. Il n'y a pas de mise à mort.

Deux modes :
- **Carrière** : six corridas de 3 taureaux à débloquer. Chaque taureau a un caractère (noble, vif, méfiant, têtu, brave)
  et 1 min 40 de faena, avec deux avis. Selon l'ovation, la foule lance des objets (roses, foulards, éventails, chapeaux,
  œillet d'or rare) que l'on ramasse pendant le tour d'honneur. On gagne des pesetas ; la progression est sauvegardée
  dans le navigateur (`localStorage`, clé `ole.save.v1`).
- **Défi sans fin** : les taureaux s'enchaînent jusqu'à la 3ᵉ cogida, pour le record.

**Vestiaire** : les pesetas achètent des habits de lumière (9 couleurs), des broderies (or, argent, cuivre, jais),
des motifs (arabesques, fleurs, losanges, flammes), des capes, des montera et un surnom de torero annoncé à chaque
corrida. On essaie avant d'acheter ; certains objets demandent des œillets d'or ou une corrida terminée.

## Lancer

```bash
cd corrida
npm install
npm run build              # produit game.js (le jeu) et physics.js (moteur physique, chargé à part)
python3 -m http.server     # puis ouvrir http://localhost:8000
```

`npm run dev` reconstruit `game.js` à chaque modification et sert le dossier.

## Structure

| Fichier | Rôle |
|---|---|
| `index.html` | Page, interface (menus, HUD, commandes tactiles) |
| `src/main.js` | Boucle de jeu, règles, caméra cinématique, entrées |
| `src/arena.js` | Ciel, soleil, sable, barrière, gradins, arcades, drapeaux |
| `src/crowd.js` | Foule (modèles figés dans une pose, répétés en instances) et mouchoirs |
| `src/torero.js` | Torero : habit de lumière procédural, montera, bras en IK qui tiennent la cape |
| `src/cape.js` | Cape en tissu simulé (Verlet, vent, collisions avec le torero et le taureau) |
| `src/bull.js` | Taureau : animations, IA (préparation, feinte, charge, suivi du leurre, sortie), caractères, effets des mutations (portée des cornes, taille, vitesse) |
| `src/mutations.js` | Mutations : liste et effets, cornes générées par le code, silhouette, robes à motifs, cicatrices, yeux de braise, vapeur animée |
| `src/presidency.js` | Présidence : loge du président dans les gradins, mouchoirs (blanc, bleu, orange), note détaillée de chaque taureau, oreilles, indulto, sévérité par arène |
| `src/ranch.js` | Élevage : troupeau, fer et devise, croisements (mutations héritées), marché, tienta, vente aux arènes, pâturage 3D |
| `src/career.js` | Calendrier des corridas, caractères, noms des taureaux, tirage des mutations (carrière, défi sans fin, taureau légendaire), objets, sauvegarde |
| `src/collect.js` | Objets lancés par la foule pendant le tour d'honneur et ramassage |
| `src/ragdoll.js` | Poupée simple de la cogida (16 points, Verlet) : sert de secours tant que le moteur physique n'est pas chargé |
| `src/physrag.js` | Vraie physique de la cogida (moteur Rapier) : 10 corps solides, tronc d'un bloc, genoux et coudes en charnière, hanches/épaules/cou limités, muscles qui se relâchent |
| `src/physics-entry.js` | Point d'entrée du moteur Rapier, compilé à part dans `physics.js` (chargé en arrière-plan) |
| `src/blood.js` | Sang : gouttes, taches sur le sable, flaques (désactivable dans le menu Pause) |
| `src/wardrobe.js` | Vestiaire : catalogue (habits, broderies, motifs, capes, montera, visage), prix, achat, surnom |
| `src/fx.js` | Poussière, pétales, post-traitement (bloom, vignette, grain) |
| `src/audio.js` | Sons synthétisés : foule, « olé », sabots, trompette |
| `models/` | Modèles Quaternius (Poly Pizza, CC0) |
| `textures/` | Textures Poly Haven (CC0) |
