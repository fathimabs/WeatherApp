import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Alert, Keyboard, } from 'react-native';

import WeatherCard from './components/WeatherCard';
import WeatherBackground from './components/WeatherBackground';
import SearchBox from './components/SearchBox';
import Loading from './components/Loading';
import { WeatherData } from './types/weather';

const API_KEY = process.env.API_KEY

export default function App() {

  const [city, setCity] = useState("")
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(false)


  const getWeather = async () => {

    if (city.trim() === "") {
      Alert.alert("Please enter the city")
      return
    }

    try {

      setLoading(true)
      setWeather(null)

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
    finally {
      setLoading(false)
    }
  }


  return (

    <>
      <WeatherBackground weather={weather} >

        <SearchBox city={city} setCity={setCity}
          getWeather={getWeather} />

        <Loading loading={loading} />
        {
          weather && <WeatherCard weather={weather} />
        }

        <StatusBar style="dark" />
      </WeatherBackground>
    </>
  )
}










