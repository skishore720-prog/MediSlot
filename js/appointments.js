// ======================================
// MEDISLOT - APPOINTMENT SLOT MANAGEMENT
// ======================================


// Store selected time
let selectedTime = "";


// ======================================
// GENERATE TIME SLOTS
// ======================================

function generateTimeSlots(startTime, endTime) {

    const slots = [];

    let current = startTime.split(":").map(Number);

    const end = endTime.split(":").map(Number);

    let currentMinutes = current[0] * 60 + current[1];

    const endMinutes = end[0] * 60 + end[1];


    while (currentMinutes < endMinutes) {

        const hours = Math.floor(currentMinutes / 60);

        const minutes = currentMinutes % 60;

        const time =
            String(hours).padStart(2, "0") +
            ":" +
            String(minutes).padStart(2, "0");

        slots.push(time);

        currentMinutes += 20;

    }

    return slots;

}


// ======================================
// DISPLAY AVAILABLE SLOTS
// ======================================

async function loadAvailableSlots() {

    const doctorId =
        Number(document.getElementById("selectedDoctor").value);

    const date =
        document.getElementById("appointmentDate").value;

    const container =
        document.getElementById("timeSlots");


    selectedTime = "";


    if (!doctorId || !date) {

        container.textContent =
            "Select a doctor and date to see available slots.";

        return;

    }


    const doctor = doctors.find(item => item.id === doctorId);


    if (!doctor) {

        container.textContent = "Doctor not found.";

        return;

    }


    // Check consulting day

    const selectedDate = new Date(date + "T00:00:00");

    const day = selectedDate.toLocaleDateString("en-US", {
        weekday: "long"
    });


    if (!doctor.days.includes(day)) {

        container.textContent =
            `${doctor.name} does not consult on ${day}.`;

        return;

    }


    container.textContent = "Loading available slots...";


    try {

        const slots = generateTimeSlots(
            doctor.startTime,
            doctor.endTime
        );


        container.innerHTML = "";


        slots.forEach(time => {

            const booked = appointments.some(appointment => {

                return (

                    appointment.doctorId === doctorId &&

                    appointment.date === date &&

                    appointment.time === time &&

                    appointment.status === "Booked"

                );

            });


            const button = document.createElement("button");

            button.type = "button";

            button.className = "time-slot";

            button.textContent = time;


            if (booked) {

                button.disabled = true;

                button.textContent = time + " (Booked)";

            }


            button.addEventListener("click", function() {

                document.querySelectorAll(".time-slot").forEach(slot => {

                    slot.classList.remove("selected");

                });


                button.classList.add("selected");

                selectedTime = time;

            });


            container.appendChild(button);

        });


    }

    catch (error) {

        console.error(error);

        container.textContent =
            "Unable to load available slots.";

    }

}


// ======================================
// EVENT LISTENERS
// ======================================

document.addEventListener("DOMContentLoaded", function() {


    document.getElementById("selectedDoctor")
        .addEventListener("change", loadAvailableSlots);


    document.getElementById("appointmentDate")
        .addEventListener("change", loadAvailableSlots);


});

function populateDoctorDropdown() {

    const select =
        document.getElementById("selectedDoctor");

    select.innerHTML =
        '<option value="">Select Doctor</option>';


    doctors.forEach(doctor => {

        const option = document.createElement("option");

        option.value = doctor.id;

        option.textContent =
            `${doctor.name} - ${doctor.specialty}`;

        select.appendChild(option);

    });

}

function setDateRestrictions() {

    const dateInput =
        document.getElementById("appointmentDate");


    const today = new Date();

    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];


    const maxDate = new Date(today);

    maxDate.setDate(maxDate.getDate() + 14);


    const localMaxDate = new Date(
        maxDate.getTime() - maxDate.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];


    dateInput.min = localToday;

    dateInput.max = localMaxDate;

}

// ======================================
// PATIENT FORM VALIDATION
// ======================================

