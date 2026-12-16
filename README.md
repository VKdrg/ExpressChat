# ExpressChat

ExpressChat est une application de chat web réalisée avec Node.js, Express, Socket.IO et MongoDB/Mongoose.

Le projet propose une interface sombre inspirée d'un terminal et sert actuellement une page d'accueil ainsi qu'une page de démonstration pour la messagerie en temps réel.

## Fonctionnalités

- Interface web statique avec une navigation par canaux
- Communication temps réel préparée avec Socket.IO
- Connexion à une base MongoDB via Mongoose
- Modèles pour les utilisateurs, les chats et les messages
- Pages `/rules` et `/contact`
- Support des variables d'environnement avec `dotenv`

## Stack

- **Front** : HTML, CSS, JavaScript
- **API** : Node.js, Express 5, Socket.IO
- **Base** : MongoDB, Mongoose
- **Outillage** : Nodemon

## Prérequis

- Node.js 18+ avec npm
- MongoDB local ou distant

## Installation

1. Cloner le dépôt :

```bash
git clone https://github.com/VKdrg/ExpressChat.git
cd ExpressChat
```

2. Installer les dépendances :

```bash
npm install
```

3. Créer un fichier `.env` à la racine du projet :

```env
MONGO_URI=mongodb://127.0.0.1:27017/express_chat
```

Pour une instance MongoDB distante, remplacer `MONGO_URI` par la chaîne de connexion fournie par le service MongoDB.

## Démarrage

Lancer le serveur en mode développement avec rechargement automatique :

```bash
npm run dev
```

Le serveur est configuré pour écouter sur le port `3000`.

Ouvrir ensuite :

- Application : http://localhost:3000
- Page de démonstration du chat : http://localhost:3000/chat.html
- Règlement : http://localhost:3000/rules
- Contact : http://localhost:3000/contact

## Structure du projet

```text
ExpressChat/
├── app.js                 # Serveur Express et configuration Socket.IO
├── config/
│   └── db.js              # Connexion MongoDB avec Mongoose
├── models/
│   ├── Chat.js            # Modèle des salons
│   ├── Message.js         # Modèle des messages
│   └── User.js            # Modèle des utilisateurs
├── public/
│   ├── index.html         # Page principale
│   ├── chat.html          # Page de démo Socket.IO
│   ├── script.js          # Script de la page principale
│   ├── chat.js            # Gestion côté client des événements Socket.IO
│   └── style.css          # Styles de l'interface
├── routes/
│   └── chatRoutes.js      # Routeur Express pour les chats
└── package.json
```

## Modèles de données

### User

- `username` : identifiant unique
- `email` : adresse unique
- `password` : mot de passe
- `role` : `user`, `admin` ou `BOT`

### Chat

- `name` : nom unique du salon

### Message

- `content` : contenu du message
- `user` : référence utilisateur
- `author` : référence auteur
- `timestamp` : horodatages de création

## État du projet

Le projet est un exercice en évolution. Les pages, les modèles et la base Socket.IO existent, mais certaines fonctions restent à finaliser :

- finaliser les routes CRUD des chats et des messages ;
- authentifier et enregistrer les utilisateurs ;
- maintenir l'historique des conversations dans MongoDB ;
- diffuser les messages aux participants concernés ;
- ajouter les tests automatisés et la gestion des erreurs ;
- remplacer les données d'interface actuellement statiques.

## Licence

Projet publié sous licence ISC.