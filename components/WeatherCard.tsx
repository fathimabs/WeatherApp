import { Image, StyleSheet, Text, View } from "react-native";
import { WeatherData } from "../types/weather";


type WeatherCardProp = {
    weather: WeatherData
}

export default function WeatherCard({ weather }: WeatherCardProp) {



    const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`

    const getWeatherEmoji = () => {

        switch (weather.weather[0].main) {

            case "Clear":
                return "☀️";

            case "Clouds":
                return "☁️";

            case "Rain":
                return "🌧️";

            case "Thunderstorm":
                return "⛈️";

            case "Snow":
                return "❄️";

            default:
                return "🌈";
        }
    }

    return (
        <View>
            <View style={styles.weatherCard}>

                <Image source={{ uri: iconUrl }} style={styles.weatherIcon} />
                <Text style={styles.city}>
                    City : {weather.name},{weather.sys.country}</Text>

                <Text style={styles.temp}>
                    Temperature : {weather.main.temp}°C</Text>

                <Text style={styles.info}>
                    {getWeatherEmoji()} Condition : {weather.weather[0].description}
                </Text>
                <Text style={styles.info}>
                    💧 Humidity : {weather.main.humidity}%</Text>

                <Text style={styles.info}>
                    🌬 Wind Speed : {weather.wind.speed} m/s</Text>
            </View>

        </View>
    )
}



const styles = StyleSheet.create({
    weatherCard: {
        marginTop: 25,
        backgroundColor: "#D6EEFF",
        borderRadius: 12,
        padding: 20,
        borderWidth: 1,
        borderColor: "#B3DAFF",
        elevation: 8
    },
    weatherIcon: {
        width: 120,
        height: 120,
        alignSelf: "center"
    },
    city: {
        fontSize: 28,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 10,
    },

    temp: {
        fontSize: 25,
        fontWeight: "bold",
        textAlign: "center",
        color: "#1565C0",
        marginBottom: 15,
    },

    info: {
        fontSize: 18,
        marginVertical: 5,
    },
})