import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Alert, Keyboard, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import * as Location from 'expo-location'

import WeatherCard from './components/WeatherCard';
import WeatherBackground from './components/WeatherBackground';
import SearchBox from './components/SearchBox';
import Loading from './components/Loading';
import { WeatherData, ForecastItem } from './types/weather';
import ForcastCard from './components/ForcastCard';

const API_KEY = process.env.EXPO_PUBLIC_WEATHER_API_KEY ?? "";


export default function App() {

  const [city, setCity] = useState("")
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(false)
  const [forecast, setForcast] = useState<ForecastItem[]>([])


  const getWeather = async () => {

    if (city.trim() === "") {
      Alert.alert("Please enter the city")
      return
    }

    try {
      Keyboard.dismiss()

      setLoading(true)
      setWeather(null)
      setForcast([])

      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

      const response = await fetch(url)
      const data = await response.json()

      if (data.cod !== 200) {
        Alert.alert("Error", data.message)
        setWeather(null)
        setCity("")
        return

      }
      setWeather(data)

      await getForecast(city)

      setCity("")

    }

    catch (error) {
      Alert.alert("Something went wrong")
    }
    finally {
      setLoading(false)
    }


  }
  const getCurrentLocationWeather = async () => {

    try {
      setLoading(true)
      setWeather(null)
      setForcast([])

      const { status } = await Location.requestForegroundPermissionsAsync()

      if (status !== "granted") {
        Alert.alert("Permission denied", "Location permission is required")
        return;
      }

      const location = await Location.getCurrentPositionAsync({})

      const { latitude, longitude } = location.coords

      setLoading(true);

      const url =
        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`;

      const response = await fetch(url)

      const data = await response.json()

      setWeather(data);
      await getForecast(data.name)

    } catch (error) {

      Alert.alert("Unable to get location");

    }
    finally {

      setLoading(false);

    }

  }

  const getForecast = async (city: string) => {

    try {

      const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;

      const response = await fetch(url)

      const data: { list: ForecastItem[] } = await response.json()
      // console.log(data.list);
      const dailyForecast = data.list.filter((item: ForecastItem) => {
        return item.dt_txt.includes("12:00:00")
      })
      // console.log(dailyForecast);

      setForcast(dailyForecast)

    }
    catch (error) {
      Alert.alert("Forecast Error")
    }
  }

  return (

    <>
      <WeatherBackground weather={weather} >

        <SafeAreaView style={styles.safeArea} >

          <ScrollView contentContainerStyle={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled">

            <View style={styles.content}>

              <SearchBox city={city} setCity={setCity}
                getWeather={getWeather}
                getCurrentLocationWeather={getCurrentLocationWeather} />

              <Loading loading={loading} />
              {weather && <WeatherCard weather={weather} />}

              {forecast.length > 0 && <ForcastCard forecast={forecast} />}

            </View>

          </ScrollView>

          <StatusBar style="dark" />

        </SafeAreaView>
      </WeatherBackground>
    </>
  )
}


const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },

  scrollContainer: {
    flexGrow: 1,
    paddingVertical: 35,
    paddingHorizontal: 18,
  },

  content: {
    alignItems: "center",
    gap: 22,
  },
});








