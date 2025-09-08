const BookServices = require('../models/BookService');
//const bcrypt = require('bcryptjs');
//const jwt = require('jsonwebtoken');

// Book Services
exports.bookServices = async (req, res) => {
  const { userid, serviceid, datetime, status } = req.body;
  try {
   // const exists = await Services.findOne({ email });
    //if (exists) return res.status(400).json({ message: 'User already exists' });

    //const hashedPassword = await bcrypt.hash(password, 10);
    const bookservices = await BookServices.create({  userid, serviceid, datetime, status});

   // const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({ bookservices : bookservices});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



// Get AllServices
exports.getAllBookServices = async (req, res) => {
  const  bookservices= await BookServices.find();
  res.json( bookservices);
};

// Get Servicesbyid
exports.getBookServices = async (req, res) => {
  const id = req.params.id;
  const  bookservices = await BookServices.findById(id)
  res.json( bookservices);
};

// Update Services
exports.updateBookServices = async (req, res) => {
  try {
    const updated = await BookServices.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete Services
exports.deleteBookServices = async (req, res) => {
  try {
    await BookServices.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};