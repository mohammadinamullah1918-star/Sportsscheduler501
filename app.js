require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const methodOverride = require('method-override');
const path = require('path');

const app = express();

// -------------------------------
// Connect to MongoDB
// -------------------------------
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('Mongo connect error:', err));

// -------------------------------
// View engine & static files
// -------------------------------
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// -------------------------------
// Body parser & method override
// -------------------------------
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

// -------------------------------
// Sessions
// -------------------------------
app.use(session({
  secret: process.env.SESSION_SECRET || 'secret',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
  cookie: { maxAge: 1000 * 60 * 60 * 24 } // 1 day
}));

// -------------------------------
// Make user available in views
// -------------------------------
app.use((req, res, next) => {
  res.locals.currentUser = req.session.user || null;
  next();
});

// -------------------------------
// Routes
// -------------------------------
const authRoutes = require('./routes/auth');
const sportRoutes = require('./routes/sports');
const sessionRoutes = require('./routes/sessions');
const reportRoutes = require('./routes/reports');
const activityRoutes = require('./routes/activity');  // <-- Activity feed
const DashboardController = require('./routes/dashboard');


app.use('/', authRoutes);
app.use('/sports', sportRoutes);
app.use('/sessions', sessionRoutes);
app.use('/reports', reportRoutes);
app.use('/activity', activityRoutes); // <-- Mount Activity route
app.use('/dashboard', DashboardController);
// -------------------------------
// Root redirect
// -------------------------------
app.get('/', (req, res) => res.redirect('/sessions'));

// -------------------------------
// Start server
// -------------------------------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server started on http://localhost:${PORT}`));
