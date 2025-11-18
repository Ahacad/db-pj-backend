const { poolread, poolwrite } = require('../pool');

const getAllEpisodes = async (request, response) => {
  try {
    const results = await poolread('episodes')
      .select('*')
      .orderBy('episode_number', 'asc');
    response.status(200).json(results);
  } catch (error) {
    console.error('Error fetching episodes:', error);
    response.status(500).json({ error: error.message });
  }
};

const getEpisodeById = async (request, response) => {
  try {
    const id = parseInt(request.params.id);
    const results = await poolread('episodes')
      .where({ id })
      .first();

    if (!results) {
      response.status(404).json({ error: 'Episode not found' });
      return;
    }
    response.status(200).json(results);
  } catch (error) {
    console.error('Error fetching episode:', error);
    response.status(500).json({ error: error.message });
  }
};

const getEpisodeByNumber = async (request, response) => {
  try {
    const episodeNumber = request.params.number;
    const results = await poolread('episodes')
      .where({ episode_number: episodeNumber })
      .first();

    if (!results) {
      response.status(404).json({ error: 'Episode not found' });
      return;
    }
    response.status(200).json(results);
  } catch (error) {
    console.error('Error fetching episode:', error);
    response.status(500).json({ error: error.message });
  }
};

const createEpisode = async (request, response) => {
  try {
    const {
      episode_number,
      title,
      description,
      audio_url,
      duration,
      track_listing
    } = request.body;

    const [id] = await poolwrite('episodes')
      .insert({
        episode_number,
        title,
        description,
        audio_url,
        duration,
        track_listing
      });

    const newEpisode = await poolread('episodes').where({ id }).first();
    response.status(201).json(newEpisode);
  } catch (error) {
    console.error('Error creating episode:', error);
    response.status(500).json({ error: error.message });
  }
};

const updateEpisode = async (request, response) => {
  try {
    const id = parseInt(request.params.id);
    const {
      episode_number,
      title,
      description,
      audio_url,
      duration,
      track_listing
    } = request.body;

    const updated = await poolwrite('episodes')
      .where({ id })
      .update({
        episode_number,
        title,
        description,
        audio_url,
        duration,
        track_listing
      });

    if (updated === 0) {
      response.status(404).json({ error: 'Episode not found' });
      return;
    }

    const updatedEpisode = await poolread('episodes').where({ id }).first();
    response.status(200).json(updatedEpisode);
  } catch (error) {
    console.error('Error updating episode:', error);
    response.status(500).json({ error: error.message });
  }
};

const deleteEpisode = async (request, response) => {
  try {
    const id = parseInt(request.params.id);
    const deleted = await poolwrite('episodes')
      .where({ id })
      .delete();

    if (deleted === 0) {
      response.status(404).json({ error: 'Episode not found' });
      return;
    }

    response.status(200).json({ message: 'Episode deleted successfully' });
  } catch (error) {
    console.error('Error deleting episode:', error);
    response.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllEpisodes,
  getEpisodeById,
  getEpisodeByNumber,
  createEpisode,
  updateEpisode,
  deleteEpisode,
};
