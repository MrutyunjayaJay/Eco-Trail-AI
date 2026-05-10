let historyRecords = [
  {
    date: "2026-02-10",
    vehicle: 120,
    food: 30,
    electricity: 80
  },
  {
    date: "2026-02-12",
    vehicle: 200,
    food: 60,
    electricity: 150
  },
  {
    date: "2026-02-15",
    vehicle: 400,
    food: 90,
    electricity: 250
  }
];

let tableBody = document.getElementById("historyData");

historyRecords.forEach(record => {
  let total = record.vehicle + record.food + record.electricity;

  let status = "";
  if (total < 200) status = "Low 🟢";
  else if (total < 500) status = "Medium 🟡";
  else status = "High 🔴";

  let row = `
    <tr>
      <td>${record.date}</td>
      <td>${record.vehicle} kg</td>
      <td>${record.food} kg</td>
      <td>${record.electricity} kg</td>
      <td><b>${total} kg</b></td>
      <td>${status}</td>
    </tr>
  `;

  tableBody.innerHTML += row;
});