import { Image, StyleSheet, Text, View } from "react-native";
import { WeatherData } from "../types/weather";

type WeatherCardProps = {
  weather: WeatherData;
};

export default function WeatherCard({ weather }: WeatherCardProps) {

  const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`;

  const description = weather.weather[0].description.split(" ")
    .map(word => word[0].toUpperCase() + word.slice(1)).join(" ");

  const getEmoji = () => {
    switch (weather.weather[0].main) {
      case "Clear":
        return "☀️"
      case "Clouds":
        return "☁️"
      case "Rain":
        return "🌧️"
      case "Thunderstorm":
        return "⛈️"
      case "Snow":
        return "❄️"
      case "Mist":
      case "Fog":
        return "🌫️"
      default:
        return "🌈"
    }
  }

  return (
    <View style={styles.card}>

      <Image source={{ uri: iconUrl }} style={styles.icon} />

      <Text style={styles.city}>
        {weather.name}, {weather.sys.country}
      </Text>

      <Text style={styles.temp}>
        {Math.round(weather.main.temp)}°
      </Text>

      <Text style={styles.condition}>
        {getEmoji()} {description}
      </Text>

      <View style={styles.line} />

      <View style={styles.row}>

        <View style={styles.box}>

          <Text style={styles.boxIcon}>💧</Text>
          <Text style={styles.boxTitle}>
            Humidity
          </Text>

          <Text style={styles.boxValue}>
            {weather.main.humidity}%
          </Text>
        </View>

        <View style={styles.box}>
          <Text style={styles.boxIcon}>🌬️</Text>

          <Text style={styles.boxTitle}>
            Wind
          </Text>

          <Text style={styles.boxValue}>
            {weather.wind.speed} m/s
          </Text>
        </View>

      </View>

    </View>
  )
}

const styles = StyleSheet.create({

  card: {
    width: "92%",
    alignSelf: "center",
    marginTop: 25,
    paddingVertical: 28,
    paddingHorizontal: 22,
    borderRadius: 30,
    backgroundColor: "rgba(255,255,255,0.28)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.35)",
    elevation: 12,
  },
  icon: {
    width: 150,
    height: 150,
    alignSelf: "center",
    marginBottom: -10,
  },
  city: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    color: "#1F2937",
  },
  temp: {
    fontSize: 68,
    fontWeight: "bold",
    textAlign: "center",
    color: "#0F172A",
    marginTop: 6,
  },
  condition: {
    fontSize: 20,
    textAlign: "center",
    color: "#374151",
    marginTop: 5,
  },
  line: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.35)",
    marginVertical: 25,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 15,
  },
  box: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.22)",
    borderRadius: 18,
    paddingVertical: 18,
    alignItems: "center",
  },
  boxIcon: {
    fontSize: 28,
  },
  boxTitle: {
    marginTop: 8,
    fontSize: 14,
    color: "#4B5563",
  },
  boxValue: {
    marginTop: 6,
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
  },

});