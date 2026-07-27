import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Alert, Keyboard, } from 'react-native';

import WeatherCard from './components/WeatherCard';
import WeatherBackground from './components/WeatherBackground';
import SearchBox from './components/SearchBox';
import Loading from './components/Loading';
import { WeatherData } from './types/weather';
import * as Location from 'expo-location'

const API_KEY = process.env.EXPO_PUBLIC_WEATHER_API_KEY ?? "";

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
  const getCurrentLocationWeather = async () => {

    try {

      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        Alert.alert(
          "Permission denied",
          "Location permission is required"
        );
        return;
      }


      const location = await Location.getCurrentPositionAsync({});

      const { latitude, longitude } = location.coords;


      setLoading(true);


      const url =
        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`;


      const response = await fetch(url);

      const data = await response.json();


      setWeather(data);


    } catch (error) {

      Alert.alert("Unable to get location");

    }
    finally {

      setLoading(false);

    }

  }



  return (

    <>
      <WeatherBackground weather={weather} >

        <SearchBox city={city} setCity={setCity}
          getWeather={getWeather}
          getCurrentLocationWeather={getCurrentLocationWeather} />

        <Loading loading={loading} />
        {
          weather && <WeatherCard weather={weather} />
        }

        <StatusBar style="dark" />
      </WeatherBackground>
    </>
  )
}










