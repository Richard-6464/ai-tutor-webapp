var express = require('express');
var axios = require("axios");
var router = express.Router();
const { getCollection } = require('../models/db');

/* GET home page. */
router.get('/', function (req, res, next) {
  res.redirect('/signup'); // Automatically send them to signup to kick off the app flow
});

router.get('/signup', function (req, res) {
  res.render('signup', { error: null });
});

router.post('/signup', async function (req, res) {
  const usersCollection = getCollection('users');

  if (req.body.password.length < 8) {
    return res.render('signup', { error: "Password must be at least 8 characters long" });
  }

  try {
    const checkUser = await usersCollection.findOne({ username: req.body.username });
    if (checkUser) {
      return res.render('signup', { error: "Username is already taken" });
    }

    const newUser = {
      username: req.body.username,
      email: req.body.email,
      password: req.body.password
    };

    await usersCollection.insertOne(newUser);
    res.redirect('/signin');
  } catch (error) {
    res.status(500).send("Signup error occurred.");
  }
});

router.get('/signin', function (req, res) {
  res.render('signin', { error: null });
});

router.post('/signin', async function (req, res) {
  const usersCollection = getCollection('users');

  try {
    const user = await usersCollection.findOne({ username: req.body.username, password: req.body.password });
    if (!user) {
      return res.render('signin', { error: "Invalid username or password" });
    }

    // Set up your session tracking values matching your dashboard template
    req.session.userId = user._id;
    req.session.username = user.username;

    res.redirect('/dashboard');
  } catch (error) {
    res.status(500).send("Signin error occurred.");
  }
});

router.get('/dashboard', function (req, res) {
  if (!req.session.userId) {
    return res.redirect('/signin');
  }
  res.render('dashboard', {
    username: req.session.username,
    explanation: null,
    message: null
  });
});

router.get('/logout', function (req, res) {
  req.session.destroy(function () {
    res.redirect('/signin');
  });
});

/* AI Tutor Route (Updated with the fast gemini-2.5-flash model link) */
router.post('/ask-tutor', async function (req, res) {
  if (!req.session.userId) {
    return res.redirect('/signin');
  }

  try {
    const promptText = `Answer this question about ${req.body.subject}: ${req.body.question}`;

    // Using the ultra-stable, faster gemini-2.5-flash model path
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`;

    const response = await axios.post(url, {
      contents: [{
        parts: [{ text: promptText }]
      }]
    });

    const aiAnswer = response.data.candidates[0].content.parts[0].text;

    // Rendering exactly matching your dashboard variables
    res.render('dashboard', {
      username: req.session.username,
      explanation: aiAnswer,
      message: null
    });
  } catch (error) {
    console.error("Gemini API Error details:", error?.response?.data || error.message);
    res.render('dashboard', {
      username: req.session.username,
      explanation: "There was an issue retrieving feedback from the tutor. Please try again.",
      message: null
    });
  }
});

router.post('/update-password', async function (req, res) {
  if (!req.session.userId) {
    return res.redirect('/signin');
  }

  const usersCollection = getCollection('users');

  try {
    await usersCollection.updateOne(
      { username: req.session.username },
      { $set: { password: req.body.newPassword } }
    );

    res.render('dashboard', {
      username: req.session.username,
      explanation: null,
      message: "Password updated!"
    });
  } catch (error) {
    res.status(500).send("Error occurred when updating data");
  }
});

router.post('/delete-account', async function (req, res) {
  if (!req.session.userId) {
    return res.redirect('/signin');
  }

  const usersCollection = getCollection('users');

  try {
    await usersCollection.deleteOne({ username: req.session.username });

    req.session.destroy();
    res.redirect('/signup');
  } catch (error) {
    res.status(500).send("Error occurred when deleting data");
  }
});

module.exports = router;