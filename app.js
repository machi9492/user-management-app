require('dotenv').config();
const express = require('express');
const session = require('express-session');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const path = require('path');
const { initDb, User } = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: process.env.SESSION_SECRET || 'keyboard cat',
  resave: false,
  saveUninitialized: true
}));
app.use(passport.initialize());
app.use(passport.session());

// Passport Configuration
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "/auth/google/callback"
  },
  (accessToken, refreshToken, profile, done) => {
    // Since the user wants any valid Gmail account to be an admin,
    // we just pass the profile along.
    return done(null, profile);
  }
));

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((obj, done) => done(null, obj));

// Auth Middleware
function ensureAuthenticated(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect('/');
}

// --- Routes ---

// Home / Login Page
app.get('/', (req, res) => {
  res.render('login', { user: req.user });
});

// Auth Routes
app.get('/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

app.get('/auth/google/callback',
  passport.authenticate('google', { failureRedirect: '/' }),
  (req, res) => {
    res.redirect('/admin/users');
  }
);

app.get('/logout', (req, res, next) => {
  req.logout((err) => {
    if (err) { return next(err); }
    res.redirect('/');
  });
});

// Admin Routes
app.get('/admin/users', ensureAuthenticated, async (req, res) => {
  try {
    const users = await User.findAll();
    res.render('dashboard', { users, user: req.user });
  } catch (err) {
    res.status(500).send('Error fetching users');
  }
});

app.get('/admin/add', ensureAuthenticated, (req, res) => {
  res.render('add', { user: req.user });
});

app.post('/admin/add', ensureAuthenticated, async (req, res) => {
  try {
    await User.create(req.body);
    res.redirect('/admin/users');
  } catch (err) {
    res.status(500).send('Error creating user');
  }
});

app.get('/admin/edit/:id', ensureAuthenticated, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).send('User not found');
    res.render('edit', { user: user, admin: req.user });
  } catch (err) {
    res.status(500).send('Error fetching user');
  }
});

app.post('/admin/edit/:id', ensureAuthenticated, async (req, res) => {
  try {
    await User.update(req.params.id, req.body);
    res.redirect('/admin/users');
  } catch (err) {
    res.status(500).send('Error updating user');
  }
});

app.post('/admin/delete/:id', ensureAuthenticated, async (req, res) => {
  try {
    await User.delete(req.params.id);
    res.redirect('/admin/users');
  } catch (err) {
    res.status(500).send('Error deleting user');
  }
});

// Initialize DB and Start Server
initDb().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error("Failed to initialize database:", err);
  process.exit(1);
});
