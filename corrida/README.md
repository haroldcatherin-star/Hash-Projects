# ¡Olé! : jeu de corrida en 3D

Jeu autonome (indépendant de Fonsai), en Three.js, avec une vue à la 3ᵉ personne derrière le torero.
Le but : attendre la charge du taureau et faire la passe de cape au dernier moment. Il n'y a pas de mise à mort.

## Lancer

```bash
cd corrida
npm install
npm run build              # produit game.js (bundle)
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
| `src/bull.js` | Taureau : animations, IA (préparation, charge, suivi du leurre, sortie) |
| `src/fx.js` | Poussière, pétales, post-traitement (bloom, vignette, grain) |
| `src/audio.js` | Sons synthétisés : foule, « olé », sabots, trompette |
| `models/` | Modèles Quaternius (Poly Pizza, CC0) |
| `textures/` | Textures Poly Haven (CC0) |
