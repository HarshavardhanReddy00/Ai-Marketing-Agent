const mongoose = require('mongoose')

const contentSchema = new mongoose.Schema(
  {
    brandName: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    audience: {
      type: String,
      required: true,
    },

    generatedContent: {
      type: String,
      required: true,
    },

    fileUrl: {
      type: String,
    },
  },

  {
    timestamps: true,
  }
)

module.exports = mongoose.model(
  'Content',
  contentSchema
)