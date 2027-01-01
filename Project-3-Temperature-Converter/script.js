
const temperatureInput = document.getElementById("temperature");
const unitInput = document.getElementById("unit");
const convertBtn = document.getElementById("convertBtn");

const error = document.getElementById("error");
const celsiusResult = document.getElementById("celsius");
const fahrenheitResult = document.getElementById("fahrenheit");
const kelvinResult = document.getElementById("kelvin");

convertBtn.addEventListener("click", function () {

    const value = temperatureInput.value.trim();
    const unit = unitInput.value;

    error.textContent = "";

    celsiusResult.textContent = "";
    fahrenheitResult.textContent = "";
    kelvinResult.textContent = "";
    if (value === "") {
        error.textContent = "Please enter a temperature.";
        return;
    }

    const temperature = Number(value);

    if (!Number.isFinite(temperature)) {
        error.textContent = "Please enter a valid number.";
        return;
    }

    let celsius;

    if (unit === "C") {
        celsius = temperature;
    } else if (unit === "F") {
        celsius = (temperature - 32) * 5 / 9;
    } else {
        celsius = temperature - 273.15;
    }

    if (celsius < -273.15) {
        error.textContent =
            "Temperature cannot be below absolute zero!";
        return;
    }

    const fahrenheit = (celsius * 9 / 5) + 32;
    const kelvin = celsius + 273.15;

    celsiusResult.textContent =
        "Celsius: " + celsius.toFixed(2) + " °C";

    fahrenheitResult.textContent =
        "Fahrenheit: " + fahrenheit.toFixed(2) + " °F";

    kelvinResult.textContent =
        "Kelvin: " + kelvin.toFixed(2) + " K";
});
