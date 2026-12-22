# Portfolio — Genest Bantsimba

**IT Operations & Project Management**

Site personnel statique (HTML, CSS et JavaScript simples, sans installation ni base de données) présentant le parcours, les expertises, trois projets et les moyens de contact de Genest Bantsimba, avec un **portfolio PDF** et un **CV** téléchargeables.

- Adresse prévue après publication : **https://genestbantsimba94.github.io/**
- Dossier local : `C:\Users\GenestBantsimba\portfolio`

---

## 1. À quoi sert chaque fichier ?

```text
portfolio/
├── index.html                        ← la page du site (textes, images, liens)
├── README.md                         ← ce guide
├── .nojekyll                         ← fichier vide, utile à GitHub Pages
├── robots.txt                        ← autorise l'indexation par les moteurs de recherche
├── sitemap.xml                       ← plan du site pour Google
├── assets/
│   ├── css/
│   │   └── style.css                 ← couleurs, mise en page, version mobile
│   ├── js/
│   │   └── script.js                 ← menu mobile, animations, bouton « copier l'e-mail », photo
│   ├── fonts/
│   │   ├── manrope-latin.woff2
│   │   ├── playfair-display-latin.woff2
│   │   └── playfair-display-italic-latin.woff2
│   ├── images/
│   │   ├── favicon.svg               ← petite icône de l'onglet du navigateur
│   │   ├── og-cover.jpg              ← image affichée quand on partage le lien (LinkedIn, etc.)
│   │   └── profile.jpg               ← À AJOUTER : votre photo professionnelle
│   └── documents/
│       ├── CV_Genest_Bantsimba.pdf   ← CV téléchargeable
│       └── portfolio.pdf             ← portfolio PDF 6 pages, généré automatiquement
└── tools/
    ├── portfolio-print.html          ← maquette A4 qui sert à fabriquer portfolio.pdf
    ├── build-pdf.ps1                 ← script de génération du PDF (Windows)
    └── build-pdf.bat                 ← raccourci à double-cliquer pour régénérer le PDF
```

> Le dossier `tools/` ne s'affiche pas sur le site : il sert uniquement à fabriquer `assets/documents/portfolio.pdf`.
> Aucun service extérieur n'est utilisé : les polices, le CSS et le JavaScript sont dans le dossier. Aucun cookie, aucun traceur.

---

## 2. Voir le site sur votre ordinateur

1. Ouvrez le dossier `portfolio`.
2. Double-cliquez sur **`index.html`** : le site s'ouvre dans votre navigateur (Chrome, Edge, Firefox…).
3. Pour vérifier l'affichage sur téléphone : appuyez sur `F12`, puis cliquez sur l'icône de téléphone en haut du panneau qui s'ouvre.

Tant que la photo n'est pas ajoutée, le navigateur affiche le monogramme **GB** (c'est normal).

---

## 3. Modifier les textes du site

Tout le texte du site se trouve dans **`index.html`**.

