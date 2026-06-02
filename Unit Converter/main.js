const userInput = document.getElementById("value-input")
const convertBtn = document.getElementById("convert-btn")
const meterAndFeet = document.getElementById("meterAndFeet")
const literAndGallon = document.getElementById("literAndGallon")
const kiloAndPound = document.getElementById("kiloAndPound")



convertBtn.addEventListener("click", function() {
    const inputValue = Number(userInput.value);
    if (userInput.value === "" || userInput === 0) {
        return
    } 
    const meterToFeet = (inputValue) * 3.281
    const feetToMeter = (inputValue) / 3.281
    meterAndFeet.textContent = `${inputValue.toFixed(3)} meters = ${meterToFeet.toFixed(3)} feet | ${inputValue.toFixed(3)} feet = ${feetToMeter.toFixed(3)} meters`

    const literToGallon = (inputValue) * 0.264
    const gallonToLiter = (inputValue) * 3.785
    literAndGallon.textContent = `${inputValue.toFixed(3)} liters = ${literToGallon.toFixed(3)} gallons | ${inputValue.toFixed(3)} gallons = ${gallonToLiter.toFixed(3)} liters`

    const kiloToPound = (inputValue) * 2.205
    const poundToKilo = (inputValue) / 2.205
    kiloAndPound.textContent = `${inputValue.toFixed(3)} kilos = ${kiloToPound.toFixed(3)} pounds | ${inputValue.toFixed(3)} pounds = ${poundToKilo.toFixed(3)} kilos`

    userInput.value = ""
})