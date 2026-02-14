const mongoose = require('mongoose');

// définition de la ressemblance d'une tâche dans la base de données
const taskSchema = new mongoose.Schema({
    title: { 
        type: String, 
        required: true 
    },
    status: { 
        type: String, 
        enum: ['todo', 'in_progress', 'done'], // Les 3 statuts demandés 
        default: 'todo' 
    },
    createdAt: { 
        type: Date, 
        default: Date.now, 
        index: true // pour optimiser les recherches par date
    }
});

module.exports = mongoose.model('Task', taskSchema);