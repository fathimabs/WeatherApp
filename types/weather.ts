export interface WeatherData {

    name: string;

    sys: {
        country: string;
    };

    main: {
        temp: number;
        humidity: number;
    };

    weather: [
        {
            main: string;
            description: string;
            icon: string;
        }
    ];

    wind: {
        speed: number;
    };
}