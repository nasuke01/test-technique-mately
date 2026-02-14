require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Task = require('./models/task'); 

const app = express();
app.use(cors()); // Autorise l'application mobile à discuter avec ce serveur
app.use(express.json());

// --- 1. CONNEXION À LA BASE DE DONNÉES ---
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ Connecté à MongoDB"))
    .catch((err) => console.error("❌ Erreur de connexion MongoDB:", err));

// --- 2. ENDPOINT : GET /tasks ---
// Récupère les tâches créées après une certaine date (max 20)
app.get('/tasks', async (req, res) => {
    try {
        const afterDate = req.query.after;
        let query = {};
        
        // Si le mobile envoie une date, on filtre.
        if (afterDate) {
            query = { createdAt: { $gt: new Date(afterDate) } };
        }
        
        // On cherche, on trie de la plus ancienne à la plus récente, et on limite à 20
        const tasks = await Task.find(query).sort({ createdAt: 1 }).limit(20);
        res.status(200).json(tasks);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erreur serveur" });
    }
});

// --- 3. ENDPOINT : POST /simulate ---
// Simule la création de 10 tâches espacées de 5 secondes
app.post('/simulate', (req, res) => {
    // On répond immédiatement au mobile pour ne pas bloquer l'écran (Asynchrone)
    res.status(202).json({ message: "Simulation lancée en arrière-plan" });

    const runSimulation = async () => {
        const statuses = ["todo", "in_progress", "done"];
        for (let i = 1; i <= 10; i++) {
            await new Promise(resolve => setTimeout(resolve, 5000)); // Attente de 5s
            
            const newTask = new Task({
                title: `Tâche collaborative ${i} - ID:${Math.floor(Math.random() * 1000)}`,
                status: statuses[Math.floor(Math.random() * statuses.length)]
            });
            await newTask.save();
            console.log(`[Simulation] Nouvelle tâche ajoutée : ${newTask.title}`);
        }
    };

    runSimulation();
});

// --- 4. DÉMARRAGE DU SERVEUR ---
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Serveur backend démarré sur le port ${PORT}`);
});