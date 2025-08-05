// const { sorter } = require('../utils');
// const starWarsController = require('../controllers/starWars');
import { sorter } from '../utils.mjs';
import starWarsController from '../controllers/starWars.mjs';

// const router = require('express').Router();
import express from 'express';
const router = express.Router();

router.get('/planets', getPlanets);
router.get('/people', getPeople);

// module.exports = router;
export default router;


async function getPlanets(req, res) {
  const {
    sortBy,
    replacePeopleNames = 'true',
  } = req.query;

  let planetList;
  try {
    if (replacePeopleNames === 'true') {
      planetList = await starWarsController.getPlanetsWithResidents();
    } else {
      const planets = await starWarsController.getPlanets();
      planetList = Object.values(planets);
    }

    if (sortBy) {
      sorter(sortBy, planetList);
    }

    res.json(planetList);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}

async function getPeople(req, res) {
  const { sortBy } = req.query;

  try {
    const people = await starWarsController.getPeople();
    const peopleList = Object.values(people);

    if (sortBy) {
      sorter(sortBy, peopleList);
    }

    res.json(peopleList);
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: e.message });
  }
}
