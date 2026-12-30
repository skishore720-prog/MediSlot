// MediSlot Mock API


// Appointment Storage (Current Session)

let appointments = [];


// Simulate Server Error

function shouldSimulateError() {

    const errorSwitch = document.getElementById("simulateError");

    if (errorSwitch && errorSwitch.checked) {

        errorSwitch.checked = false;

        return true;

    }

    return false;

}


// Simulated API Delay

function apiDelay() {

    return new Promise(resolve => {

        setTimeout(resolve, 800);

    });

}


// Get Doctors API

function getDoctors() {

    return new Promise(async (resolve, reject) => {

        await apiDelay();

        if (shouldSimulateError()) {

            reject(new Error("Server unavailable. Please try again."));

            return;

        }

        resolve([...doctors]);

    });

}


// Book Appointment API

function bookAppointment(appointmentData) {

    return new Promise(async (resolve, reject) => {

        await apiDelay();

        if (shouldSimulateError()) {

            reject(new Error("Unable to book appointment. Please try again."));

            return;

        }

        // Check duplicate booking

        const duplicate = appointments.some(appointment => {

            return (

                appointment.phone === appointmentData.phone &&

                appointment.doctorId === appointmentData.doctorId &&

                appointment.date === appointmentData.date &&

                appointment.status === "Booked"

            );

        });


        if (duplicate) {

            reject(new Error("You already have an appointment with this doctor on this date."));

            return;

        }


        // Check whether slot is already booked

        const slotTaken = appointments.some(appointment => {

            return (

                appointment.doctorId === appointmentData.doctorId &&

                appointment.date === appointmentData.date &&

                appointment.time === appointmentData.time &&

                appointment.status === "Booked"

            );

        });


        if (slotTaken) {

            reject(new Error("Sorry, this slot was just booked. Please choose another."));

            return;

        }


        // Generate Token

        const token = "T-" + String(appointments.length + 1).padStart(3, "0");


        const newAppointment = {

            ...appointmentData,

            token: token,

            status: "Booked"

        };


        appointments.push(newAppointment);


        resolve(newAppointment);

    });

}


// Cancel Appointment API

function cancelAppointment(token) {

    return new Promise(async (resolve, reject) => {

        await apiDelay();

        const appointment = appointments.find(item => {
            return item.token === token;
        });

        if (!appointment || appointment.status !== "Booked") {

            reject(new Error("Appointment not found or already cancelled."));

            return;

        }

        appointment.status = "Cancelled";

        resolve(appointment);

    });

}