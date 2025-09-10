const trips = [
  {
    tripName: "New Trip",
    clientName: "-",
    travelDates: "May 24,2025-jul 22,2025",
    totalAmount: 13959.49,
    status: "Quoting",
  },
  {
    tripName: "Honeymoon Miami",
    clientName: "Bob Jones",
    travelDates: "May 24,2025-jul 22,2025",
    totalAmount: 13959.49,
    status: "Active Booking",
  },
  {
    tripName: "Paris getaway",
    clientName: "-",
    travelDates: "May 24,2025-jul 22,2025",
    totalAmount: 13959.49,
    status: "Quoting",
  },
  {
    tripName: "Cancun Family",
    clientName: "-",
    travelDates: "May 24,2025-jul 22,2025",
    totalAmount: 13959.49,
    status: "Quoting",
  },
  {
    tripName: "Working Travel",
    clientName: "Lisa McFly",
    travelDates: "May 24,2025-jul 22,2025",
    totalAmount: 13959.49,
    status: "Active Booking",
  },
  {
    tripName: "Family getaway",
    clientName: "Bob Jones",
    travelDates: "May 24,2025-jul 22,2025",
    totalAmount: 13959.49,
    status: "Active Booking",
  },
  {
    tripName: "Honeymoon",
    clientName: "Bob McFree",
    travelDates: "May 24,2025-jul 22,2025",
    totalAmount: 13959.49,
    status: "Traveled",
  },
  {
    tripName: "Caribbean for two",
    clientName: "Michael Snow",
    travelDates: "May 24,2025-jul 22,2025",
    totalAmount: 13959.49,
    status: "Traveled",
  },
  {
    tripName: "Eurotrip",
    clientName: "Bob Jones",
    travelDates: "May 24,2025-jul 22,2025",
    totalAmount: 13959.49,
    status: "Active Booking",
  },
  {
    tripName: "Honeymoon Miami",
    clientName: "-",
    travelDates: "May 24,2025-jul 22,2025",
    totalAmount: 13959.49,
    status: "Quoting",
  },
];
const tbody = document.querySelector("tbody");

function renderTable() {
  tbody.innerHTML = "";

  trips.forEach((trip, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${trip.tripName}</td>
      <td>${trip.clientName}</td>
      <td>${trip.travelDates}</td>
      <td>$${trip.totalAmount}</td>
      <td>${trip.status}</td>
      <td>📝 <button class="delete-btn" data-index="${index}">❌</button></td>
    `;
    tbody.appendChild(row);
  });
}

renderTable();

const addTripButton = document.getElementById("Add-Trip");
addTripButton.addEventListener("click", function(){
  const newTrip = {
    tripName: "New Custom Trip",
    clientName: "johny",
    travelDates: "Aug 1, 2025 - Aug 15, 2025",
    totalAmount: 2500,
    status: "Quoting",
  };
  trips.push(newTrip);
  renderTable();
})
renderTable(trips)

const deleteBtns = document.querySelectorAll(".delete-btn");

  tbody.addEventListener("click", (e) => {
      const btn = e.target.closest(".delete-btn");
      if(!btn) return
      const index = Number(btn.dataset.index);
      if (Number.isNaN(index)) return;
      trips.splice(index, 1);
      renderTable(); 
    });
  ;
  renderTable()






