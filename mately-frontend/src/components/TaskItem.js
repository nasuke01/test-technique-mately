import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const TaskItem = ({ task }) => {
    // Couleur dynamique selon le statut (todo = gris, in_progress = bleu, done = vert)
    const getStatusColor = (status) => {
        switch (status) {
            case 'in_progress': return '#3498db'; // Bleu
            case 'done': return '#2ecc71'; // Vert
            case 'todo': 
            default: return '#95a5a6'; // Gris
        }
    };

    return (
        <View style={[styles.card, { borderLeftColor: getStatusColor(task.status) }]}>
            <Text style={styles.title}>{task.title}</Text>
            <Text style={styles.status}>Statut: {task.status}</Text>
            <Text style={styles.date}>
                {new Date(task.createdAt).toLocaleTimeString()}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        padding: 15,
        marginVertical: 8,
        marginHorizontal: 16,
        borderRadius: 8,
        borderLeftWidth: 5, // Bordure colorée à gauche
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    status: {
        fontSize: 14,
        color: '#666',
        marginTop: 4,
    },
    date: {
        fontSize: 12,
        color: '#aaa',
        marginTop: 8,
        textAlign: 'right',
    }
});

export default TaskItem;