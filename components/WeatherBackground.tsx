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
        const condition = weather.weather[0].main;

        switch (condition) {
            case "Clear":
                return "#FFD54F"; // sunny yellow

            case "Clouds":
                return "#90CAF9"; // cloudy blue

            case "Rain":
            case "Drizzle":
                return "#64B5F6"; // rain blue

            case "Thunderstorm":
                return "#9575CD"; // purple

            case "Snow":
                return "#E3F2FD"; // snow

            default:
                return "#f5f5f5";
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