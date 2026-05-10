

alert("Welcome to EcoTrail AI 🍃!");
let vehicle = 0;
let food = 0;
let electricity = 0;

let total = vehicle + food + electricity;


document.getElementById("vehicleCo2").innerText = vehicle + " kg";
document.getElementById("foodCo2").innerText = food + " kg";
document.getElementById("electricityCo2").innerText = electricity + " kg";
document.getElementById("totalCo2").innerText = total + " kg";



const pieCtx = document.getElementById("pieChart").getContext("2d");

new Chart(pieCtx, {
  type: "pie",
  data: {
    labels: ["Vehicle", "Food", "Electricity"],
    datasets: [
      {
        data: [vehicle, food, electricity],
        backgroundColor: ["#1b7a2b", "#ff9800", "#2196f3"],
        borderWidth: 1
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom"
      }
    }
  }
});


const barCtx = document.getElementById("barChart").getContext("2d");

new Chart(barCtx, {
  type: "bar",
  data: {
    labels: ["Vehicle", "Food", "Electricity"],
    datasets: [
      {
        label: "CO₂ (kg)",
        data: [vehicle, food, electricity],
        backgroundColor: ["#1b7a2b", "#ff9800", "#2196f3"],
        borderRadius: 8
      }
    ]
  },
  options: {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true
      }
    },
    plugins: {
      legend: {
        display: false
      }
    }
  }
});