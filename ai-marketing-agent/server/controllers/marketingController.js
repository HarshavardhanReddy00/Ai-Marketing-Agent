const Content = require('../models/ContentModel')

const generatePrompt = require(
  '../services/promptService'
)

const generateAIContent = require(
  '../services/openaiService'
)

const analyzeMarketing = async (
  req,
  res
) => {
  try {
    const {
      brandName,
      description,
      audience,
    } = req.body

    const file = req.file

    const prompt = generatePrompt({
      brandName,
      description,
      audience,
    })

    const aiResult =
      await generateAIContent(prompt)

    const savedContent =
      await Content.create({
        brandName,
        description,
        audience,
        generatedContent: aiResult,

        fileUrl: file
          ? file.path
          : '',
      })

    res.status(200).json({
      success: true,

      result: aiResult,

      data: savedContent,
    })
  } catch (error) {
  console.log(error)

  res.status(500).json({
    message: error.message,
    })
  }
}

const getAllContent = async (
  req,
  res
) => {
  try {
    const contents =
      await Content.find().sort({
        createdAt: -1,
      })

    res.status(200).json(contents)
  } catch (error) {
    res.status(500).json({
      message: 'Error fetching content',
    })
  }
}

module.exports = {
  analyzeMarketing,
  getAllContent,
}