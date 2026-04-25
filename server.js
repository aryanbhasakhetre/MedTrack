/*
 * MedTrack — Backend Server
 * REST API for appointment management
 * Author: Aryan Bhasakhetre
 */

const express = require('express');
const cors    = require('cors');
const app     = express();

app.use(cors());
app.use(express.json());

// ─── In-memory store (replace with Firebase/MongoDB in production) ───
let appointments = [];
let users        = [];
let nextId       = 1;

// ─── USERS ───────────────────────────────────────────────────────────

// Register user
app.post('/api/users/register', (req, res) => {
  const { name, email, role } = req.body; // role: 'patient' | 'doctor'
  if (!name || !email || !role) {
    return res.status(400).json({ error: 'name, email, role are required' });
  }
  const exists = users.find(u => u.email === email);
  if (exists) return res.status(409).json({ error: 'User already exists' });

  const user = { id: nextId++, name, email, role, createdAt: new Date() };
  users.push(user);
  res.status(201).json({ message: 'User registered', user });
});

// Get user by email
app.get('/api/users/:email', (req, res) => {
  const user = users.find(u => u.email === req.params.email);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

// ─── APPOINTMENTS ─────────────────────────────────────────────────────

// Book appointment
app.post('/api/appointments', (req, res) => {
  const { patientId, doctorId, date, time, reason } = req.body;
  if (!patientId || !doctorId || !date || !time) {
    return res.status(400).json({ error: 'patientId, doctorId, date, time are required' });
  }

  // Check for doctor double-booking
  const conflict = appointments.find(
    a => a.doctorId === doctorId && a.date === date && a.time === time && a.status !== 'cancelled'
  );
  if (conflict) {
    return res.status(409).json({ error: 'Doctor already booked at this time slot' });
  }

  const appt = {
    id: nextId++,
    patientId,
    doctorId,
    date,
    time,
    reason: reason || '',
    status: 'pending',      // pending | confirmed | cancelled | completed
    createdAt: new Date()
  };
  appointments.push(appt);
  res.status(201).json({ message: 'Appointment booked', appointment: appt });
});

// Get appointments for a patient
app.get('/api/appointments/patient/:patientId', (req, res) => {
  const result = appointments
    .filter(a => a.patientId === parseInt(req.params.patientId))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json(result);
});

// Get appointments for a doctor
app.get('/api/appointments/doctor/:doctorId', (req, res) => {
  const result = appointments
    .filter(a => a.doctorId === parseInt(req.params.doctorId))
    .sort((a, b) => new Date(a.date + ' ' + a.time) - new Date(b.date + ' ' + b.time));
  res.json(result);
});

// Update appointment status (confirm / cancel / complete)
app.patch('/api/appointments/:id/status', (req, res) => {
  const { status } = req.body;
  const validStatuses = ['pending', 'confirmed', 'cancelled', 'completed'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: `status must be one of: ${validStatuses.join(', ')}` });
  }

  const appt = appointments.find(a => a.id === parseInt(req.params.id));
  if (!appt) return res.status(404).json({ error: 'Appointment not found' });

  appt.status    = status;
  appt.updatedAt = new Date();
  res.json({ message: 'Status updated', appointment: appt });
});

// Cancel appointment
app.delete('/api/appointments/:id', (req, res) => {
  const appt = appointments.find(a => a.id === parseInt(req.params.id));
  if (!appt) return res.status(404).json({ error: 'Appointment not found' });
  appt.status = 'cancelled';
  res.json({ message: 'Appointment cancelled' });
});

// ─── HEALTH CHECK ─────────────────────────────────────────────────────
app.get('/', (req, res) => res.json({ status: 'MedTrack API running' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`MedTrack server running on port ${PORT}`));
