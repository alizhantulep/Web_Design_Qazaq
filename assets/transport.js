let busTrips = 0;
let metroTrips = 0;
const price = 120;
let total = 0;

const element = document.querySelector("#total");

const busCountElement = document.querySelector("#busCount");

const busButton = document.querySelector("#busPlus");
busButton.addEventListener("click", function(){
    busTrips = busTrips + 1;
    updateCalculator();
});

const busMinusButton = document.querySelector("#busMinus");
busMinusButton.addEventListener("click", function(){
    if (busTrips > 0){
        busTrips = busTrips - 1;
        updateCalculator();
    }
});

const metroPlus = document.querySelector("#metroPlus");
metroPlus.addEventListener("click", function(){
    metroTrips = metroTrips + 1;
    updateCalculator();
})

const metroMinus = document.querySelector("#metroMinus");
metroMinus.addEventListener("click", function(){
    if (metroTrips > 0){
        metroTrips = metroTrips - 1;
        updateCalculator();
    }
})

const MetroCount = document.querySelector("#metroCount");
function updateCalculator(){
    total = price * (busTrips + metroTrips);
    element.textContent = total;
    busCountElement.textContent = busTrips;
    MetroCount.textContent = metroTrips;
};

const reset = document.querySelector("#reset");
reset.addEventListener("click", function() {
    metroTrips = 0;
    busTrips = 0;
    updateCalculator();
})


updateCalculator();