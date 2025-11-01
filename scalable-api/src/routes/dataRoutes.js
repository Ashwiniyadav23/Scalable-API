const express = require('express');
const router = express.Router();
const dataController = require('../controllers/dataController');

router.post('/post', dataController.createData);

router.get('/getAll', dataController.getAllData);

router.get('/getById/:id', dataController.getDataById);

module.exports = router;