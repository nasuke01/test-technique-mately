import React, { useState, useEffect, useCallback, useRef } from 'react';
import { SafeAreaView, View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import TaskItem from '../../src/components/TaskItem';
import { fetchTasks, simulateTasks } from '../../src/services/api';

export default function App() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // On utilise useRef pour stocker la date du dernier fetch.
  // Cela évite les bugs de "stale closure" (données fantômes) avec le setInterval.
  const lastFetchDateRef = useRef<any>(null);

  // 1. Fonction pour récupérer uniquement les NOUVELLES tâches
  const fetchLatestTasks = useCallback(async () => {
    try {
      // On n'appelle l'API qu'à partir de la dernière date connue (pas de fetch redondant)
      const newTasks = await fetchTasks(lastFetchDateRef.current);

      if (newTasks && newTasks.length > 0) {
        // On met à jour notre date de référence avec la date de la tâche la plus récente
        lastFetchDateRef.current = newTasks[newTasks.length - 1].createdAt;

        // On met à jour l'état en ajoutant les nouvelles tâches en HAUT de la liste
        setTasks(prevTasks => {
          // Sécurité : on filtre pour éviter d'éventuels doublons d'ID
          const existingIds = new Set(prevTasks.map((t: any) => t._id));
          const uniqueNewTasks = newTasks.filter((t: any) => !existingIds.has(t._id));
          
          return [...uniqueNewTasks, ...prevTasks];
        });
      }
    } catch (error) {
      console.error("Erreur lors du polling :", error);
    }
  }, []);

  // 2. Initialisation au premier chargement de l'application
  useEffect(() => {
    const init = async () => {
      await fetchLatestTasks();
      setLoading(false);
    };
    init();
  }, [fetchLatestTasks]);

  // 3. Le "Polling" : Mise à jour automatique toutes les 5 secondes
  useEffect(() => {
    const intervalId = setInterval(() => {
      fetchLatestTasks();
    }, 5000);

    // Nettoyage de l'intervalle quand le composant est détruit 
    return () => clearInterval(intervalId);
  }, [fetchLatestTasks]);

  // 4. Action du bouton : Lancement de la simulation
  const handleSimulate = async () => {
    await simulateTasks();
    alert("Simulation lancée ! 10 tâches vont apparaître progressivement toutes les 5 secondes.");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mately Tasks</Text>
        <TouchableOpacity style={styles.button} onPress={handleSimulate}>
          <Text style={styles.buttonText}>+ Simuler Ajouts</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#f1c40f" style={styles.loader} />
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item._id.toString()}
          renderItem={({ item }) => <TaskItem task={item} />}
          contentContainerStyle={styles.listContainer}
          // Indique à React Native de ne pas tout recharger quand on ajoute un élément
          initialNumToRender={10} 
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#2c3e50',
    paddingTop: 40, // Pour éviter l'encoche sur les téléphones
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
  button: {
    backgroundColor: '#f1c40f',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 8,
  },
  buttonText: {
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContainer: {
    paddingBottom: 20,
  }
});