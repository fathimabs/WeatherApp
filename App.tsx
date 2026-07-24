import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Alert, Image, Keyboard, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

const API_KEY = "65a66e91f5979f19785a7df622ebc066"

export default function App() {
  const [city, setCity] = useState("")
  const [weather, setWeather] = useState<any>(null)



  const getWeather = async () => {




    if (city.trim() === "") {
      Alert.alert("Please enter the city")
      return
    }

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;



      const response = await fetch(url)
      const data = await response.json()
      // console.log(data);
      Keyboard.dismiss()

      if (data.cod !== 200) {
        Alert.alert("Error", data.message);
        setWeather(null)
        setCity("")
        return

      }
      setWeather(data)
      setCity("")

    }

    catch (error) {
      Alert.alert("Something went wrong")
    }


  }
  const iconUrl = weather
    ? `https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`
    : "";

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Weather App</Text>

        <Text style={styles.label}>Enter City</Text>

        <TextInput style={styles.input} placeholder='Search City...'
          value={city} onChangeText={setCity} autoCapitalize='none' autoCorrect={false}
          returnKeyType='search' onSubmitEditing={getWeather} />

        <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]} onPress={getWeather}>

          <Text style={styles.btnText}>
            Get Weather
          </Text>
        </Pressable>

        {weather && (
          <View style={styles.weatherCard}>

            <Image source={{ uri: iconUrl }} style={styles.weatherIcon} />
            <Text style={styles.city}>
              City : {weather.name},{weather.sys.country}</Text>

            <Text style={styles.temp}>
              Temperature : {weather.main.temp}°C</Text>

            <Text style={styles.info}>
              ☁️ Condition : {weather.weather[0].description}</Text>

            <Text style={styles.info}>
              💧 Humidity : {weather.main.humidity}%</Text>

            <Text style={styles.info}>
              🌬 Wind Speed : {weather.wind.speed} m/s</Text>
          </View>
        )}
      </View>
      <StatusBar style="dark" />
    </View>
  );
}









const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: 340,
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    elevation: 10,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 25,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: "500",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    height: 45,
    paddingHorizontal: 10,
    marginBottom: 15,
  },
  button: {
    backgroundColor: "#2196F3",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    width: "100%",
    elevation: 5
  },
  buttonPressed: {
    backgroundColor: "#1370cd",
    transform: [{ scale: 0.97 }],
    elevation: 2,
  },

  btnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16
  },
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
});
