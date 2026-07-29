import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

type SearchBoxProps = {
  city: string;
  setCity: (text: string) => void;
  getWeather: () => void;
  getCurrentLocationWeather: () => void;
}

export default function SearchBox({ city, setCity, getWeather, getCurrentLocationWeather,
}: SearchBoxProps) {

  return (
    <View style={styles.card}>

      <Text style={styles.title}>🌤 Weatherly</Text>

      <Text style={styles.subtitle}>
        Get real-time weather updates anywhere
      </Text>

      <TextInput style={styles.input} placeholder="Search for a city..."
        placeholderTextColor="#94A3B8" value={city}
        onChangeText={setCity} autoCapitalize="words"
        autoCorrect={false} returnKeyType="search"
        onSubmitEditing={getWeather} />

      <Pressable onPress={getWeather}
        style={({ pressed }) => [
          styles.primaryButton, pressed && styles.buttonPressed]} >

        <Text style={styles.buttonText}>🔍 Search Weather</Text>

      </Pressable>

      <Pressable onPress={getCurrentLocationWeather}
        style={({ pressed }) => [
          styles.secondaryButton, pressed && styles.buttonPressed]}>

        <Text style={styles.buttonText}>📍 Current Location</Text>

      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: 26,
    padding: 24,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.35)",
    elevation: 10,
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 5,
    },
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    textAlign: "center",
    color: "#1E293B",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    textAlign: "center",
    color: "#475569",
    marginBottom: 24,
  },
  input: {
    height: 56,
    backgroundColor: "rgba(255,255,255,0.8)",
    borderRadius: 16,
    paddingHorizontal: 18,
    fontSize: 16,
    color: "#1E293B",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 18,
  },
  primaryButton: {
    height: 54,
    backgroundColor: "#2563EB",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
    elevation: 5,
  },
  secondaryButton: {
    height: 54,
    backgroundColor: "#10B981",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },
  buttonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.97 }],
  },
  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 0.4,
  },
});