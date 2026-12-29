const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const accountModal = $("#accountModal");
const bookingModal = $("#bookingModal");
const dashboardModal = $("#dashboardModal");
let currentUser = null;
let bookings = JSON.parse(localStorage.getItem("serveeaseBookings") || "[]");

$("#year").textContent = new Date().getFullYear();

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2600);
}
function saveBookings() {
  localStorage.setItem("serveeaseBookings", JSON.stringify(bookings));
}
function openAccount(mode) {
  $("#accountTitle").textContent = mode === "login" ? "Welcome back" : "Create your account";
  accountModal.showModal();
}
$("#loginOpen").addEventListener("click", () => openAccount("login"));
$("#registerOpen").addEventListener("click", () => openAccount("register"));

$("#accountForm").addEventListener("submit", (event) => {
  event.preventDefault();
  currentUser = {
    name: $("#userName").value.trim(),
    email: $("#userEmail").value.trim(),
    role: $("#userRole").value
  };
  accountModal.close();
  showDashboard();
});

function showDashboard() {
  const title = $("#dashboardTitle");
  const subtitle = $("#dashboardSubtitle");
  const content = $("#dashboardContent");
  title.textContent = `${currentUser.role} dashboard`;
  subtitle.textContent = `Hello, ${currentUser.name}. This is your ServeEase demo workspace.`;
  if (currentUser.role === "Customer") {
    const mine = bookings.filter(b => b.customer.toLowerCase() === currentUser.name.toLowerCase());
    content.innerHTML = `<h3 class="dashboard-section-title">Your booking requests</h3>${mine.length ? mine.map(bookingMarkup).join("") : '<p class="modal-subtitle">You have no bookings yet. Explore services and make your first request.</p>'}`;
  } else if (currentUser.role === "Provider") {
    content.innerHTML = `<h3 class="dashboard-section-title">Incoming booking requests</h3>${bookings.length ? bookings.map((b,i) => `<div class="booking-item"><div><strong>${escapeHTML(b.service)}</strong><br><span>${escapeHTML(b.customer)} · ${escapeHTML(b.date)}</span><br><small>${escapeHTML(b.address)}</small></div><div class="dashboard-actions"><button class="small-action" data-action="accepted" data-index="${i}">Accept</button><button class="small-action reject" data-action="rejected" data-index="${i}">Decline</button></div></div>`).join("") : '<p class="modal-subtitle">No requests yet. New customer bookings will appear here.</p>'}`;
  } else {
    content.innerHTML = `<h3 class="dashboard-section-title">Platform overview</h3><div class="booking-item"><strong>Total booking requests</strong><strong>${bookings.length}</strong></div><div class="booking-item"><strong>Pending requests</strong><strong>${bookings.filter(b=>b.status==="Pending").length}</strong></div><div class="booking-item"><strong>Registered demo role</strong><strong>Admin</strong></div><h3 class="dashboard-section-title" style="margin-top:18px">All bookings</h3>${bookings.length ? bookings.map(bookingMarkup).join("") : '<p class="modal-subtitle">Bookings will be listed here when customers submit requests.</p>'}`;
  }
  dashboardModal.showModal();
}
function bookingMarkup(b) {
  const statusClass = b.status.toLowerCase();
  return `<div class="booking-item"><div><strong>${escapeHTML(b.service)}</strong><br><span>${escapeHTML(b.date)} · ${escapeHTML(b.customer)}</span></div><span class="status ${statusClass}">${escapeHTML(b.status)}</span></div>`;
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]));
}
function openBooking(service) {
  $("#bookingService").value = service;
  $("#bookingName").value = currentUser?.name || "";
  const today = new Date();
  $("#bookingDate").min = today.toISOString().split("T")[0];
  bookingModal.showModal();
}
$$(".book-service").forEach(button => button.addEventListener("click", () => openBooking(button.dataset.service)));
$("#bookingForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const booking = {
    id: Date.now(),
    service: $("#bookingService").value,
    customer: $("#bookingName").value.trim(),
    date: $("#bookingDate").value,
    address: $("#bookingAddress").value.trim(),
    notes: $("#bookingNotes").value.trim(),
    status: "Pending"
  };
  bookings.unshift(booking);
  saveBookings();
  bookingModal.close();
  event.target.reset();
  showToast("Your booking request has been saved in this demo.");
});
$("#dashboardContent").addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const booking = bookings[Number(button.dataset.index)];
  if (!booking) return;
  booking.status = button.dataset.action === "accepted" ? "Accepted" : "Rejected";
  saveBookings();
  showDashboard();
  showToast(`Booking ${booking.status.toLowerCase()}.`);
});

function filterServices() {
  const query = $("#serviceSearch").value.trim().toLowerCase();
  let visible = 0;
  $$(".service-card").forEach(card => {
    const match = card.dataset.service.toLowerCase().includes(query) || card.textContent.toLowerCase().includes(query);
    card.classList.toggle("hidden", !match);
    if (match) visible++;
  });
  $("#emptyState").classList.toggle("hidden", visible !== 0);
  $("#services").scrollIntoView({ behavior: "smooth" });
}
$("#searchButton").addEventListener("click", filterServices);
$("#serviceSearch").addEventListener("keydown", event => {
  if (event.key === "Enter") filterServices();
});
$("#menuToggle").addEventListener("click", () => $("#mainNav").classList.toggle("open"));
$$(".main-nav a").forEach(link => link.addEventListener("click", () => $("#mainNav").classList.remove("open")));