function validateAppointmentForm() {

    let valid = true;

    const name = document.getElementById("patientName").value.trim();

    const age = document.getElementById("patientAge").value;

    const phone = document.getElementById("patientPhone").value.trim();

    const email = document.getElementById("patientEmail").value.trim();

    const reason = document.getElementById("visitReason").value.trim();

    const gender = document.querySelector(
        'input[name="gender"]:checked'
    );

    const consent = document.getElementById("consent").checked;


    // Clear previous errors

    document.querySelectorAll(".error-message").forEach(error => {
        error.textContent = "";
    });


    // Name validation

    if (name.length < 3) {

        document.getElementById("nameError").textContent =
            "Enter a valid name (minimum 3 characters).";

        valid = false;

    }


    // Age validation

    if (age === "" || Number(age) < 1 || Number(age) > 120) {

        document.getElementById("ageError").textContent =
            "Age must be between 1 and 120.";

        valid = false;

    }


    // Gender validation

    if (!gender) {

        document.getElementById("genderError").textContent =
            "Please select your gender.";

        valid = false;

    }


    // Phone validation

    if (!/^[0-9]{10}$/.test(phone)) {

        document.getElementById("phoneError").textContent =
            "Enter a valid 10-digit phone number.";

        valid = false;

    }


    // Email validation

    if (
        email !== "" &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {

        document.getElementById("emailError").textContent =
            "Enter a valid email address.";

        valid = false;

    }


    // Reason validation

    if (reason.length < 5) {

        document.getElementById("reasonError").textContent =
            "Please enter a valid reason.";

        valid = false;

    }


    // Consent validation

    if (!consent) {

        document.getElementById("consentError").textContent =
            "Please accept the confirmation.";

        valid = false;

    }


    return valid;

}

// ======================================
// CONFIRM APPOINTMENT
// ======================================

document.getElementById("appointmentForm")
    .addEventListener("submit", async function(event) {

        event.preventDefault();

        if (!validateAppointmentForm()) {
            return;
        }


        const doctorId = Number(
            document.getElementById("selectedDoctor").value
        );

        const date = document.getElementById("appointmentDate").value;

        const doctor = doctors.find(item => item.id === doctorId);


        // Check doctor

        if (!doctor) {

            alert("Please select a doctor.");

            return;

        }


        // Check appointment date and time

        if (!date || !selectedTime) {

            alert("Please select an appointment date and time slot.");

            return;

        }


        // Prepare appointment data

        const appointmentData = {

            patientName: document.getElementById("patientName").value.trim(),

            age: Number(document.getElementById("patientAge").value),

            gender: document.querySelector(
                'input[name="gender"]:checked'
            ).value,

            phone: document.getElementById("patientPhone").value.trim(),

            email: document.getElementById("patientEmail").value.trim(),

            reason: document.getElementById("visitReason").value.trim(),

            doctorId: doctorId,

            doctorName: doctor.name,

            specialty: doctor.specialty,

            date: date,

            time: selectedTime

        };


        const button = document.getElementById("bookBtn");


        try {

            button.disabled = true;

            button.textContent = "Booking...";


            // Call Mock API

            const result = await bookAppointment(appointmentData);

            displayAppointments();

            // Show confirmation

            alert(
                "Appointment Booked Successfully!\n\n" +
                "Token Number: " + result.token + "\n" +
                "Doctor: " + doctor.name + "\n" +
                "Date: " + result.date + "\n" +
                "Time: " + result.time
            );


            // Reset form

            this.reset();

            selectedTime = "";

            document.getElementById("timeSlots").textContent =
                "Select a doctor and date to see available slots.";


        }

        catch (error) {

            console.error("Booking Error:", error);

            alert(error.message);

        }

        finally {

            button.disabled = false;

            button.textContent = "Confirm Appointment";

        }

    });

// ======================================
// DISPLAY APPOINTMENTS
// ======================================

function displayAppointments() {

    const tableBody = document.getElementById(
        "appointmentTableBody"
    );

    tableBody.innerHTML = "";


    if (appointments.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="8">
                    No appointments booked yet.
                </td>
            </tr>
        `;

        return;

    }


    appointments.forEach(appointment => {

        const row = document.createElement("tr");

        if (appointment.status === "Cancelled") {

            row.classList.add("cancelled-row");

        }


        row.innerHTML = `

            <td>${appointment.token}</td>

            <td>${appointment.patientName}</td>

            <td>${appointment.doctorName}</td>

            <td>${appointment.specialty}</td>

            <td>${appointment.date}</td>

            <td>${appointment.time}</td>

            <td class="${
                appointment.status === "Booked"
                ? "status-booked"
                : "status-cancelled"
            }">

                ${appointment.status}

            </td>

            <td>

                ${
                    appointment.status === "Booked"

                    ? `
                        <button
                            class="cancel-btn"
                            data-token="${appointment.token}"
                        >
                            Cancel
                        </button>
                    `

                    : "Cancelled"

                }

            </td>

        `;


        tableBody.appendChild(row);

    });

}
//=========================
//   CANCEL APPOINTMENT
//=========================
function cancelPatientAppointment(token) {

    const appointment = appointments.find(item => {
        return item.token === token;
    });

    if (!appointment || appointment.status !== "Booked") {
        return;
    }

    const actionCell = document.querySelector(
        `.cancel-btn[data-token="${token}"]`
    )?.parentElement;

    if (!actionCell) return;

    actionCell.innerHTML = `
        <span>Are you sure?</span>

        <button class="confirm-cancel" data-token="${token}">
            Yes
        </button>

        <button class="reject-cancel">
            No
        </button>
    `;
}


// HANDLE CANCELLATION BUTTONS

document.addEventListener("click", async function(event) {

    const token = event.target.dataset.token;

    // Cancel button
    if (event.target.classList.contains("cancel-btn")) {

        cancelPatientAppointment(token);

    }

    // Confirm cancellation
    else if (event.target.classList.contains("confirm-cancel")) {

        try {

            await cancelAppointment(token);

            displayAppointments();

            loadAvailableSlots();

            // alert("Appointment cancelled successfully!");
            showToast("Appointment cancelled successfully!", "success");

        }

        catch (error) {

            // alert(error.message);
            showToast(error.message, "error");

        }

    }

    // Reject cancellation
    else if (event.target.classList.contains("reject-cancel")) {

        displayAppointments();

    }

});