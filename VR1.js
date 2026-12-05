
// =====================================
// DRIVE EASE - VEHICLE DATABASE
// =====================================

const cars = [
{
 id:1,
 name:"Mahindra Thar",
 category:"SUV",
 price:3500,
 rating:4.8,
 reviews:245,
 seats:4,
 fuel:"Diesel",
 transmission:"Manual",
 mileage:"15 km/l",
 engine:"2.2L Diesel",
 image:"https://commons.wikimedia.org/wiki/Special:FilePath/Mahindra_Thar.jpg",
 features:["4x4 Drive","Airbags","Touchscreen","ABS"]
},
{
 id:2,
 name:"BMW 3 Series",
 category:"Luxury",
 price:6500,
 rating:4.9,
 reviews:190,
 seats:5,
 fuel:"Petrol",
 transmission:"Automatic",
 mileage:"14 km/l",
 engine:"2.0L Turbo",
 image:"https://commons.wikimedia.org/wiki/Special:FilePath/BMW_3_Series.jpg",
 features:["Luxury Interior","Sunroof","ABS","Cruise Control"]
},
{
 id:3,
 name:"Maruti Suzuki Swift",
 category:"Hatchback",
 price:1800,
 rating:4.6,
 reviews:320,
 seats:5,
 fuel:"Petrol",
 transmission:"Manual",
 mileage:"22 km/l",
 engine:"1.2L Petrol",
 image:"https://commons.wikimedia.org/wiki/Special:FilePath/Maruti_Suzuki_Swift.jpg",
 features:["Airbags","Bluetooth","ABS","Power Windows"]
},
{
 id:4,
 name:"Hyundai Creta",
 category:"SUV",
 price:3000,
 rating:4.7,
 reviews:280,
 seats:5,
 fuel:"Petrol",
 transmission:"Automatic",
 mileage:"17 km/l",
 engine:"1.5L Petrol",
 image:"https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Creta.jpg",
 features:["Sunroof","Rear Camera","Airbags","GPS"]
},
{
 id:5,
 name:"Porsche 911",
 category:"Luxury",
 price:12000,
 rating:5.0,
 reviews:150,
 seats:2,
 fuel:"Petrol",
 transmission:"Automatic",
 mileage:"10 km/l",
 engine:"3.0L Turbo",
 image:"https://commons.wikimedia.org/wiki/Special:FilePath/Porsche_911.jpg",
 features:["Sports Mode","Premium Audio","ABS","Leather Seats"]
},
{
 id:6,
 name:"Honda City",
 category:"Sedan",
 price:2500,
 rating:4.5,
 reviews:170,
 seats:5,
 fuel:"Petrol",
 transmission:"Automatic",
 mileage:"18 km/l",
 engine:"1.5L Petrol",
 image:"https://commons.wikimedia.org/wiki/Special:FilePath/Honda_City.jpg",
 features:["Rear Camera","Airbags","Cruise Control","Bluetooth"]
},
{
 id:7,
 name:"Mahindra Scorpio N",
 category:"SUV",
 price:4000,
 rating:4.8,
 reviews:210,
 seats:7,
 fuel:"Diesel",
 transmission:"Automatic",
 mileage:"15 km/l",
 engine:"2.2L Diesel",
 image:"https://commons.wikimedia.org/wiki/Special:FilePath/Mahindra_Scorpio-N.jpg",
 features:["7 Seats","4x4 Drive","Airbags","Touchscreen"]
},
{
 id:8,
 name:"Mercedes-Benz C-Class",
 category:"Luxury",
 price:7500,
 rating:4.9,
 reviews:180,
 seats:5,
 fuel:"Petrol",
 transmission:"Automatic",
 mileage:"16 km/l",
 engine:"2.0L Turbo",
 image:"https://commons.wikimedia.org/wiki/Special:FilePath/Mercedes-Benz_C-Class.jpg",
 features:["Luxury Seats","Sunroof","Cruise Control","ABS"]
},
{
 id:9,
 name:"Maruti Suzuki Baleno",
 category:"Hatchback",
 price:2000,
 rating:4.5,
 reviews:200,
 seats:5,
 fuel:"Petrol",
 transmission:"Manual",
 mileage:"22 km/l",
 engine:"1.2L Petrol",
 image:"https://commons.wikimedia.org/wiki/Special:FilePath/Maruti_Suzuki_Baleno.jpg",
 features:["SmartPlay","Airbags","ABS","Rear Camera"]
}
];

// =====================================
// GLOBAL VARIABLES
// =====================================

let currentPage = 1;
const carsPerPage = 3;
let selectedCar = null;

const money = amount =>
    "₹" + amount.toLocaleString("en-IN");

function getUser() {
    return JSON.parse(localStorage.getItem("driveUser") || "null");
}

function getAccounts() {
    return JSON.parse(localStorage.getItem("driveAccounts") || "[]");
}

// =====================================
// PAGE NAVIGATION
// =====================================

