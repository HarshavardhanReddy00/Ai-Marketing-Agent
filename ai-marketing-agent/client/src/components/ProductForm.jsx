import { useState } from 'react'
import API from '../services/api'

const ProductForm = ({ setResult }) => {
  const [loading, setLoading] =
    useState(false)

  const [brandName, setBrandName] =
    useState('')

  const [description, setDescription] =
    useState('')

  const [audience, setAudience] =
    useState('')

  const [file, setFile] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      setLoading(true)

      const formData = new FormData()

      formData.append(
        'brandName',
        brandName
      )

      formData.append(
        'description',
        description
      )

      formData.append(
        'audience',
        audience
      )

      formData.append('file', file)

      const response = await API.post(
        '/marketing/analyze',
        formData
      )

      setResult(response.data.result)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-10'>
      <h2 className='text-4xl font-bold mb-8 text-center'>
        Product Details
      </h2>

      <form
        onSubmit={handleSubmit}
        className='space-y-6'
      >
        <div>
          <label className='block mb-2 font-semibold'>
            Brand Name
          </label>

          <input
            type='text'
            placeholder='Enter brand name'
            value={brandName}
            onChange={(e) =>
              setBrandName(e.target.value)
            }
            className='w-full border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-black'
          />
        </div>

        <div>
          <label className='block mb-2 font-semibold'>
            Product Description
          </label>

          <textarea
            placeholder='Describe your product'
            rows='6'
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            className='w-full border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-black'
          />
        </div>

        <div>
          <label className='block mb-2 font-semibold'>
            Target Audience
          </label>

          <input
            type='text'
            placeholder='Who is your audience?'
            value={audience}
            onChange={(e) =>
              setAudience(e.target.value)
            }
            className='w-full border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-black'
          />
        </div>

        <div>
          <label className='block mb-2 font-semibold'>
            Upload Product Image
          </label>

          <input
            type='file'
            onChange={(e) =>
              setFile(e.target.files[0])
            }
            className='w-full'
          />
        </div>

        <button
  type='submit'
  disabled={loading}
  className='w-full bg-black text-white py-4 rounded-lg disabled:bg-gray-500'
>
  {loading
    ? 'Generating...'
    : 'Generate Marketing Content'}
</button>
      </form>
    </div>
  )
}

export default ProductForm