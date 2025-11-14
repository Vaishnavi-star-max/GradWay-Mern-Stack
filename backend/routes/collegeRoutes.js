const express = require('express');
const router = express.Router();
const { getAll, getOne, filter, compareColleges } = require('../controllers/collegeController');

router.get('/', getAll);
router.get('/:id', getOne);
router.get('/filter', filter);

// Compare (expects { ids: [] })
router.post('/compare', compareColleges);

module.exports = router;
