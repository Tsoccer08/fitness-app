import { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';

export default function HomeScreen() {
  const [cardioCount, setCardioCount] = useState(0);
  const [strengthCount, setStrengthCount] = useState(0);
  const [hiitCount, setHiitCount] = useState(0);
  const [yogaCount, setYogaCount] = useState(0);

  const [message, setMessage] = useState('Select a workout to begin');

  const recommend = (type: string) => {
    if (type === 'cardio') return 'Try strength or yoga for balance.';
    if (type === 'strength') return 'Try cardio or yoga next.';
    if (type === 'hiit') return 'High intensity — consider recovery or yoga.';
    return 'Great recovery — try cardio or strength next.';
  };

  const doWorkout = (type: string) => {
    if (type === 'cardio') {
      const c = cardioCount + 1;
      setCardioCount(c);
      setMessage(`Cardio completed (${c}x). ${recommend('cardio')}`);
    }

    if (type === 'strength') {
      const s = strengthCount + 1;
      setStrengthCount(s);
      setMessage(`Strength completed (${s}x). ${recommend('strength')}`);
    }

    if (type === 'hiit') {
      const h = hiitCount + 1;
      setHiitCount(h);
      setMessage(`HIIT completed (${h}x). ${recommend('hiit')}`);
    }

    if (type === 'yoga') {
      const y = yogaCount + 1;
      setYogaCount(y);
      setMessage(`Yoga completed (${y}x). ${recommend('yoga')}`);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Health & Fitness App</Text>

      <Image
        source={{
          uri: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438',
        }}
        style={styles.image}
      />

      <Text style={styles.section}>Workouts</Text>

      {/* CARDIO */}
      <View style={styles.card}>
        <Text style={styles.text}>🏃 Cardio - Completed: {cardioCount}</Text>
        <Text style={styles.desc}>
          20–30 min walk or run to improve endurance and heart health.
        </Text>
        <TouchableOpacity style={styles.button} onPress={() => doWorkout('cardio')}>
          <Text style={styles.buttonText}>Do Cardio</Text>
        </TouchableOpacity>
      </View>

      {/* STRENGTH */}
      <View style={styles.card}>
        <Text style={styles.text}>💪 Strength - Completed: {strengthCount}</Text>
        <Text style={styles.desc}>
          3 sets of pushups (10–15), squats (15), and situps (15).
        </Text>
        <TouchableOpacity style={styles.button} onPress={() => doWorkout('strength')}>
          <Text style={styles.buttonText}>Do Strength</Text>
        </TouchableOpacity>
      </View>

      {/* HIIT */}
      <View style={styles.card}>
        <Text style={styles.text}>⚡ HIIT - Completed: {hiitCount}</Text>
        <Text style={styles.desc}>
          30 sec burpees, 30 sec rest, repeat for 10–15 minutes.
        </Text>
        <TouchableOpacity style={styles.button} onPress={() => doWorkout('hiit')}>
          <Text style={styles.buttonText}>Do HIIT</Text>
        </TouchableOpacity>
      </View>

      {/* YOGA */}
      <View style={styles.card}>
        <Text style={styles.text}>🧘 Yoga - Completed: {yogaCount}</Text>
        <Text style={styles.desc}>
          Stretching routine focusing on flexibility and recovery (10–20 min).
        </Text>
        <TouchableOpacity style={styles.button} onPress={() => doWorkout('yoga')}>
          <Text style={styles.buttonText}>Do Yoga</Text>
        </TouchableOpacity>
      </View>

      {/* MESSAGE */}
      <Text style={styles.message}>{message}</Text>

      {/* SPACING AT BOTTOM */}
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: 'white',
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },

  image: {
    width: '100%',
    height: 180,
    borderRadius: 10,
    marginBottom: 15,
  },

  section: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  card: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: '#f9f9f9',
  },

  text: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },

  desc: {
    fontSize: 14,
    marginBottom: 8,
    color: '#444',
  },

  button: {
    backgroundColor: '#2e7dff',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },

  message: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});