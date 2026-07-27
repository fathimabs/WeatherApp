import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

type SearchBoxProp = {
    city: string,
    setCity: (text: string) => void;
    getWeather: () => void;
    getCurrentLocationWeather: () => void
}

export default function SearchBox({ city, setCity, getWeather, getCurrentLocationWeather }: SearchBoxProp) {
    return (

        <View style={styles.card}>

            <Text style={styles.title}>Weather App</Text>

            <Text style={styles.label}>Enter City</Text>

            <TextInput style={styles.input}
                placeholder='Search City...'
                value={city}
                onChangeText={setCity}
                autoCapitalize='none'
                autoCorrect={false}
                returnKeyType='search'
                onSubmitEditing={getWeather} />

            <Pressable style={({ pressed }) => [styles.button,
            pressed && styles.buttonPressed]}
                onPress={getWeather}>

                <Text style={styles.btnText}>
                    Get Weather
                </Text>
            </Pressable>
            <Pressable
                style={styles.locationButton}
                onPress={getCurrentLocationWeather}
            >

                <Text style={styles.btnText}>
                    📍 Use Current Location
                </Text>

            </Pressable>

        </View>

    )
}

const styles = StyleSheet.create({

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
    locationButton: {
        backgroundColor: "#4CAF50",
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: "center",
        width: "100%",
        marginTop: 10,
        elevation: 5,
    },

})