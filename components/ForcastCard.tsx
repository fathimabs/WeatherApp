import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { ForecastItem } from "../types/weather";

type ForecastProp = {
  forecast: ForecastItem[];
};

export default function ForecastCard({ forecast }: ForecastProp) {

  return (
    <View style={styles.wrapper}>

      <Text style={styles.title}>5-Day Forecast</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer} >

        {forecast.map((item, index) => {
          const date = new Date(item.dt_txt)

          const day = date.toLocaleDateString("en-US", { weekday: "short" })

          const dateText = date.toLocaleDateString("en-US", {
            day: "numeric",
            month: "short"
          })

          return (

            <View key={index} style={styles.card}>

              <Text style={styles.day}>{day}</Text>

              <Text style={styles.date}>{dateText}</Text>

              <Image source={{
                uri: `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`,
              }} style={styles.icon} />

              <Text style={styles.temp}>
                {Math.round(item.main.temp)}°
              </Text>

              <Text style={styles.condition}>
                {item.weather[0].main}
              </Text>
            </View>
          )
        })}
      </ScrollView>
    </View>
  );
}


const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    marginTop: 30,
    marginBottom: 35,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1E293B",
    paddingHorizontal: 18,
    marginBottom: 16,
  },
  scrollContainer: {
    paddingHorizontal: 10,
    // paddingBottom: 5,
  },
  card: {
    width: 180,
    height: 200,
    marginRight: 14,
    borderRadius: 24,
    justifyContent: "space-evenly",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.25)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.45)",
    elevation: 8
  },
  day: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1E293B",
    
  },
  date: {
    fontSize: 13,
    color: "#64748B",
    marginTop: -12,
  },
  icon: {
    width: 72,
    height: 72,
    resizeMode: "contain",
  },
  temp: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#1565C0",
  },
  condition: {
    fontSize: 15,
    fontWeight: "600",
    color: "#475569",
    textAlign: "center",
    margin:5
  },
})

