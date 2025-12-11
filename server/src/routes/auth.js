const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const crypto = require('crypto');
const bcrypt = require('bcrypt')


// Register
router.post('/register', async (req, res) => {
try {
const { email, password,fullname } = req.body;
if (!email || !password || !fullname) return res.status(400).json({ message: `email+password required ${email} ${fullname}` });


const existing = await User.findOne({ email });
if (existing) return res.status(400).json({ message: 'user exists' });


const saltRounds = 12;
const passwordHash = await bcrypt.hash(password, saltRounds);


// generate a KDF salt that client will use to derive encryption key
const kdfSalt = crypto.randomBytes(16).toString('base64');


const user = new User({ email ,passwordHash,fullname, kdfSalt });
await user.save();


const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

res.json({
  token,
  user: {
    id: user._id,
    email: user.email,
    fullname: user.fullname,   // ADD THIS
    kdfSalt: user.kdfSalt
  }
});


} catch (err) {
console.error(err);
res.status(500).json({ message: 'server error' });
}
});


// Login
router.post('/login', async (req, res) => {
try {
const { email, password } = req.body;
const user = await User.findOne({ email });
if (!user) return res.status(400).json({ message: 'invalid credentials' });


const ok = await bcrypt.compare(password, user.passwordHash);
if (!ok) return res.status(400).json({ message: 'invalid credentials' });


const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });


res.json({
  token,
  user: {
    id: user._id,
    email: user.email,
    fullname: user.fullname,   // <-- ADD THIS
    kdfSalt: user.kdfSalt
  }
});

} catch (err) {
console.error(err);
res.status(500).json({ message: 'server error' });
}
});


module.exports = router;