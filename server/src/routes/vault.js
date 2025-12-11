const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const VaultItem = require("../models/VaultItem");
const {encrypt, decrypt} = require("../utils/encryption");


// Create a new vault item
router.post("/", auth, async (req, res) => {
  try {
    const { title, username, password, url, notes } = req.body;
    if (!title) return res.status(400).json({ message: "Title is required" });

  



  const item = new VaultItem({
      user: req.user._id,
      title,
      username: encrypt(username),
      password: encrypt(password),
      url,
      notes,
      
    });


    await item.save();
    res.json({ message: "saved", id: item._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// List all items for user
router.get("/", auth, async (req, res) => {
  try {
    const items = await VaultItem.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    // get decrypt 
const decrypted = items.map((i) => ({
      id: i._id,
      title: i.title,
     username: i.username ? decrypt(i.username) : null,
      password: i.password ? decrypt(i.password) : null,
      url: i.url,
      notes: i.notes,
      createdAt: i.createdAt,
    }));


    res.json(decrypted);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Delete an item
router.delete("/:id", auth, async (req, res) => {
  try {
    const item = await VaultItem.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!item) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


// Delete all vault items for user
router.delete("/delete-all", auth, async (req, res) => {
  await VaultItem.deleteMany({ user: req.user });
  res.json({ message: "All vault items deleted" });
});

// delete user account and all their vault items
router.delete("/delete-account", auth, async (req, res) => {
  await User.deleteOne({ _id: req.user });
  await VaultItem.deleteMany({ user: req.user });
  res.json({ message: "Account deleted" });
});



module.exports = router;
