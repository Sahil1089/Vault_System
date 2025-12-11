const mongoose = require("mongoose");

const EncryptedField = {
  iv: String,
  content: String,
  tag: String,
};

const VaultItemSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    username:EncryptedField,
    password:EncryptedField,
    url: { type: String },
    notes: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("VaultItem", VaultItemSchema);
