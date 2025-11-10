import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import api from '../lib/axios'
import { useAuthStore } from '../store/authStore'

export default function PropertyDetails() {
  const { id } = useParams()
  const [property, setProperty] = useState(null)
  const [showInquiry, setShowInquiry] = useState(false)
  const [inquiryMsg, setInquiryMsg] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { user } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    (async () => {
      const { data } = await api.get(`/api/properties/${id}`)
      setProperty(data)
    })()
  }, [id])

  async function submitInquiry() {
    if (!user || user.role !== 'buyer') {
      navigate('/login')
      return
    }
    setSubmitting(true)
    try {
      await api.post('/api/inquiries', {
        property_id: parseInt(id),
        message: inquiryMsg
      })
      alert('Inquiry submitted successfully!')
      setShowInquiry(false)
      setInquiryMsg('')
    } catch (e) {
      alert('Failed to submit inquiry')
    } finally {
      setSubmitting(false)
    }
  }

  if (!property) return <div>Loading...</div>

  return (
    <div className="space-y-4">
      <div className="text-sm text-gray-500">{property.type} • {property.location}</div>
      <div className="text-2xl font-semibold">{property.title}</div>
      <div className="text-green-700 font-medium text-xl">${Number(property.price).toLocaleString()}</div>
      <p className="text-gray-700">{property.description}</p>
      
      {user?.role === 'buyer' && (
        <div>
          <button 
            onClick={() => setShowInquiry(true)} 
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Send Inquiry
          </button>
        </div>
      )}
      
      {showInquiry && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-md w-full">
            <h3 className="text-lg font-semibold mb-3">Send Inquiry</h3>
            <textarea 
              className="border rounded px-3 py-2 w-full mb-3" 
              placeholder="Your message..."
              value={inquiryMsg}
              onChange={e => setInquiryMsg(e.target.value)}
              rows="4"
            />
            <div className="flex gap-2">
              <button 
                onClick={submitInquiry}
                disabled={submitting || !inquiryMsg}
                className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
              >
                {submitting ? 'Submitting...' : 'Submit'}
              </button>
              <button 
                onClick={() => { setShowInquiry(false); setInquiryMsg('') }}
                className="bg-gray-300 px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
