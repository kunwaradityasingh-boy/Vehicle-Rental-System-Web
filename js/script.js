document.addEventListener("DOMContentLoaded", () => {
  console.log("Vehicle Rental Management System Loaded Successfully");
});
function login() {
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;
  let user = JSON.parse(localStorage.getItem("user"));

  if (user === null) {
    alert("Please Register First");
    return;
  }

  if (email === user.email && password === user.password) {
    alert("Login Successful");
    window.location.href = "user.html";
  } else {
    alert("Invalid Email or Password");
  }
}
function bookVehicle(vehicle) {
  localStorage.setItem("selectVehicle", vehicle);
  window.location.href = "bookings.html";
}
window.onload = function () {
  console.log("Window Loaded");
  console.log(document.getElementById("bookingList"));

  console.log(document.getElementById("adminBookingList"));
  console.log("Reached Admin Code");

  // Booking page
  let vehicle = localStorage.getItem("selectVehicle");
  if (document.getElementById("vehicleName")) {
    document.getElementById("vehicleName").innerHTML =
      "Selected Vehicle : " + vehicle;
  }

  if (document.getElementById("bookingList")) {
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    let html = "";
    if (bookings.length === 0) {
      html = "<p>No Bookings Found</p>";
    } else {
      bookings.forEach((b) => {
        html += `
      <div class="card">
      <h3>${b.vehicle}</h3>
      <p>Name: ${b.name}</p>
      <p>Mobile: ${b.mobile}</p>
      <p>Date: ${b.date}</p>
      </div>
      `;
      });
    }
    document.getElementById("bookingList").innerHTML = html;
  }
  // Admin Dashboard
  if (document.getElementById("adminData")) {
    let users = localStorage.getItem("user") ? 1 : 0;
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    document.getElementById("adminData").innerHTML = `
        <h3>Total Users : ${users}</h3>
        <h3>Total Bookings : ${bookings.length}</h3>
        <h3>Total Vehicles : 4</h3>
    `;
  }
  // Show All Bookings in Admin
  if (document.getElementById("adminBookingList")) {
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    let html = "";
    if (bookings.length === 0) {
      html = "<p>No Bookings Found</p>";
    } else {
      bookings.forEach((b, index) => {
        html += `
                <div class="card" style="margin:20px 0;">
                    <h3>${b.vehicle}</h3>
                    <p><b>Name:</b> ${b.name}</p>
                    <p><b>Mobile:</b> ${b.mobile}</p>
                    <p><b>Date:</b> ${b.date}</p>
                    <button onclick="deleteBooking(${index})">
                        Delete Booking
                    </button>
                </div>
            `;
      });
    }
    document.getElementById("adminBookingList").innerHTML = html;
  }
};

function confirmBooking() {
  let name = document.getElementById("name").value;
  let mobile = document.getElementById("mobile").value;
  let date = document.getElementById("date").value;
  let vehicle = localStorage.getItem("selectVehicle");

  if (name == "" || mobile == "" || date == "") {
    alert("Please fill all fields");
    return;
  }
  let booking = {
    name: name,
    mobile: mobile,
    vehicle: vehicle,
    date: date,
  };
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  console.log(bookings);
  bookings.push(booking);
  localStorage.setItem("bookings", JSON.stringify(bookings));
  alert("🍾🍾Booking Successful!");
  window.location.href = "user.html";
}

function registerUser() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let mobile = document.getElementById("mobile").value;
  let password = document.getElementById("password").value;

  if (name == "" || email == "" || mobile == "" || password == "") {
    alert("Please fill all fields");
    return;
  }

  let user = {
    name: name,
    email: email,
    mobile: mobile,
    password: password,
  };

  localStorage.setItem("user", JSON.stringify(user));
  alert("Registration Successful!");
  window.location.href = "login.html";
}

// Delete Booking
function deleteBooking(index) {
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  bookings.splice(index, 1);
  localStorage.setItem("bookings", JSON.stringify(bookings));
  location.reload();
}
