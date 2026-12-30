// MediSlot Doctor Database

const doctors = [

    // CARDIOLOGY

    {
        id: 1,
        name: "Dr. Meena Sharma",
        specialty: "Cardiology",
        qualification: "MBBS, MD, DM Cardiology",
        experience: 12,
        fee: 400,
        days: ["Monday", "Wednesday", "Friday"],
        startTime: "10:00",
        endTime: "13:00",
        languages: ["English", "Tamil"],
        photo: "https://randomuser.me/api/portraits/women/44.jpg"
    },

    {
        id: 2,
        name: "Dr. Arun Kumar",
        specialty: "Cardiology",
        qualification: "MBBS, MD Cardiology",
        experience: 15,
        fee: 500,
        days: ["Tuesday", "Thursday", "Saturday"],
        startTime: "09:00",
        endTime: "12:00",
        languages: ["English", "Tamil"],
        photo: "https://randomuser.me/api/portraits/men/32.jpg"
    },

    {
        id: 3,
        name: "Dr. Priya Raj",
        specialty: "Cardiology",
        qualification: "MBBS, DM Cardiology",
        experience: 8,
        fee: 350,
        days: ["Monday", "Tuesday", "Friday"],
        startTime: "14:00",
        endTime: "17:00",
        languages: ["English", "Tamil"],
        photo: "https://randomuser.me/api/portraits/women/68.jpg"
    },


    // NEUROLOGY

    {
        id: 4,
        name: "Dr. Rahul Verma",
        specialty: "Neurology",
        qualification: "MBBS, MD, DM Neurology",
        experience: 14,
        fee: 600,
        days: ["Monday", "Wednesday", "Saturday"],
        startTime: "10:00",
        endTime: "13:00",
        languages: ["English", "Hindi"],
        photo: "https://randomuser.me/api/portraits/men/45.jpg"
    },

    {
        id: 5,
        name: "Dr. Sneha Reddy",
        specialty: "Neurology",
        qualification: "MBBS, MD Neurology",
        experience: 9,
        fee: 450,
        days: ["Tuesday", "Thursday", "Friday"],
        startTime: "09:00",
        endTime: "12:00",
        languages: ["English", "Tamil"],
        photo: "https://randomuser.me/api/portraits/women/25.jpg"
    },

    {
        id: 6,
        name: "Dr. Karthik Raj",
        specialty: "Neurology",
        qualification: "MBBS, DM Neurology",
        experience: 11,
        fee: 550,
        days: ["Monday", "Thursday", "Saturday"],
        startTime: "14:00",
        endTime: "17:00",
        languages: ["English", "Tamil"],
        photo: "https://randomuser.me/api/portraits/men/52.jpg"
    },


    // DERMATOLOGY

    {
        id: 7,
        name: "Dr. Anjali Sharma",
        specialty: "Dermatology",
        qualification: "MBBS, MD Dermatology",
        experience: 7,
        fee: 300,
        days: ["Monday", "Wednesday", "Friday"],
        startTime: "09:00",
        endTime: "12:00",
        languages: ["English", "Tamil"],
        photo: "https://randomuser.me/api/portraits/women/50.jpg"
    },

    {
        id: 8,
        name: "Dr. Vikram Singh",
        specialty: "Dermatology",
        qualification: "MBBS, MD Skin",
        experience: 13,
        fee: 450,
        days: ["Tuesday", "Thursday", "Saturday"],
        startTime: "10:00",
        endTime: "13:00",
        languages: ["English", "Hindi"],
        photo: "https://randomuser.me/api/portraits/men/60.jpg"
    },

    {
        id: 9,
        name: "Dr. Divya Kumar",
        specialty: "Dermatology",
        qualification: "MBBS, DDVL",
        experience: 6,
        fee: 250,
        days: ["Monday", "Tuesday", "Friday"],
        startTime: "14:00",
        endTime: "17:00",
        languages: ["English", "Tamil"],
        photo: "https://randomuser.me/api/portraits/women/33.jpg"
    },


    // ORTHOPEDICS

    {
        id: 10,
        name: "Dr. Suresh Kumar",
        specialty: "Orthopedics",
        qualification: "MBBS, MS Orthopedics",
        experience: 16,
        fee: 500,
        days: ["Monday", "Wednesday", "Saturday"],
        startTime: "09:00",
        endTime: "12:00",
        languages: ["English", "Tamil"],
        photo: "https://randomuser.me/api/portraits/men/75.jpg"
    },

    {
        id: 11,
        name: "Dr. Kavitha Raj",
        specialty: "Orthopedics",
        qualification: "MBBS, MS Ortho",
        experience: 10,
        fee: 400,
        days: ["Tuesday", "Thursday", "Friday"],
        startTime: "10:00",
        endTime: "13:00",
        languages: ["English", "Tamil"],
        photo: "https://randomuser.me/api/portraits/women/55.jpg"
    },

    {
        id: 12,
        name: "Dr. Naveen Kumar",
        specialty: "Orthopedics",
        qualification: "MBBS, DNB Orthopedics",
        experience: 12,
        fee: 450,
        days: ["Monday", "Thursday", "Saturday"],
        startTime: "14:00",
        endTime: "17:00",
        languages: ["English", "Tamil"],
        photo: "https://randomuser.me/api/portraits/men/70.jpg"
    },


    // PEDIATRICS

    {
        id: 13,
        name: "Dr. Lakshmi Priya",
        specialty: "Pediatrics",
        qualification: "MBBS, MD Pediatrics",
        experience: 11,
        fee: 350,
        days: ["Monday", "Wednesday", "Friday"],
        startTime: "10:00",
        endTime: "13:00",
        languages: ["English", "Tamil"],
        photo: "https://randomuser.me/api/portraits/women/65.jpg"
    },

    {
        id: 14,
        name: "Dr. Sanjay Kumar",
        specialty: "Pediatrics",
        qualification: "MBBS, DCH",
        experience: 8,
        fee: 300,
        days: ["Tuesday", "Thursday", "Saturday"],
        startTime: "09:00",
        endTime: "12:00",
        languages: ["English", "Tamil"],
        photo: "https://randomuser.me/api/portraits/men/20.jpg"
    },

    {
        id: 15,
        name: "Dr. Nisha Devi",
        specialty: "Pediatrics",
        qualification: "MBBS, MD Child Health",
        experience: 9,
        fee: 400,
        days: ["Monday", "Tuesday", "Friday"],
        startTime: "14:00",
        endTime: "17:00",
        languages: ["English", "Tamil"],
        photo: "https://randomuser.me/api/portraits/women/28.jpg"
    },


    // GENERAL MEDICINE

    {
        id: 16,
        name: "Dr. Rajesh Kumar",
        specialty: "General Medicine",
        qualification: "MBBS, MD General Medicine",
        experience: 18,
        fee: 400,
        days: ["Monday", "Wednesday", "Saturday"],
        startTime: "09:00",
        endTime: "12:00",
        languages: ["English", "Tamil"],
        photo: "https://randomuser.me/api/portraits/men/40.jpg"
    },

    {
        id: 17,
        name: "Dr. Swathi Raj",
        specialty: "General Medicine",
        qualification: "MBBS, MD Medicine",
        experience: 7,
        fee: 250,
        days: ["Tuesday", "Thursday", "Friday"],
        startTime: "10:00",
        endTime: "13:00",
        languages: ["English", "Tamil"],
        photo: "https://randomuser.me/api/portraits/women/40.jpg"
    },

    {
        id: 18,
        name: "Dr. Prakash Kumar",
        specialty: "General Medicine",
        qualification: "MBBS, MD Internal Medicine",
        experience: 13,
        fee: 350,
        days: ["Monday", "Thursday", "Saturday"],
        startTime: "14:00",
        endTime: "17:00",
        languages: ["English", "Tamil"],
        photo: "https://randomuser.me/api/portraits/men/55.jpg"
    }

];