function showPage(page) {

    const target = document.getElementById(page);

    if (!target) return;

    document.querySelectorAll(".page").forEach(section => {
        section.classList.remove("active");
    });

    target.classList.add("active");

    if (page === "vehicles") {
        renderCars();
    }

    if (page === "myBookings") {
        renderBookings();
    }

    updateNavigation();

    window.scrollTo({top:0, behavior:"smooth"});
}

// =====================================
// NAVIGATION USER STATUS
// =====================================

function updateNavigation() {

    const user = getUser();

    document.getElementById("loginNav")
        .classList.toggle("hidden", !!user);

    document.getElementById("signupNav")
        .classList.toggle("hidden", !!user);

    document.getElementById("logoutNav")
        .classList.toggle("hidden", !user);

    document.getElementById("userLabel").textContent =
        user ? "Hi, " + user.name : "";
}

// =====================================
// CAR CARD
// =====================================

function createCarCard(car) {

    return `
    <article class="car-card">

        <img src="${car.image}"
        alt="${car.name}"
        loading="lazy"
        onerror="this.onerror=null;this.src='https://placehold.co/700x400/e9edf3/26364a?text=${encodeURIComponent(car.name)}'">

        <div class="car-info">

            <h3>${car.name}</h3>

            <div class="rating">
                ★★★★★ ${car.rating}/5
                <span>(${car.reviews} reviews)</span>
            </div>

            <div class="car-specs">
                👥 ${car.seats} Seats<br>
                ⛽ ${car.fuel}<br>
                ⚙️ ${car.transmission}<br>
                🚘 ${car.mileage}
            </div>

            <div class="price">
                ${money(car.price)}/day
            </div>

            <div class="card-buttons">
                <button class="details-btn"
                onclick="openDetails(${car.id})">
                    Details
                </button>

                <button onclick="startBooking(${car.id})">
                    Book Now
                </button>
            </div>

        </div>
    </article>`;
}

// =====================================
// FEATURED CARS
// =====================================

function renderFeatured() {

    document.getElementById("featuredCars").innerHTML =
        cars.slice(0,3).map(createCarCard).join("");
}

// =====================================
// SEARCH + FILTER + PAGINATION
// =====================================

function getFilteredCars() {

    const search =
        document.getElementById("searchInput").value.toLowerCase();

    const category =
        document.getElementById("categoryFilter").value;

    const sort =
        document.getElementById("sortFilter").value;

    let result = cars.filter(car =>
        car.name.toLowerCase().includes(search) &&
        (category === "All" || car.category === category)
    );

    if (sort === "low") {
        result.sort((a,b) => a.price - b.price);
    }

    if (sort === "high") {
        result.sort((a,b) => b.price - a.price);
    }

    if (sort === "rating") {
        result.sort((a,b) => b.rating - a.rating);
    }

    return result;
}

function renderCars() {

    const filtered = getFilteredCars();

    const totalPages = Math.max(
        1, Math.ceil(filtered.length / carsPerPage)
    );

    currentPage = Math.min(currentPage, totalPages);

    const start = (currentPage - 1) * carsPerPage;

    const visibleCars =
        filtered.slice(start, start + carsPerPage);

    document.getElementById("carGrid").innerHTML =
        visibleCars.length
        ? visibleCars.map(createCarCard).join("")
        : "<p>No matching vehicles found. Try another search.</p>";

    document.getElementById("resultCount").textContent =
        `Showing ${visibleCars.length} of ${filtered.length} vehicles`;

    document.getElementById("pageNumber").textContent =
        `Page ${currentPage} of ${totalPages}`;
}

function changePage(direction) {

    const totalPages = Math.max(
        1, Math.ceil(getFilteredCars().length / carsPerPage)
    );

    currentPage = Math.max(
        1, Math.min(totalPages, currentPage + direction)
    );

    renderCars();
}

// =====================================
// CAR DETAILS
// =====================================

function openDetails(id) {

    const car = cars.find(item => item.id === id);

    if (!car) return;

    selectedCar = car;

    document.getElementById("detailsContainer").innerHTML = `
        <div class="detail-layout">

            <div>
                <img src="${car.image}"
                alt="${car.name}"
                onerror="this.onerror=null;this.src='https://placehold.co/800x550/e9edf3/26364a?text=${encodeURIComponent(car.name)}'">
            </div>

            <div class="detail-content">

                <span class="tag">${car.category}</span>

                <h1>${car.name}</h1>

                <div class="rating">
                    ★★★★★ ${car.rating}/5
                    (${car.reviews} reviews)
                </div>

                <h3>Vehicle Specifications</h3>

                <p>Engine: ${car.engine}</p>
                <p>Fuel Type: ${car.fuel}</p>
                <p>Transmission: ${car.transmission}</p>
                <p>Seating Capacity: ${car.seats}</p>
                <p>Mileage: ${car.mileage}</p>

                <h3>Vehicle Features</h3>

                <div class="feature-list">
                    ${car.features.map(f => `<span>✓ ${f}</span>`).join("")}
                </div>

                <div class="price">${money(car.price)}/day</div>

                <button onclick="startBooking(${car.id})">
                    Book This Vehicle
                </button>

            </div>
        </div>
    `;

    showPage("details");
}

