const service = require('../services/countries.service');

// GET /api/countries
async function getAll(req, res, next) {
  try {
    const data = await service.fetchAllCountries();
    res.json(data);
  } catch (err) {
    next(err);
  }
}

// GET /api/countries/region/:region
async function getByRegion(req, res, next) {
  try {
    const { region } = req.params;

    if (!region) {
      return res.status(400).json({ message: 'Region is required' });
    }

    const data = await service.fetchByRegion(region);
    res.json(data);
  } catch (err) {
    next(err);
  }
}

// GET /api/countries/name/:name
async function getByName(req, res, next) {
  try {
    const { name } = req.params;

    if (!name) {
      return res.status(400).json({ message: 'Name is required' });
    }

    const data = await service.fetchByName(name);
    res.json(data);
  } catch (err) {
    // Custom 404 dari API eksternal
    if (err.response?.status === 404) {
      return res
        .status(404)
        .json({ message: `Country '${req.params.name}' not found` });
    }

    next(err);
  }
}

module.exports = {
  getAll,
  getByRegion,
  getByName,
};
