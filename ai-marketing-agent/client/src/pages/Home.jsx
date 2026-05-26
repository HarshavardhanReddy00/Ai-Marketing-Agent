import { useState } from 'react'

import Navbar from '../components/Navbar'
import ProductForm from '../components/ProductForm'
import Dashboard from '../components/Dashboard'

const Home = () => {
  const [result, setResult] = useState('')

  return (
    <div className='min-h-screen bg-gray-100'>
      <Navbar />

      <div className='py-10 px-5'>
        <ProductForm setResult={setResult} />

        <Dashboard result={result} />
      </div>
    </div>
  )
}

export default Home