// =====================================
// SIGN UP
// =====================================

function signupUser(event) {

    event.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim().toLowerCase();
    const password = document.getElementById("signupPassword").value;
    const confirm = document.getElementById("confirmPassword").value;

    if (password !== confirm) {
        alert("Passwords do not match!");
        return;
    }

    const accounts = getAccounts();

    if (accounts.some(user => user.email === email)) {
        alert("This email is already registered. Please login.");
        return;
    }

    accounts.push({name, email, password});

    localStorage.setItem("driveAccounts", JSON.stringify(accounts));

    localStorage.setItem("driveUser",
        JSON.stringify({name,email}));

    event.target.reset();

    alert("Account created successfully! Welcome to DriveEase.");

    updateNavigation();
    showPage("home");
}

// =====================================
// LOGIN
// =====================================

function loginUser(event) {

    event.preventDefault();

    const email =
        document.getElementById("loginEmail").value.trim().toLowerCase();

    const password =
        document.getElementById("loginPassword").value;

    const account = getAccounts().find(user =>
        user.email === email && user.password === password
    );

    if (!account) {
        alert("Incorrect email or password. Please try again.");
        return;
    }

    localStorage.setItem("driveUser",
        JSON.stringify({
            name:account.name,
            email:account.email
        })
    );

    event.target.reset();

    alert("Login successful! Welcome " + account.name);

    updateNavigation();
    showPage("home");
}

// =====================================
// LOGOUT
// =====================================

function logout() {

    localStorage.removeItem("driveUser");

    updateNavigation();

    alert("You have logged out successfully.");

    showPage("home");
}

// =====================================
// BOOKING
// =====================================

function startBooking(id) {

    if (!getUser()) {
        alert("Please login or create an account before booking.");
        showPage("login");
        return;
    }

    selectedCar = cars.find(car => car.id === id);

    if (!selectedCar) return;

    document.getElementById("bookingCarName").textContent =
        selectedCar.name;

    document.getElementById("bookingPrice").textContent =
        money(selectedCar.price) + " per day";

    const dateInput = document.getElementById("pickupDate");

    const today = new Date();
    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    dateInput.min = localToday;
    dateInput.value = "";

    document.getElementById("rentalDays").value = 1;

    updateBookingTotal();

    showPage("booking");
}

function updateBookingTotal() {

    if (!selectedCar) return;

    const days = Math.max(
        1, Number(document.getElementById("rentalDays").value) || 1
    );

    document.getElementById("bookingTotal").textContent =
        "Estimated Total: " + money(selectedCar.price * days);
}

document.getElementById("rentalDays")
    .addEventListener("input", updateBookingTotal);

function confirmBooking(event) {

    event.preventDefault();

    if (!getUser() || !selectedCar) {
        alert("Please login and select a vehicle.");
        showPage("login");
        return;
    }

    const date = document.getElementById("pickupDate").value;
    const days = Number(document.getElementById("rentalDays").value);

    const total = selectedCar.price * days;

    const bookings = JSON.parse(
        localStorage.getItem("driveBookings") || "[]"
    );

    const booking = {
        id:Date.now(),
        car:selectedCar.name,
        price:selectedCar.price,
        date,
        days,
        total,
        email:getUser().email
    };

    bookings.push(booking);

    localStorage.setItem("driveBookings",
        JSON.stringify(bookings));

    alert(
        "Demo Booking Confirmed!\n\n" +
        "Vehicle: " + booking.car +
        "\nPickup: " + booking.date +
        "\nDays: " + booking.days +
        "\nTotal: " + money(total)
    );

    showPage("myBookings");
}

// =====================================
// MY BOOKINGS
// =====================================

function renderBookings() {

    const user = getUser();

    if (!user) {
        showPage("login");
        return;
    }

    const bookings = JSON.parse(
        localStorage.getItem("driveBookings") || "[]"
    ).filter(b => b.email === user.email);

    const container = document.getElementById("bookingList");

    if (bookings.length === 0) {
        container.innerHTML = "<p>You have no bookings yet.</p>";
        return;
    }

    container.innerHTML = bookings.map(b => `
        <div class="booking-item">
            <h3>${b.car}</h3>
            <p>Pickup Date: ${b.date}</p>
            <p>Rental Days: ${b.days}</p>
            <p>Total: ${money(b.total)}</p>
            <p>Status: Demo Confirmed</p>
        </div>
    `).join("");
}

// =====================================
// CONTACT FORM
// =====================================

function sendContact(event) {

    event.preventDefault();

    const message = {
        name:document.getElementById("contactName").value,
        email:document.getElementById("contactEmail").value,
        message:document.getElementById("contactMessage").value
    };

    const messages = JSON.parse(
        localStorage.getItem("driveMessages") || "[]"
    );

    messages.push(message);

    localStorage.setItem("driveMessages",JSON.stringify(messages));

    alert("Your demo message has been saved successfully!");

    event.target.reset();
}

// =====================================
// INITIALIZE WEBSITE
// =====================================

renderFeatured();
renderCars();
updateNavigation();
