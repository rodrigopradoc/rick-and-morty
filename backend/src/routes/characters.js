const express = require('express');
const { getCharacters, getCharacterById } = require('../services/rickAndMortyService');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const { name = '', page } = req.query;

    if (page !== undefined) {
      const pageNum = Number(page);
      if (!Number.isInteger(pageNum) || pageNum < 1) {
        return res.status(400).json({
          error: 'Invalid page parameter. Must be a positive integer.',
        });
      }
    }

    const pageNum = page ? Number(page) : 1;
    const data = await getCharacters({ name, page: pageNum });
    return res.json(data);
  } catch (err) {
    return next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const idNum = Number(id);

    if (!Number.isInteger(idNum) || idNum < 1) {
      return res.status(400).json({
        error: 'Invalid id parameter. Must be a positive integer.',
      });
    }

    const character = await getCharacterById(idNum);
    return res.json(character);
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
