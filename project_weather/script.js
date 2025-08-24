
    const apiKey = "f38be7b0851d73927f5072ef70f4a03e";
        const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

        const searchBox = document.querySelector(".search input");
        const searchBtn = document.querySelector(".search button");

        async function checkWeather(city) {
            try {
                const response = await fetch(`${apiUrl}${city}&appid=${apiKey}`);
                const data = await response.json();

                console.log(data); // Optional: Check what data looks like

                // Selecting DOM elements
                let temp = document.querySelector(".temp");
                let cityElement = document.querySelector(".city");
                let humidity = document.querySelector(".humidity");
                let wind = document.querySelector(".wind");

                // Inserting data into the page
                cityElement.innerHTML = `${data.name}`;
                temp.innerHTML = `${data.main.temp} °C`;
                humidity.innerHTML = `${data.main.humidity}%`;
                wind.innerHTML = `${data.wind.speed} m/s`;

            } catch (error) {
                console.error("Error fetching weather data:", error);
            }
        }

        searchBtn.addEventListener("click", () => {
            let city = searchBox.value;
            checkWeather(city);
        });

