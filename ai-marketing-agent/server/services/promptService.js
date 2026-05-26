const generatePrompt = ({
  brandName,
  description,
  audience,
}) => {
  return `
Brand: ${brandName}
Description: ${description}
Audience: ${audience}

Generate:
- 1 caption
- 3 hashtags
- 1 CTA
`
}

module.exports = generatePrompt