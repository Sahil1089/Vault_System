const mongoose = require('mongoose');


const UserSchema = new mongoose.Schema({
email: { type: String, required: true, unique: true },
fullname: { type: String, required: true },
passwordHash: { type: String, required: true },
// kdfSalt used by client to derive encryption key from password.
kdfSalt: { type: String, required: true },
}, { timestamps: true });


module.exports = mongoose.model('User', UserSchema);