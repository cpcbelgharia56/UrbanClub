const express = require('express');
const {
  bookServices,
  getAllBookServices,
  updateBookServices,
  deleteBookServices,
  getBookServices
} = require('../controllers/bookserviceController');

//const protect = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/book', bookServices);
router.get('/bookservices',  getAllBookServices);
router.get('/getsbookervices/:id',  getBookServices);
router.put('/update/:id',  updateBookServices);
router.delete('/delete/:id',  deleteBookServices);

module.exports = router;