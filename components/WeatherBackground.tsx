import { StyleSheet, View } from "react-native";
import { WeatherData } from "../types/weather";

type WeatherBackgroundProps = {
  weather: WeatherData | null;
  children: React.ReactNode;
};

export default function WeatherBackground({ weather, children }: WeatherBackgroundProps) {

  const getWeatherBackground = () => {

    if (!weather) {
      return "#EEF4FF"
    }
    switch (weather.weather[0].main) {
      case "Clear":
        return "#8ED6FF"

      case "Clouds":
        return "#C7D2E3"

      case "Rain":
        return "#5B7FFF"

      case "Drizzle":
        return "#6D9EEB"

      case "Thunderstorm":
        return "#4B4E6D"

      case "Snow":
        return "#F5FAFF"
      case "Mist":
      case "Fog":
      case "Haze":
        return "#D7DEE8"

      default:
        return "#EEF4FF"
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: getWeatherBackground() }]} >

      <View style={styles.content}>

        {children}

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 18,
    paddingVertical: 20,
  },
});