const path = require('path');
const crypto = require('crypto');
const express = require('express');
const session = require('express-session');
const { createDatabase } = require('./database');
const { UserService } = require('./userService');
const { AppointmentService } = require('./appointmentService');

const PORT = 3000;
const HOURS = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];

const database = createDatabase('salon.db');
const userService = new UserService(database);
const appointmentService = new AppointmentService(database);

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));
app.use(express.static(path.join(__dirname, '../public')));
app.use(express.urlencoded({ extended: false }));
app.use(session({
  secret: crypto.randomUUID(),
  resave: false,
  saveUninitialized: false,
}));

function requireLogin(req, res, next) {
  if (!req.session.userId) {
    return res.redirect('/login');
  }
  next();
}

function showAppointments(req, res, error) {
  res.render('appointments', {
    error,
    hours: HOURS,
    email: req.session.email,
    treatments: database.prepare('SELECT * FROM treatments').all(),
    appointments: appointmentService.getByUser(req.session.userId),
  });
}

app.get('/', (req, res) => res.redirect('/appointments'));

app.get('/register', (req, res) => res.render('register', { error: null }));

app.post('/register', (req, res) => {
  try {
    userService.register(req.body.email, req.body.password);
    res.redirect('/login');
  } catch (error) {
    res.render('register', { error: error.message });
  }
});

app.get('/login', (req, res) => res.render('login', { error: null }));

app.post('/login', (req, res) => {
  try {
    const user = userService.login(req.body.email, req.body.password);
    req.session.userId = user.id;
    req.session.email = user.email;
    res.redirect('/appointments');
  } catch (error) {
    res.render('login', { error: error.message });
  }
});

app.post('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/login'));
});

app.get('/appointments', requireLogin, (req, res) => showAppointments(req, res, null));

app.post('/appointments', requireLogin, (req, res) => {
  try {
    const startTime = `${req.body.date}T${req.body.time}`;
    appointmentService.book(req.session.userId, req.body.treatmentId, startTime);
    res.redirect('/appointments');
  } catch (error) {
    showAppointments(req, res, error.message);
  }
});

app.post('/appointments/:id/cancel', requireLogin, (req, res) => {
  try {
    appointmentService.cancel(req.params.id, req.session.userId);
    res.redirect('/appointments');
  } catch (error) {
    showAppointments(req, res, error.message);
  }
});

app.listen(PORT, () => console.log(`Aplikacija radi na http://localhost:${PORT}`));
