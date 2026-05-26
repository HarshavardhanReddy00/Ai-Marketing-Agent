const express = require('express')

const router = express.Router()

const upload = require(
  '../middleware/uploadMiddleware'
)

const {
  analyzeMarketing,
  getAllContent,
} = require(
  '../controllers/marketingController'
)

router.post(
  '/analyze',
  upload.single('file'),
  analyzeMarketing
)

router.get(
  '/history',
  getAllContent
)

module.exports = router