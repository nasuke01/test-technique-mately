import axios from 'axios';

const API_URL = 'http://localhost:3000'; 

// Récupère uniquement les tâches créées apres une certaine date
export const fetchTasks = async (afterDate = null) => {
    try {
        let url = `${API_URL}/tasks`;
        if (afterDate) {
            url += `?after=${afterDate}`;
        }
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        console.error("Erreur API fetchTasks:", error);
        return []; // On retourne un tableau vide en cas d'erreur pour ne pas faire crasher l'app
    }
};

// Lance le simulateur du backend
export const simulateTasks = async () => {
    try {
        const response = await axios.post(`${API_URL}/simulate`);
        return response.data;
    } catch (error) {
        console.error("Erreur API simulateTasks:", error);
    }
};