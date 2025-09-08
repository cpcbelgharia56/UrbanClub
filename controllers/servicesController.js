const Services = require('../models/Services');
//const bcrypt = require('bcryptjs');
//const jwt = require('jsonwebtoken');

// Create Services
exports.createServices = async (req, res) => {
  const { name, price, description } = req.body;
  try {
   // const exists = await Services.findOne({ email });
    //if (exists) return res.status(400).json({ message: 'User already exists' });

    //const hashedPassword = await bcrypt.hash(password, 10);
    const services = await Services.create({  name, price, description});

   // const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({services : services});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



// Get AllServices
exports.getAllServices = async (req, res) => {
  const services= await Services.find();
  res.json(services);
};

// Get Servicesbyid
exports.getServices = async (req, res) => {
  const id = req.params.id;
  const services = await Services.findById(id)
  res.json(services);
};

// Update Services
exports.updateServices = async (req, res) => {
  try {
    const updated = await Services.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete Services
exports.deleteServices = async (req, res) => {
  try {
    await Services.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};