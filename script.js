
const convertButton = document.querySelector(".convert-button")
const currencySelect = document.querySelector(".currency-select")

function convertValues() {

    const inputCurrencyValue = Number(
        document.querySelector(".input-currency").value
    )

    const currencyValueToConvert = document.querySelector(
        ".currency-value-to-convert"
    )

    const currencyValueConvert = document.querySelector(
        ".currency-value"
    )

    const dolarToday = 5.2
    const euroToday = 6.2

    // Valor original em reais
    currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(inputCurrencyValue)

    // Conversão para dólar
    if (currencySelect.value == "USD") {

        currencyValueConvert.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputCurrencyValue / dolarToday)

    }

    // Conversão para euro
    if (currencySelect.value == "EUR") {

        currencyValueConvert.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputCurrencyValue / euroToday)

    }

}

function changeCurrency() {

    const currencyName = document.getElementById("currency-name")
    const currencyImage = document.querySelector(".currency-img")

    if (currencySelect.value == "USD") {

        currencyName.innerHTML = "Dólar americano"
        currencyImage.src = "assets/dola.png"

    }

    if (currencySelect.value == "EUR") {

        currencyName.innerHTML = "Euro"
        currencyImage.src = "assets/euro.png"

    }

}

currencySelect.addEventListener("change", changeCurrency)

convertButton.addEventListener("click", convertValues)
