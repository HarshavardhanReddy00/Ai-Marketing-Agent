const ContentCard = ({ title, content }) => {
  return (
    <div className='bg-white shadow-lg rounded-lg p-5 mb-5'>
      <h2 className='text-2xl font-bold mb-3'>
        {title}
      </h2>

      <p className='whitespace-pre-wrap text-gray-700'>
        {content}
      </p>
    </div>
  )
}

export default ContentCard