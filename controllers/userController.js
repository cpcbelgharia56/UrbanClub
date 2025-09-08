const User = require('../models/User');
//const bcrypt = require('bcryptjs');
//const jwt = require('jsonwebtoken');

// Register
exports.registerUser = async (req, res) => {
  const { name, email, password, contact } = req.body;
  try {
    const exists = await User.find({ email });
    if (exists.length>0) return res.status(400).json({ message: 'User already exists' });

    //const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password, contact });

   // const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({ user : user});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Login
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.find({ email });
    console.log(28, user)
    if (user.length == 0) return res.status(400).json({ message: 'Invalid credentials' });

   // Just compare strings directly
    if (password !== user[0].password) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    res.json({ message: 'success', user : user[0]});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get All Users
exports.getAllUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

// Get Userbyid
exports.getUser = async (req, res) => {
  const id = req.user.id;
  const user = await User.findById(id)
  res.json(user);
};

// Update User
exports.updateUser = async (req, res) => {
  try {
    const updated = await User.findByIdAndUpdate(req.user.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete User
exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.user.id);
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};