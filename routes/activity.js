const express = require('express');
const router = express.Router();
const Activity = require('../models/Activity');
const { isAuth } = require('../middleware/auth');

router.get('/', isAuth, async (req,res)=>{
  try {
    const activities = await Activity.find()
      .sort({ createdAt: -1 })     // latest first
      .limit(20)                   // show last 20 activities
      .populate('user')            // get user name
      .populate('session');        // optional, session details
    res.render('activity_feed', { activities });
  } catch(err) {
    console.error(err);
    res.send('Error loading activity feed');
  }
});

module.exports = router;
