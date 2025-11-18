const express = require('express');

const router = express.Router();
const db = require('../api/episodes');

router.get('/episodes', db.getAllEpisodes);
router.get('/episodes/:id', db.getEpisodeById);
router.get('/episodes/number/:number', db.getEpisodeByNumber);
router.post('/episodes', db.createEpisode);
router.put('/episodes/:id', db.updateEpisode);
router.delete('/episodes/:id', db.deleteEpisode);

module.exports = router;
