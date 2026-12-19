# AGENTS.md — Projet Portfolio (HTML / CSS / JS)

## 1. Stack Technique
- **Frontend :** HTML5 sémantique, CSS3 moderne (Flexbox, Grid, variables CSS), Vanilla JavaScript (ES6+).
- **Interdictions :** N'installe aucun framework lourd (React, Bootstrap, Tailwind, jQuery) et n'ajoute pas de dépendances npm inutiles.
- **Icônes :** Utilise exclusivement des icônes **SVG** propres (jamais d'emojis natifs dans l'interface).

## 2. Structure et Modularité
- Garde une séparation stricte des responsabilités :
  - HTML pour la structure (`index.html`, `about.html`, etc.).
  - CSS organisé de façon modulaire (variables de thème, layout, composants, responsive).
  - JS découpé par fonctionnalité (navigation, thème clair/sombre, animations, formulaire).
- Avant de créer un nouveau fichier, vérifie s'il n'existe pas déjà un fichier dédié dans le dossier.

## 3. Design, Thème et Responsive
- Respecte la charte visuelle existante ainsi que le système de bascule **mode sombre / mode clair** (utilise les variables CSS définies dans `:root` plutôt que des couleurs en dur).
- Toute modification visuelle doit être **100 % responsive** (mobile, tablette, desktop) sans débordement horizontal (`overflow-x`).
- Préserve l'accessibilité de base (attributs `alt` sur les images, contrastes lisibles, balises sémantiques).

## 4. Règles d'Édition et Sécurité
- Modifie uniquement les sections et fichiers demandés : ne touche pas au header, au footer ou aux autres pages si ce n'est pas explicitement requis.
- Vérifie toujours les chemins relatifs des assets (images, scripts, feuilles de style) après chaque modification.
- Ne supprime jamais de contenu ou de lien personnel (GitHub, LinkedIn, projets) sans confirmation.

## 5. Prévisualisation et Vérification
- Le projet tourne en local sur le port `3000` (`http://127.0.0.1:3000`).
- Après une modification JS ou CSS, vérifie qu'il n'y a aucune erreur dans la console navigateur et que la mise en page reste intacte sur `index.html` et `about.html`.
## Direction Artistique (Style Humain & Anti-Clichés IA)
- **Interdictions visuelles :** Pas de dégradés néon/violet génériques, pas d'effets glassmorphism abusifs, pas d'emojis dans l'interface, pas de grosses ombres floues autour de chaque carte.
- **Palette stricte :** Utilise uniquement les variables CSS définies dans `:root` (1 couleur de fond, 1 couleur de surface, 1 couleur d'accent maximum).
- **Mise en page éditoriale :** Privilégie les grilles asymétriques, les bordures fines (`1px solid`), les grands espaces blancs (padding généreux) et une hiérarchie typographique nette plutôt que d'empiler des cartes identiques.
- **Micro-interactions sobres :** Transitions rapides et discrètes (`150ms–200ms ease`), sans rebonds ni animations excessives.
- **Textes :** Écris des textes courts, concrets et naturels. Jamais de phrases marketing génériques.