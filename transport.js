
document.getElementById("transportForm").addEventListener("submit", function (event) {
  event.preventDefault();
  let vehicleType = document.getElementById("vehicleType").value;

  let engineSize = parseFloat(document.getElementById("engineSize").value);
  let cylinders = parseInt(document.getElementById("cylinders").value);
  let fuelCity = parseFloat(document.getElementById("fuelCity").value);
  let fuelHwy = parseFloat(document.getElementById("fuelHwy").value);
  let fuelComb = parseFloat(document.getElementById("fuelComb").value);

  
  let predicted = (engineSize * 40) + (cylinders * 8) + (fuelCity * 5) + (fuelHwy * 3) + (fuelComb * 6);

  predicted = Math.round(predicted);

  document.getElementById("predictedCo2").innerText = predicted + " kg";

 let total = predicted ;

let statusCard = document.getElementById("statusCard");
let statusText = document.getElementById("emissionStatus");
let tipsList = document.getElementById("tipsList");
tipsList.innerHTML = ""; // Clear previous tips

if (total < 300) {
  statusText.innerText = "Low 🟢 Safe";
  statusCard.className = "status-card low";
  tipsList.innerHTML +="<li>Great job! Your vehicle's emissions are low. </li>";
   tipsList.innerHTML +="<li>Maintain your vehicle regularly. </li>";
   tipsList.innerHTML +="<li>Use public transport sometimes. </li>";
} 
else if (total >= 300 && total < 1000) {
  statusText.innerText = "Medium 🟡 Warning";
  statusCard.className = "status-card medium";
  tipsList.innerHTML +="<li>Your vehicle's emissions are moderate. </li>";
  tipsList.innerHTML +="<li>Maintain correct tyre pressure. </li>";
  tipsList.innerHTML +="<li>Avoid sudden acceleration. </li>";
} 
else {
  statusText.innerText = "High 🔴 Danger";
  statusCard.className = "status-card high";
  tipsList.innerHTML +="<li>Your vehicle's emissions are high. </li>";
  tipsList.innerHTML +="<li>Switch to a more eco-friendly option.. </li>";

}


});