const express = require('express');
const router = express.Router();
const { addUser, getAllUsers, getOneUser, miseAjourUser, deleteUser } = require('../controllers/user.controller')


//post pour enregistrer
router.post('/add', addUser);
router.get('/all', getAllUsers);
router.get('/:id', getOneUser);
router.put('/:id', miseAjourUser);
router.delete('/:id', deleteUser);

module.exports = router;