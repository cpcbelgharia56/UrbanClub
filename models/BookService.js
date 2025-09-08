const mongoose = require('mongoose');

const bookServicesSchema = new mongoose.Schema({
  userid: { type: String, required: true,ref:'User' },
  serviceid: { type: String, required: true, ref:'Services' },
  datetime: { type: String, required: true },
  status: { type: String, default: 'Pending' },
}, { timestamps: true });

module.exports = mongoose.model('BookServices', bookServicesSchema);