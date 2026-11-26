
const express = require('express')
const { startDemo } = require('../controllers/demoController')

const router = express.Router()

router.post('/start', startDemo)

module.exports = router
