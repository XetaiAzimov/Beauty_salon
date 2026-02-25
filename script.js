// Booking form + localStorage
const form = document.getElementById("bookingForm");
const message = document.getElementById("message");
const adminList = document.getElementById("adminList");

// Rezervasiyaları göstər
function loadBookings() {
  const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
  adminList.innerHTML = "";
  bookings.forEach((b, i) => {
    const li = document.createElement("li");
    li.className = "bg-white p-3 rounded shadow flex justify-between items-center hover:shadow-lg hover:-translate-y-1 transform transition duration-300";
    li.innerHTML = `
      ${b.name} - ${b.service} - ${b.date} ${b.time}
      <button class="bg-red-500 text-white px-2 py-1 rounded" data-index="${i}">Sil</button>
    `;
    adminList.appendChild(li);
  });
}

// Rezervasiyanı sil
adminList.addEventListener("click", e => {
  if(e.target.tagName === "BUTTON") {
    const index = e.target.dataset.index;
    let bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
    bookings.splice(index,1);
    localStorage.setItem("bookings", JSON.stringify(bookings));
    loadBookings();
  }
});

// Form submit
form.addEventListener("submit", e => {
  e.preventDefault();
  const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
  const newBooking = {
    name: document.getElementById("name").value,
    service: document.getElementById("service").value,
    date: document.getElementById("date").value,
    time: document.getElementById("time").value,
  };
  bookings.push(newBooking);
  localStorage.setItem("bookings", JSON.stringify(bookings));

  // Mesaj göstər
  message.classList.remove("hidden");
  message.classList.add("block");

  // Forma sıfırla
  form.reset();

  // Rezervasiyaları yenilə
  loadBookings();

  // Mesaj 3 saniyəyə gizlənsin
  setTimeout(() => {
    message.classList.add("hidden");
    message.classList.remove("block");
  }, 3000);
});

// Filter düymələri
const filterBtns = document.querySelectorAll(".filter-btn");
const serviceCards = document.querySelectorAll(".service-card");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    serviceCards.forEach(card => {
      card.style.display = (filter === "all" || card.dataset.category === filter) ? "block" : "none";
    });
    filterBtns.forEach(b => b.classList.replace("bg-pink-500","bg-gray-200"));
    btn.classList.replace("bg-gray-200","bg-pink-500");
  });
});

// Admin paneli yüklə
loadBookings();