1. Faites un clic droit sur `index.html` → **Ouvrir avec** → **Bloc-notes** (ou téléchargez [Notepad++](https://notepad-plus-plus.org/) ou installez [VS Code](https://code.visualstudio.com/), plus confortables).
2. Utilisez la recherche (`Ctrl + F`) pour trouver le passage à modifier. Les sections sont repérables ainsi :
   - `id="accueil"` : Accueil (titre, phrase de présentation, boutons) ;
   - `id="apropos"` : À propos (profil, positionnement, méthode) ;
   - `id="expertises"` : Expertises (les 4 familles) ;
   - `id="experiences"` : Expériences (Myriad Connect, Huawei, autres expériences) ;
   - `id="projets"` : Projets & réalisations (3 projets) ;
   - `id="formation"` : Formation & certifications ;
   - `id="contact"` : Contact (e-mail, téléphones, LinkedIn, CV).
3. Modifiez **uniquement le texte entre les balises** `> … <`. Ne supprimez pas les balises (`<p>`, `<h2>`, `<strong>`…) ni les guillemets des attributs.
4. Enregistrez avec `Ctrl + S` (encodage **UTF-8**), puis rechargez la page (`F5`).

**Bon à savoir :**

- Le site et le portfolio PDF sont deux documents séparés. Si vous changez un texte important (titre, expérience, date), modifiez-le aussi dans `tools/portfolio-print.html`, puis régénérez le PDF (voir section 6).
- Les coordonnées apparaissent à plusieurs endroits : section Contact, pied de page, données pour Google (balise `application/ld+json` en haut de `index.html`) et dans `tools/portfolio-print.html` (couverture + page Contact). Si un numéro ou le lien LinkedIn change, pensez à tout mettre à jour.

---

## 4. Ajouter la photo professionnelle

Le site est prévu pour afficher votre photo à la place du monogramme **GB**, sans aucune modification de code.

1. Préparez la photo :
   - **format portrait** (idéalement 4:5, par exemple 800 × 1000 px minimum) ;
   - **JPG**, taille conseillée **moins de 300 Ko** (le site l'affiche dans un cadre arrondi : le visage doit être dans la partie haute et centrée) ;
   - fond sobre, tenue professionnelle, image nette.
2. Renommez le fichier exactement **`profile.jpg`** (en minuscules).
3. Copiez-le dans `assets\images\` (à côté de `favicon.svg` et `og-cover.jpg`). Il ne doit pas exister d'autre fichier `profile.jpg` ailleurs dans le dossier.
4. Rechargez le site (`Ctrl + F5`). La photo remplace automatiquement le monogramme et le site garde le cadre, le nom et le rôle en dessous.

**Si la photo ne s'affiche pas :** vérifiez le nom exact (`profile.jpg`, pas `Profile.jpg`, pas `profile.jpeg`), l'emplacement (`assets/images/`) et rechargez avec `Ctrl + F5`.
**Si le cadrage est trop bas ou trop haut :** dans `assets/css/style.css`, cherchez `.portrait-photo` et faites évoluer `object-position: center 22%;` (par exemple `center 15%` pour remonter le visage).
**Si la photo pèse trop lourd :** réduisez-la (par exemple avec [squoosh.app](https://squoosh.app/) ou Paint) avant de la copier.

> L'image de partage `assets/images/og-cover.jpg` n'est pas remplacée automatiquement. Elle reste utilisable en l'état (elle ne contient que le monogramme et le titre du site).

---

## 5. Mettre à jour le CV téléchargeable

Le bouton **CV** du site pointe vers `assets/documents/CV_Genest_Bantsimba.pdf`.

- Le plus simple : remplacez ce fichier par votre CV le plus récent **en gardant exactement le même nom** (`CV_Genest_Bantsimba.pdf`).
- Si vous changez de nom de fichier, mettez à jour les liens correspondants dans `index.html` (recherchez `CV_Genest_Bantsimba.pdf`).

---

## 6. Régénérer le portfolio PDF

Le fichier `assets/documents/portfolio.pdf` est fabriqué à partir de `tools/portfolio-print.html` (6 pages A4 : couverture, profil, expertises, expériences, projets, formation & contact).

**Pour le régénérer après une modification :**

1. Fermez `portfolio.pdf` s'il est ouvert dans un lecteur PDF.
2. Ouvrez le dossier `tools`.
3. **Double-cliquez sur `build-pdf.bat`**.
4. Attendez quelques secondes : une fenêtre noire s'ouvre, puis affiche `Termine : … portfolio.pdf`. Le fichier `assets/documents/portfolio.pdf` est remplacé.
5. Appuyez sur une touche pour fermer la fenêtre.

**Comment ça marche :** le script utilise **Chrome** ou **Edge** déjà installé sur l'ordinateur (mode invisible, sans ouvrir de fenêtre) pour imprimer la page A4 en PDF. Aucune installation supplémentaire n'est nécessaire.

**En cas de problème :**

| Message / symptôme | Solution |
| --- | --- |
| « Impossible de remplacer portfolio.pdf… » | Le PDF est ouvert dans un lecteur : fermez-le puis relancez `build-pdf.bat`. |
| « Chrome ou Edge n'a pas été trouvé… » | Installez Chrome (https://www.google.com/chrome/) ou Edge, puis relancez. |
| Le PDF est créé mais le texte a changé de place | Vous avez sans doute ajouté beaucoup de texte : ouvrez `tools/portfolio-print.html` dans Chrome pour contrôler que chaque page A4 tient bien sur une page, puis ajustez le texte ou les styles. |
| Vous préférez la ligne de commande | `powershell -ExecutionPolicy Bypass -File .\tools\build-pdf.ps1` depuis le dossier `portfolio`. |

**Après régénération :** ouvrez `portfolio.pdf` pour vérifier rapidement les 6 pages (pas de texte coupé, page « Projets » avec la mention « En conception » pour Zendesk), puis publiez la mise à jour (section 8).

---

## 7. Publier le site sur GitHub Pages (première fois)

Le dossier est déjà prêt à être publié (un premier enregistrement Git local a été créé). La méthode la plus simple est **GitHub Desktop**, l'application officielle gratuite de GitHub.

### Étape 1 — Installer et connecter GitHub Desktop

1. Téléchargez GitHub Desktop : https://desktop.github.com/ puis installez-le.
2. Ouvrez-le et connectez-vous avec votre compte GitHub.
   - Pour obtenir l'adresse **https://genestbantsimba94.github.io/**, le compte doit être celui dont le nom d'utilisateur est **`genestbantsimba94`**.
   - Si votre nom d'utilisateur GitHub est différent, prévenez-moi : l'adresse du site et les liens de partage devront être adaptés.

### Étape 2 — Ajouter le dossier du portfolio

1. Dans GitHub Desktop : menu **File → Add local repository…**
2. Choisissez le dossier `C:\Users\GenestBantsimba\portfolio` (celui qui contient `index.html`).
3. Cliquez sur **Add repository**. GitHub Desktop affiche l'historique avec un premier enregistrement (« Version initiale du portfolio »).

### Étape 3 — Publier le dépôt

1. Cliquez sur le bouton **Publish repository** en haut.
2. **Name** : tapez exactement `genestbantsimba94.github.io`.
3. **Décochez** « Keep this code private » (le dépôt doit être public pour que GitHub Pages soit gratuit).
4. Cliquez sur **Publish repository** et attendez la fin de l'envoi.

> Si GitHub indique que le dépôt existe déjà, c'est que vous l'avez créé auparavant : supprimez-le sur github.com (Settings → Danger Zone) ou utilisez-le en choisissant « Add local repository » puis en liant le dépôt distant (menu Repository → Repository settings → Remote).

### Étape 4 — Activer GitHub Pages

1. Ouvrez dans votre navigateur : `https://github.com/genestbantsimba94/genestbantsimba94.github.io`
2. Onglet **Settings** (Paramètres) → dans le menu de gauche, **Pages**.
3. Dans **Build and deployment** :
   - **Source** : `Deploy from a branch` ;
   - **Branch** : `main`, dossier `/ (root)` ;
   - cliquez sur **Save**.
4. Attendez 1 à 3 minutes (parfois jusqu'à 10 minutes la première fois). L'encadré « Your site is live at… » apparaît avec l'adresse.
5. Ouvrez **https://genestbantsimba94.github.io/** et rechargez avec `Ctrl + F5`.

### Étape 5 — Vérifier

- La page s'affiche avec le design bleu nuit / turquoise et le monogramme GB (ou votre photo).
- Le bouton **Portfolio PDF** télécharge bien le PDF 6 pages ; le bouton **CV** télécharge le CV.
- Sur téléphone, le menu (bouton en haut à droite) s'ouvre et se ferme.
- Le lien LinkedIn, l'e-mail et le bouton « Copier » fonctionnent.

---

## 8. Mettre à jour le site en ligne, sans programmer

### Méthode A — depuis votre ordinateur avec GitHub Desktop (recommandée)

1. Modifiez ce que vous voulez dans le dossier `portfolio` : texte (`index.html`), photo (`assets/images/profile.jpg`), CV, PDF régénéré…
2. Ouvrez **GitHub Desktop** : la liste « Changes » affiche les fichiers modifiés.
3. En bas à gauche, dans **Summary**, écrivez un titre court et clair (exemples : `Ajout de la photo professionnelle`, `Mise à jour du CV`, `Nouveau portfolio PDF`, `Correction du texte À propos`).
4. Cliquez sur **Commit to main**.
5. Cliquez sur **Push origin** en haut.
6. Patientez 1 à 2 minutes, ouvrez https://genestbantsimba94.github.io/ et faites `Ctrl + F5`.

### Méthode B — directement dans le navigateur, sur github.com

Utile pour changer un mot ou envoyer un fichier depuis un autre ordinateur :

- **Modifier un texte** : ouvrez le dépôt → cliquez sur `index.html` → icône crayon (Edit) → modifiez → bouton vert **Commit changes**.
- **Remplacer la photo, le CV ou le PDF** : bouton **Add file → Upload files** → glissez le nouveau fichier (avec exactement le même nom que l'ancien pour le remplacer) → **Commit changes**.

> Si vous avez utilisé la méthode B, pensez à faire **Fetch origin** puis **Pull origin** dans GitHub Desktop avant de retravailler sur votre ordinateur, pour récupérer les modifications en ligne.

---

## 9. Dépannage

| Problème | Cause probable et solution |
| --- | --- |
| **404 / « There isn't a GitHub Pages site here »** | Vérifiez que le dépôt s'appelle exactement `genestbantsimba94.github.io`, que GitHub Pages est activé sur la branche `main` / `/ (root)` et que `index.html` se trouve bien à la racine du dépôt (pas dans un sous-dossier). Patientez quelques minutes. |
| **Mes modifications n'apparaissent pas en ligne** | Avez-vous fait **Commit** *puis* **Push** dans GitHub Desktop ? Avez-vous modifié le bon dossier ? Attendez 1 à 2 minutes et faites `Ctrl + F5`. |
| **La photo ne s'affiche pas** | Le fichier doit s'appeler exactement `profile.jpg` (minuscules), être placé dans `assets/images/`, et le navigateur doit être rechargé avec `Ctrl + F5`. |
| **Le portfolio PDF n'est pas à jour** | Régénérez-le localement (`tools\build-pdf.bat`) puis poussez la modification de `assets/documents/portfolio.pdf` (section 8). Le PDF affiché sur le site est un fichier séparé du site : modifier `index.html` ne le met pas à jour. |
| **Le CV téléchargé n'est pas le bon** | Remplacez `assets/documents/CV_Genest_Bantsimba.pdf` par le bon fichier, puis poussez la modification. |
| **Le texte de la page Contact a changé mais pas le PDF (ou l'inverse)** | Le site (`index.html`) et le PDF (`tools/portfolio-print.html`) ont chacun leurs textes : modifiez les deux, puis régénérez le PDF. |
| **Le bouton « Copier » de l'e-mail ne fonctionne pas** | Sur un site en `https://` (GitHub Pages), il fonctionne. En ouverture locale (`file://`), certains navigateurs bloquent le presse-papiers : le site sélectionne alors l'adresse manuellement, il suffit de faire `Ctrl + C`. |
| **Police d'écriture différente** | Vérifiez que les 3 fichiers `.woff2` sont bien présents dans `assets/fonts/`. |
| **`build-pdf.bat` se ferme immédiatement ou affiche une erreur** | Fermez `portfolio.pdf` s'il est ouvert, vérifiez que Chrome ou Edge est installé, relancez le fichier. Faites une capture du message d'erreur si le problème persiste. |
| **L'image de partage LinkedIn n'apparaît pas** | Elle est définie par `assets/images/og-cover.jpg` et l'adresse `https://genestbantsimba94.github.io/`. Si l'adresse finale du site change, il faut adapter les balises `og:…`, `canonical`, `robots.txt`, `sitemap.xml` et le JSON-LD en haut de `index.html`. |

---

## 10. Checklist avant publication

- [ ] Photo professionnelle ajoutée (`assets/images/profile.jpg`) — ou choix assumé de garder le monogramme GB.
- [ ] Relecture complète des textes (orthographe, dates, intitulés des postes, noms d'entreprises).
- [ ] Coordonnées à jour : e-mail, téléphones, localisation, lien LinkedIn (section Contact + pied de page).
- [ ] CV téléchargeable = dernière version du CV.
- [ ] Portfolio PDF régénéré après les dernières modifications, contrôlé visuellement (6 pages).
- [ ] Liens testés : bouton Portfolio PDF, bouton CV, e-mail, LinkedIn.
- [ ] Affichage vérifié sur ordinateur et sur téléphone.
- [ ] Aucune donnée confidentielle client ni capture d'écran interne n'a été ajoutée.

---

## 11. Contenu et choix éditoriaux (à préserver)

Ces choix ont été faits pour que le portfolio reste **exact et vérifiable** :

- **MBA Management de Projets IT (HECI, 2023–2025)** : présenté comme un **diplôme**.
- **Introduction à la cartographie des processus métiers avec BPMN (CARTOPRO'S — Université Jean Moulin Lyon 3)** : présenté comme un **badge de réussite**.
- **Formation Agile (plateforme HP)** : présentée comme une **formation suivie**, sans la transformer en certification.
- **Aucune certification PMP®, PRINCE2® ou ITIL®** n'est mentionnée : elle ne doit être ajoutée que si elle est réellement obtenue (et le texte adapté partout : site, PDF, CV).
- **Automatisation du reporting SLA Zendesk** : projet **en conception**, jamais présenté comme déployé ou pleinement opérationnel.
- **Production IT & Incident Management** et **Process Management & BPMN** : retours d'expérience et exemples **pédagogiques / anonymisés**, sans nom de client ni donnée interne. Les visuels des projets sont des schémas et maquettes conceptuels (HTML/CSS/SVG), pas des captures d'outils internes.
- **Aucun chiffre, résultat ou gain inventé** : si vous souhaitez ajouter des indicateurs, n'utilisez que des chiffres que vous pouvez justifier et qui ne sont pas confidentiels.

Le PDF reprend ces mêmes règles : la page « Projets » porte la mention « Aperçu conceptuel » pour le projet Zendesk, « Schéma anonymisé » pour le retour d'expérience production, et « Exemple pédagogique anonymisé » pour les travaux BPMN.

---

## 12. Notes techniques

- **Site 100 % statique** : `index.html` + `assets/`. Aucun framework, aucun build, aucune dépendance à installer.
- **Mise en page** : CSS moderne (grille, variables, `clamp()`), point de rupture principal à 1000 px pour le menu mobile ; vérifié de 320 px à 1440 px sans débordement horizontal.
- **Accessibilité** : lien « Aller au contenu », menu mobile utilisable au clavier (Échap pour fermer et retour du focus), contrastes élevés, respect de `prefers-reduced-motion`, images décoratives masquées aux lecteurs d'écran.
- **PDF** : 6 pages A4, liens cliquables (e-mail, LinkedIn, site), polices intégrées. Généré avec Chrome/Edge en mode headless à partir de `tools/portfolio-print.html` (`@page { size: A4; margin: 0 }`).
- **Git local** : le dépôt est initialisé dans ce dossier avec l'identité locale `Genest Bantsimba <genestbantsimba@gmail.com>` (les prochains commits faits avec GitHub Desktop utiliseront l'identité configurée dans GitHub Desktop).
- **Fichiers inutiles au site** : `README.md`, `tools/`, `.nojekyll`, `robots.txt`, `sitemap.xml` ne s'affichent pas dans la navigation ; ils peuvent rester dans le dépôt sans gêne.

---

*Dernière mise à jour de ce guide : 22 décembre 2026.*
