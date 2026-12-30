// ===================================
// MEDISLOT - DOCTOR MANAGEMENT
// ===================================


// Store loaded doctors
let displayedDoctors = [];


// ===================================
// LOAD DOCTORS
// ===================================

async function loadDoctors() {

    const doctorList = document.getElementById("doctorList");

    doctorList.innerHTML = "<p>Loading doctors...</p>";

    try {

        displayedDoctors = await getDoctors();

        displayDoctors(displayedDoctors);

        populateSpecialties();
        
        populateDoctorDropdown();
        
        populateDays();

    }

    catch (error) {

        doctorList.innerHTML = `
            <p class="error-message">
                ${error.message}
            </p>
            <button onclick="loadDoctors()">
                Try Again
            </button>
        `;

    }

}


// ===================================
// DISPLAY DOCTOR CARDS
// ===================================

function displayDoctors(doctorData) {

    const doctorList = document.getElementById("doctorList");

    doctorList.innerHTML = "";

    if (doctorData.length === 0) {

        doctorList.innerHTML = `
            <p>No doctors found.</p>
        `;

        return;

    }


    doctorData.forEach(doctor => {

        const card = document.createElement("div");

        card.className = "doctor-card";


        card.innerHTML = `

            <img
                src="${doctor.photo}"
                alt="${doctor.name}"
                loading="lazy"
            >

            <h3>${doctor.name}</h3>

            <p class="doctor-specialty">
                ${doctor.specialty}
            </p>

            <p>
                ${doctor.qualification}
            </p>

            <p>
                Experience: ${doctor.experience} Years
            </p>

            <p>
                Consultation Fee: ₹${doctor.fee}
            </p>

            <p>
                Consulting Days: ${doctor.days.join(", ")}
            </p>

            <button
                class="profile-btn"
                data-id="${doctor.id}"
            >
                View Profile
            </button>

            <button
                class="book-doctor-btn"
                data-id="${doctor.id}"
            >
                Book Appointment
            </button>

        `;


        doctorList.appendChild(card);

    });

}


// ===================================
// POPULATE SPECIALTY FILTER
// ===================================

function populateSpecialties() {

    const specialtyFilter =
        document.getElementById("specialtyFilter");


    const specialties = [
        ...new Set(doctors.map(doctor => doctor.specialty))
    ];


    specialtyFilter.innerHTML =
        '<option value="all">All Specialties</option>';


    specialties.forEach(specialty => {

        const option = document.createElement("option");

        option.value = specialty;

        option.textContent = specialty;

        specialtyFilter.appendChild(option);

    });

}


// ===================================
// VIEW DOCTOR PROFILE
// ===================================

function viewDoctorProfile(id) {

    const doctor = doctors.find(item => item.id === id);

    if (!doctor) return;


    const profile = document.getElementById("doctorProfile");


    profile.innerHTML = `

        <h2>${doctor.name}</h2>

        <img
            src="${doctor.photo}"
            alt="${doctor.name}"
            width="150"
        >

        <p><strong>Specialty:</strong> ${doctor.specialty}</p>

        <p><strong>Qualification:</strong> ${doctor.qualification}</p>

        <p><strong>Experience:</strong> ${doctor.experience} Years</p>

        <p><strong>Consultation Fee:</strong> ₹${doctor.fee}</p>

        <p><strong>Languages:</strong> ${doctor.languages.join(", ")}</p>

        <h3>Weekly Availability</h3>

        <p>${doctor.days.join(", ")}</p>

        <p>
            <strong>Timing:</strong>
            ${doctor.startTime} - ${doctor.endTime}
        </p>

        <button
            class="primary-btn"
            onclick="selectDoctor(${doctor.id})"
        >
            Book This Doctor
        </button>

    `;


    profile.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


// ===================================
// SELECT DOCTOR FOR BOOKING
// ===================================

function selectDoctor(id) {

    const selectedDoctor =
        document.getElementById("selectedDoctor");


    selectedDoctor.value = String(id);

    loadAvailableSlots();

    document.getElementById("book").scrollIntoView({
        behavior: "smooth"
    });

}


// ===================================
// BUTTON CLICK EVENTS
// ===================================

document.addEventListener("click", function(event) {


    // View Profile Button

    if (event.target.classList.contains("profile-btn")) {

        const id = Number(event.target.dataset.id);

        viewDoctorProfile(id);

    }


    // Book Doctor Button

    if (event.target.classList.contains("book-doctor-btn")) {

        const id = Number(event.target.dataset.id);

        selectDoctor(id);

    }

});


// ===================================
// INITIALIZE DOCTOR SECTION
// ===================================

document.addEventListener("DOMContentLoaded", function() {

    loadDoctors();

});

// ===================================
// MEDISLOT - SEARCH AND FILTER
// ===================================


// Populate Consulting Days

function populateDays() {

    const dayFilter = document.getElementById("dayFilter");

    const days = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
    ];

    dayFilter.innerHTML = `
        <option value="all">All Days</option>
    `;

    days.forEach(day => {

        const option = document.createElement("option");

        option.value = day;

        option.textContent = day;

        dayFilter.appendChild(option);

    });

}


// ===================================
// SEARCH AND FILTER DOCTORS
// ===================================

function filterDoctors() {

    const searchValue =
        document.getElementById("searchDoctor").value.toLowerCase();

    const specialtyValue =
        document.getElementById("specialtyFilter").value;

    const dayValue =
        document.getElementById("dayFilter").value;


    // Filter doctors

    let filteredDoctors = displayedDoctors.filter(doctor => {

        const matchesName =
            doctor.name.toLowerCase().includes(searchValue);


        const matchesSpecialty =
            specialtyValue === "all" ||
            doctor.specialty === specialtyValue;


        const matchesDay =
            dayValue === "all" ||
            doctor.days.includes(dayValue);


        return matchesName && matchesSpecialty && matchesDay;

    });


    // Apply Sorting

    const sortValue =
        document.getElementById("sortDoctors").value;


    if (sortValue === "experience") {

        filteredDoctors.sort((a, b) =>
            b.experience - a.experience
        );

    }

    else if (sortValue === "fee") {

        filteredDoctors.sort((a, b) =>
            a.fee - b.fee
        );

    }

    else if (sortValue === "name") {

        filteredDoctors.sort((a, b) =>
            a.name.localeCompare(b.name)
        );

    }


    // Display Filtered Doctors

    displayDoctors(filteredDoctors);

}


// ===================================
// CLEAR ALL FILTERS
// ===================================

function clearFilters() {

    document.getElementById("searchDoctor").value = "";

    document.getElementById("specialtyFilter").value = "all";

    document.getElementById("dayFilter").value = "all";

    document.getElementById("sortDoctors").value = "default";


    filterDoctors();

}


// ===================================
// FILTER EVENT LISTENERS
// ===================================

document.addEventListener("DOMContentLoaded", function() {


    // Search Event

    document.getElementById("searchDoctor")
        .addEventListener("input", filterDoctors);


    // Specialty Event

    document.getElementById("specialtyFilter")
        .addEventListener("change", filterDoctors);


    // Day Event

    document.getElementById("dayFilter")
        .addEventListener("change", filterDoctors);


    // Sorting Event

    document.getElementById("sortDoctors")
        .addEventListener("change", filterDoctors);


    // Clear Filters Event

    document.getElementById("clearFilters")
        .addEventListener("click", clearFilters);


    // Populate Day Options

    populateDays();

});