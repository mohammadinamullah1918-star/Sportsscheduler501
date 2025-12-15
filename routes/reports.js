const express = require('express');
const router = express.Router();
const Session = require('../models/Session');
const { isAuth, isAdmin } = require('../middleware/auth');

router.get('/', isAuth, isAdmin, async (req, res) => {
  try {
    const { from, to } = req.query;

    // Convert query strings to Date objects, fallback to default range
    const start = from ? new Date(from) : new Date(0);
    const end = to ? new Date(to) : new Date();

    // Fetch sessions in the date range, exclude cancelled
    const sessions = await Session.find({
      dateTime: { $gte: start, $lte: end },
      status: { $ne: 'cancelled' }
    }).populate('sport').populate('createdBy');

    // Quick statistics
    const totalSessions = sessions.length;
    const mySessions = sessions.filter(s => s.createdBy?._id.toString() === req.session.user.id).length;
    const joinedSessions = sessions.filter(s => s.players.some(p => p.userId.toString() === req.session.user.id)).length;

    // Popularity per sport
    const popMap = {}; // sportName -> total players
    sessions.forEach(s => {
      const sportName = s.sport ? s.sport.name : 'Unknown';
      popMap[sportName] = (popMap[sportName] || 0) + s.players.length;
    });

    res.render('reports', {
      totalSessions,
      mySessions,
      joinedSessions,
      popMap,
      from: start,
      to: end
    });
  } catch (err) {
    console.error(err);
    res.send('Error loading reports');
  }
});

module.exports = router;
