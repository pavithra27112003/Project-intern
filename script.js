document.getElementById("searchTrains").addEventListener("click", function () {
    const trainTableBody = document.getElementById("trainTable");
    trainTableBody.innerHTML = "";
  
    // Example train data
    const trains = [
      { name: "Express 101", departure: "10:00 AM", arrival: "2:00 PM", seats: 25 },
      { name: "Fast Train 202", departure: "12:00 PM", arrival: "4:00 PM", seats: 15 },
      { name: "Superfast 303", departure: "3:00 PM", arrival: "8:00 PM", seats: 10 },
    ];
  
    trains.forEach((train, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${index + 1}</td>
        <td>${train.name}</td>
        <td>${train.departure}</td>
        <td>${train.arrival}</td>
        <td>${train.seats}</td>
        <td>
          <button class="btn btn-success btn-sm book-btn" ${
            train.seats > 0 ? "" : "disabled"
          }>Book</button>
        </td>
      `;
      trainTableBody.appendChild(row);
    });
  
    document.querySelectorAll(".book-btn").forEach((button, index) => {
      button.addEventListener("click", function () {
        const train = trains[index];
        if (train.seats > 0) {
          train.seats -= 1;
          alert(Ticket booked for ${train.name});
          new bootstrap.Modal(document.getElementById("bookingModal")).show();
          button.parentElement.previousElementSibling.textContent = train.seats;
        } else {
          alert("No seats available!");
        }
      });
    });
  });
  // Train List Data
const trainList = [
    {
      id: 1,
      name: "Rajdhani Express",
      departure: "09:00 AM",
      arrival: "05:00 PM",
      seats: 25,
    },
    {
      id: 2,
      name: "Shatabdi Express",
      departure: "10:30 AM",
      arrival: "06:00 PM",
      seats: 15,
    },
    {
      id: 3,
      name: "Duronto Express",
      departure: "11:00 AM",
      arrival: "07:00 PM",
      seats: 20,
    },
    {
      id: 4,
      name: "Garib Rath",
      departure: "08:00 AM",
      arrival: "04:30 PM",
      seats: 35,
    },
    {
      id: 5,
      name: "Intercity Express",
      departure: "12:00 PM",
      arrival: "08:00 PM",
      seats: 50,
    },
    {
      id: 6,
      name: "Jan Shatabdi",
      departure: "02:00 PM",
      arrival: "10:00 PM",
      seats: 40,
    },
    {
      id: 7,
      name: "Kavi Guru Express",
      departure: "07:00 AM",
      arrival: "03:00 PM",
      seats: 60,
    },
    {
      id: 8,
      name: "Humsafar Express",
      departure: "05:30 PM",
      arrival: "01:30 AM",
      seats: 18,
    },
    {
      id: 9,
      name: "Sampark Kranti",
      departure: "06:00 AM",
      arrival: "02:00 PM",
      seats: 22,
    },
    {
      id: 10,
      name: "Antyodaya Express",
      departure: "03:00 PM",
      arrival: "11:00 PM",
      seats: 45,
    },
  ];
  
  // Function to display trains in the table
  function displayTrains() {
    const trainTable = document.getElementById("trainTable");
    trainTable.innerHTML = ""; // Clear existing data
  
    trainList.forEach((train) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${train.id}</td>
        <td>${train.name}</td>
        <td>${train.departure}</td>
        <td>${train.arrival}</td>
        <td>${train.seats}</td>
        <td>
          <button class="btn btn-primary btn-sm book-train" data-id="${train.id}">
            Book Now
          </button>
        </td>
      `;
      trainTable.appendChild(row);
    });
  
    // Add event listeners to Book Now buttons
    document.querySelectorAll(".book-train").forEach((button) => {
      button.addEventListener("click", () => {
        const trainId = parseInt(button.dataset.id);
        bookTrain(trainId);
      });
    });
  }
  
  // Function to book a train
  function bookTrain(trainId) {
    const train = trainList.find((t) => t.id === trainId);
    if (train && train.seats > 0) {
      train.seats -= 1; // Reduce seat count
      displayTrains(); // Refresh train list
      alert(`Successfully booked ${train.name}!`);
    } else {
      alert("No seats available!");
    }
  }
  
  // Event listener for Search Trains button
  document.getElementById("searchTrains").addEventListener("click", () => {
    displayTrains();
  });
  