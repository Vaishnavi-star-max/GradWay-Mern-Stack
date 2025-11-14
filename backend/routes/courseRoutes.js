const express = require('express');
const router = express.Router();
const { getAll, getOne, getByStream, compareCourses } = require('../controllers/courseController');

router.get('/', getAll);
router.get('/:id', getOne);
router.get('/stream/:streamName', getByStream);

// Compare (expects { ids: [] })
router.post('/compare', compareCourses);

module.exports = router;
