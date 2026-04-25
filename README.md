# 🏥 MedTrack — Healthcare Appointment Management App

A mobile/web application that simplifies doctor-patient appointment scheduling, reduces no-shows, and improves transparency for both patients and healthcare providers. Built using AI-assisted development tools.

---

## 💡 Problem Statement

Booking and managing medical appointments is often fragmented — patients forget appointments, doctors have no visibility into cancellations, and both sides lack a clear communication channel. MedTrack solves this with a unified, transparent scheduling platform.

---

## ✨ Features

### For Patients
- 📅 Book, reschedule, or cancel appointments easily
- 🔔 Appointment reminders and status notifications
- 📋 View upcoming and past appointment history
- 💬 View doctor availability in real-time

### For Doctors
- 🗓️ Organized daily/weekly calendar of appointments
- ✅ Accept, reject, or reschedule patient bookings
- 📊 Dashboard with upcoming appointments at a glance
- 🔔 Notifications for new bookings and cancellations

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React Native / Flutter (AI-assisted) |
| Backend | Node.js + Express (AI-assisted) |
| Database | Firebase Firestore |
| Auth | Firebase Authentication |
| Notifications | Firebase Cloud Messaging |
| AI Tools Used | ChatGPT, Claude, Gemini (code gen + UI design) |

---

## 📂 Project Structure

```
medtrack-app/
├── frontend/
│   ├── screens/
│   │   ├── PatientDashboard.js
│   │   ├── DoctorDashboard.js
│   │   ├── BookAppointment.js
│   │   └── AppointmentHistory.js
│   └── App.js
├── backend/
│   ├── routes/
│   │   ├── appointments.js
│   │   └── users.js
│   └── server.js
├── screenshots/          ← Add your app screenshots here
└── README.md
```

---

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/aryanbhasakhetre/medtrack-app.git
cd medtrack-app

# Install frontend dependencies
cd frontend && npm install

# Install backend dependencies
cd ../backend && npm install

# Add your Firebase config to frontend/firebaseConfig.js
# Start backend
node server.js

# Start frontend
npm start
```

---

## 📌 Key Highlights
- Dual-role system: separate patient and doctor interfaces
- Real-time appointment status updates
- Clean, accessible UI designed for all age groups
- Reduces appointment no-shows and double-bookings

---

## 🔮 Future Improvements
- Video consultation integration (WebRTC)
- Prescription management module
- Multi-language support (Hindi, Marathi)
- Hospital-level admin dashboard

---

## 👤 Author

**Aryan Bhasakhetre**
B.E. EXTC — Atharva College of Engineering, Mumbai
[LinkedIn](https://linkedin.com/in/aryanbhasakhetre) | [GitHub](https://github.com/aryanbhasakhetre)

---

## 📄 License
MIT License
