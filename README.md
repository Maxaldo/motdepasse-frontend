# Générateur de Mot de Passe

Un générateur de mots de passe sécurisé, simple et efficace.

## Aperçu

### Mot de passe fort
![Sécurité forte](./screenshots/forte.png)

### Mot de passe moyen
![Sécurité moyenne](./screenshots/moyenne.png)

### Mot de passe faible
![Sécurité faible](./screenshots/faible.png)

## Fonctionnalités

- Génération sécurisée avec l'API `crypto.getRandomValues()`
- Longueur personnalisable (8-32 caractères)
- Options : majuscules, minuscules, chiffres, symboles
- Exclusion des caractères ambigus (0, O, 1, I, l)
- Indicateur de force du mot de passe
- Copie en un clic
- 100% côté client (aucune donnée envoyée)

## Technologies

- HTML5
- CSS3
- JavaScript (Vanilla)

## Installation

```bash
git clone https://github.com/votre-username/motdepasse-frontend.git
cd motdepasse-frontend
```

Ouvrir `index.html` dans un navigateur.

## Structure

```
motdepasse-frontend/
├── index.html
├── style.css
├── app.js
├── screenshots/
│   ├── forte.png
│   ├── moyenne.png
│   └── faible.png
└── README.md
```

## Auteur

Max - Étudiant en développement web
