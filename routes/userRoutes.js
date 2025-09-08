const express = require('express');
const {
  registerUser,
  loginUser,
  getAllUsers,
  updateUser,
  deleteUser,
  getUser
} = require('../controllers/userController');

//const protect = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/users',  getAllUsers);
router.get('/getuser',  getUser);
router.put('/update',  updateUser);
router.delete('/delete',  deleteUser);

module.exports = router;