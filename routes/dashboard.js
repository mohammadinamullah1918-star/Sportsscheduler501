const express = require('express');
const router = express.Router();
const Session = require('../models/Session');
const Activity = require('../models/Activity');
const { isAuth } = require('../middleware/auth');

router.get('/', isAuth, async (req, res) => {
  try {
    // Quick statistics
    const totalSessions = await Session.countDocuments();
    const mySessions = await Session.countDocuments({ createdBy: req.session.user.id });
    const joinedSessions = await Session.countDocuments({ 'players.userId': req.session.user.id });
    
    // Latest 5 activities
    const activities = await Activity.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('user')
      .populate('session');

    // Latest 5 sessions for dashboard
    const latestSessions = await Session.find({ sport: { $ne: null } })
      .sort({ dateTime: -1 })
      .limit(5)
      .populate('sport');

    // All active sessions for Browse section
    const allSessions = await Session.find({ status: 'active' })
      .sort({ dateTime: 1 })
      .populate('sport')
      .populate('createdBy');

    res.render('dashboard', { totalSessions, mySessions, joinedSessions, activities, latestSessions, allSessions });
  } catch (err) {
    console.error(err);
    res.send('Error loading dashboard');
  }
});

module.exports = router;
