const express = require('express');
const {
  createServices,
  getAllServices,
  updateServices,
  deleteServices,
  getServices
} = require('../controllers/servicesController');

//const protect = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/create', createServices);
router.get('/services',  getAllServices);
router.get('/getservices/:id',  getServices);
router.put('/update/:id',  updateServices);
router.delete('/delete/:id',  deleteServices);

module.exports = router;