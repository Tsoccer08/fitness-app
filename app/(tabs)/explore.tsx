import { View, Text, StyleSheet } from 'react-native';

export default function ExploreScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Fitness Tips</Text>

      <View style={styles.card}>
        <Text style={styles.text}>💧 Drink water before, during, and after workouts</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.text}>🔥 Warm up for 5–10 minutes to prevent injury</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.text}>💪 Alternate muscle groups (don’t train same muscles daily)</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.text}>😴 Get 7–8 hours of sleep for proper recovery</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.text}>🏃 Start with light cardio before heavy exercise</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.text}>🥗 Eat balanced meals with protein, carbs, and healthy fats</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.text}>📈 Increase workout intensity gradually over time</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.text}>🧘 Stretch after workouts to improve flexibility and recovery</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
    justifyContent: 'center',
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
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
  },
});