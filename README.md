# Test Technique Mately - Gestionnaire de Tâches Collaboratif

Ce projet est ma proposition pour le test technique Mately. Il s'agit d'une application full-stack (React Native / Node.js) permettant de simuler et d'afficher en temps réel la création de tâches collaboratives.

## 🚀 Fonctionnalités implémentées

- **Backend (Node.js/Express/MongoDB) :** - API REST avec filtrage par date (`afterDate`) pour optimiser la bande passante.
  - Indexation MongoDB sur le champ `createdAt` pour des requêtes ultra-rapides.
  - Endpoint de simulation asynchrone générant 10 tâches espacées de 5 secondes.
- **Frontend (React Native/Expo) :**
  - Polling intelligent (toutes les 5s) : l'application ne récupère que les *nouvelles* tâches grâce à un `useRef` stockant la date de la dernière tâche récupérée (aucun fetch redondant).
  - Utilisation de `FlatList` pour des performances optimales.
  - **Bonus réalisés :** Coloration visuelle selon le statut de la tâche (todo = gris, in_progress = bleu, done = vert) et ajout dynamique en haut de liste sans rechargement complet.

## 🛠️ Architecture & Conception

L'architecture sépare clairement la logique de données et l'interface :
- Les appels API sont isolés dans un service dédié (`src/services/api.js`).
- Les composants visuels sont modularisés (`src/components/TaskItem.js`).

### Diagramme de conception (UML) :
![Diagramme de classes](./conception.png)

## 💻 Instructions d'installation

### 1. Lancer le Backend
\`\`\`bash
cd mately-backend
npm install
npm run dev
\`\`\`

### 2. Lancer le Frontend
Ouvrez un nouveau terminal :
\`\`\`bash
cd mately-frontend
npm install
npx expo start
\`\`\`
Appuyez sur `w` pour ouvrir la vue web ou scannez le QR code avec l'application Expo Go sur votre mobile.