const Dashboard = ({ result }) => {
  if (!result) return null

  return (
    <div className='max-w-6xl mx-auto mt-10'>
      <div className='bg-white shadow-xl rounded-2xl p-8'>
        <h2 className='text-3xl font-bold mb-6'>
          Generated Marketing Content
        </h2>

        <div className='bg-gray-100 rounded-xl p-6 overflow-auto'>
          <pre className='whitespace-pre-wrap text-gray-800 leading-8'>
            {result}
          </pre>
        </div>
      </div>
    </div>
  )
}

export default Dashboard