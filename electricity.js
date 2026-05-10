document.getElementById("electricityForm").addEventListener("submit", function(event) {
  event.preventDefault();

  let units = parseFloat(document.getElementById("units").value);

  // India average emission factor (approx)
  let emissionFactor = 0.82;

  let totalCo2 = units * emissionFactor;
  totalCo2 = Math.round(totalCo2);

  document.getElementById("electricityCo2").innerText = totalCo2 + " kg";

  // Status + Tips
  let statusCard = document.getElementById("energyStatusCard");
  let statusText = document.getElementById("energyStatus");
  let tipsBox = document.getElementById("energyTips");

  tipsBox.innerHTML = "";

  if (totalCo2 < 50) {
    statusText.innerText = "Low 🟢 Safe";
    statusCard.className = "status-card low";

    tipsBox.innerHTML += "<li>Great! Your electricity usage is low.</li>";
    tipsBox.innerHTML += "<li>Continue using LED lights.</li>";
    tipsBox.innerHTML += "<li>Switch off unused appliances.</li>";
  }
  else if (totalCo2 >= 50 && totalCo2 < 150) {
    statusText.innerText = "Medium 🟡 Warning";
    statusCard.className = "status-card medium";

    tipsBox.innerHTML += "<li>Try reducing AC usage.</li>";
    tipsBox.innerHTML += "<li>Use energy efficient appliances.</li>";
    tipsBox.innerHTML += "<li>Turn off lights when not needed.</li>";
  }
  else {
    statusText.innerText = "High 🔴 Danger";
    statusCard.className = "status-card high";

    tipsBox.innerHTML += "<li>Your electricity emission is very high!</li>";
    tipsBox.innerHTML += "<li>Reduce AC usage and use fan more.</li>";
    tipsBox.innerHTML += "<li>Use solar energy if possible.</li>";
    tipsBox.innerHTML += "<li>Unplug chargers when not in use.</li>";
  }
});