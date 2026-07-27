import { View } from "react-native";
import { WeatherData } from "../types/weather";

type WeatherBackgroundProps = {
    weather: WeatherData | null,
    children: React.ReactNode
}

export default function WeatherBackground({ weather, children }: WeatherBackgroundProps) {



    const getWeatherBackground = () => {

        if (!weather) {
            return "#f5f5f5"
        }
        const condition = weather.weather[0]?.main;

        switch (condition) {

            case "Clear":
                return "#87CEEB";
            // ☀️ Sky blue sunny day

            case "Clouds":
                return "#B8C6DB";
            // ☁️ Cloudy gray-blue

            case "Rain":
            case "Drizzle":
                return "#5B86E5";
            // 🌧 Deep rainy blue

            case "Thunderstorm":
                return "#4B3F72";
            // ⛈ Dark purple storm

            case "Snow":
                return "#DDEEFF";
            // ❄️ Snow white-blue

            case "Mist":
            case "Fog":
            case "Haze":
                return "#C9D6DF";
            // 🌫 Fog gray

            default:
                return "#F1F5F9";
        }
    }

    return (
        <View
            style={{
                flex: 1,
                backgroundColor: getWeatherBackground(),
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            {children}
        </View>
    )
}