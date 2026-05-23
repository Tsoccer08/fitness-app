import { useState } from 'react';
import {
    Button,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

type Goal = {
  id: number;
  text: string;
  completed: boolean;
  locked: boolean;
};

export default function GoalsScreen() {
  const [input, setInput] = useState('');

  const [goals, setGoals] = useState<Goal[]>([
    { id: 1, text: 'Drink 8 cups of water daily', completed: false, locked: true },
    { id: 2, text: 'Complete 1-2 workouts daily', completed: false, locked: true },
    { id: 3, text: 'Walk 10,000 steps per day', completed: false, locked: true },
    { id: 4, text: 'Stretch after workouts', completed: false, locked: true },
  ]);

  const addGoal = () => {
    if (input.trim() === '') return;

    setGoals([
      ...goals,
      {
        id: Date.now(),
        text: input,
        completed: false,
        locked: false,
      },
    ]);

    setInput('');
  };

  const toggleGoal = (id: number) => {
    setGoals(
      goals.map((g) =>
        g.id === id ? { ...g, completed: !g.completed } : g
      )
    );
  };

  const deleteGoal = (id: number) => {
    setGoals(goals.filter((g) => g.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Fitness Goals</Text>

      <TextInput
        style={styles.input}
        placeholder="Add a new goal..."
        value={input}
        onChangeText={setInput}
      />

      <Button title="Add Goal" onPress={addGoal} />

      {/* SCROLL AREA */}
      <ScrollView style={styles.list}>
        {goals.map((goal) => (
          <View key={goal.id} style={styles.card}>
            <TouchableOpacity onPress={() => toggleGoal(goal.id)}>
              <Text style={styles.check}>
                {goal.completed ? '☑' : '☐'}
              </Text>
            </TouchableOpacity>

            <Text
              style={[
                styles.text,
                goal.completed && styles.completed,
              ]}
            >
              {goal.text}
            </Text>

            {!goal.locked && (
              <TouchableOpacity onPress={() => deleteGoal(goal.id)}>
                <Text style={styles.delete}>✕</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
    paddingTop: 60,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },

  list: {
    marginTop: 20,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: '#f9f9f9',
  },

  check: {
    fontSize: 20,
    marginRight: 10,
  },

  text: {
    flex: 1,
    fontSize: 16,
  },

  completed: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },

  delete: {
    fontSize: 18,
    color: 'red',
    marginLeft: 10,
  },
});