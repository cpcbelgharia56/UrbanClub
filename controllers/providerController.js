const fs = require('fs');
const path = require('path');
const Provider = require('../models/Provider');

// Register provider
exports.registerProvider = async (req, res) => {
  try {
    const { name,email, password, contact, role } = req.body;

    const provider = await Provider.create({
      name,
      email,
      password,
      contact,
      role,  
    });

    res.status(201).json({message: 'success', data: provider});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// Login
exports.loginProvider = async (req, res) => {
  const { email, password } = req.body;
  try {
    const provider = await Provider.find({ email : email, password: password});
    if (provider.length == 0) 
      return res.status(400).json({ message: 'Invalid credentials' });
    else
      res.json({ message: 'success', data: provider[0] });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all providers
exports.getAllProviders = async (req, res) => {
  try {
    const providers = await Provider.find();

    const fullUrl = req.protocol + '://' + req.get('host'); // e.g. http://localhost:5000

    const updatedProviders = providers.map(prod => ({
      ...prod._doc,
      image: `${fullUrl}/uploads/${prod.image}`
    }));

    res.json(updatedProviders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// Get provider by ID
exports.getProviderById = async (req, res) => {
  try {
    const provider= await Provider.findById(req.params.id).populate('createdBy', 'name email');
    if (!provider) return res.status(404).json({ message: 'Provider not found' });

    const fullUrl = req.protocol + '://' + req.get('host'); // e.g. http://localhost:5000

    const updatedProvider = {
      ...provider._doc,
      image: `${fullUrl}/uploads/${provider.image}`
    };

    res.json(updatedProvider);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.searchProvidersByName = async (req, res) => {
  try {
    const { name } = req.params;
    const providers = await Provider.find({
      name: { $regex: name, $options: 'i' }
    }).populate('createdBy', 'name email');

    if (providers.length === 0) {
      return res.status(404).json({ message: 'No records found', records: 0 });
    }

    const fullUrl = req.protocol + '://' + req.get('host');

    const updatedProviders = providers.map(prod => ({
      ...prod._doc,
      image: `${fullUrl}/uploads/${prod.image}`
    }));

    res.json({
      records: updatedProviders.length,
      providers: updatedProviders
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



// Update provider (update but image not delete from folder when update image)
/*
exports.updateProvider = async (req, res) => {
  try {
    const updateData = req.body;
    if (req.file) updateData.image = req.file.filename;

    const updated = await Provider.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
*/

// Update provider(when update image then remove old images from folder)
exports.updateProvider = async (req, res) => {
  try {
    const provider = await Provider.findById(req.params.id);

    if (!provider) return res.status(404).json({ message: 'Provider not found' });

    // If new image uploaded, delete old one
    if (req.file) {
      const oldImagePath = path.join(__dirname, '..', 'uploads', provider.image);
      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
    }

    // Update provider
    const updateData = {
      ...req.body,
      ...(req.file && { image: req.file.filename })
    };

    const updateProvider = await Provider.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json({message: 'success', data: updateProvider});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete provider
exports.deleteProvider = async (req, res) => {
  try {
    await Provider.findByIdAndDelete(req.params.id);
    res.json({ message: 'Provider deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
