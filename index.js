const trip = [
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

function renderTable(trip) {
  tbody.innerHTML = "";

  trip.forEach((trip) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${trip.tripName}</td>
      <td>${trip.clientName}</td>
      <td>${trip.travelDates}</td>
      <td>$${trip.totalAmount}</td>
      <td>${trip.status}</td>
      <td>📝 ❌</td>
    `;
    tbody.appendChild(row);
  });
}

renderTable(trip);
