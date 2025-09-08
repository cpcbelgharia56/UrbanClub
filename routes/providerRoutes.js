const express = require('express');
const {
  registerProvider,
  loginProvider,
  getProviderById,
  getAllProviders,
  updateProvider,
  deleteProvider
  
} = require('../controllers/providerController');

const router = express.Router();

router.post('/register', registerProvider);
router.post('/login', loginProvider);
 router.get('/providers',  getAllProviders);
router.get('/getprovider/:id',  getProviderById);
 router.put('/update/:id', updateProvider);
 router.delete('/delete/:id', deleteProvider);

module.exports = router;
