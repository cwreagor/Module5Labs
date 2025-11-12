const express = require("express");
const router = express.Router();

router.get('/', (req, res) => {
  const max = parseInt(req.query.max);
  const min = req.query.min ? parseInt(req.query.min) : 0;

  if (isNaN(max)) {
    return res.status(400).send('Error: Please provide a valid "max" query parameter.');
  }

  if (isNaN(min)) {
    return res.status(400).send('Error: "min" must be a valid number.');
  }

  if (min >= max) {
    return res.status(400).send('Error: "min" must be less than "max".');
  }

  const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;

  res.json({ random: randomNum });
});

module.exports = router;