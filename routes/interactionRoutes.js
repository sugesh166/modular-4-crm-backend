const express = require('express');
const { addInteraction, getInteractions } = require('../controllers/interactionController');


const router = express.Router();


router.post('/', addInteraction);
router.get('/', getInteractions);


module.exports = router;