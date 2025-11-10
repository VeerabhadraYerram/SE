import { useEffect, useState } from 'react'
import api from '../../lib/axios'

export default function SellerInquiries() {
  const [inquiries, setInquiries] = useState([])
  const [selectedInquiry, setSelectedInquiry] = useState(null)
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    load()
  }, [])

  async function load() {
    try {
      const { data } = await api.get('/api/seller/inquiries')
      setInquiries(data)
    } catch (e) {
      console.error('Failed to load inquiries:', e)
    }
  }

  async function handleRespond() {
    setLoading(true)
    try {
      await api.put(`/api/inquiries/${selectedInquiry.id}/respond`, { response })
      alert('Response sent successfully!')
      setSelectedInquiry(null)
      setResponse('')
      load()
    } catch (e) {
      alert('Failed to send response')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold mb-2">Buyer Inquiries</h2>
      
      {inquiries.length === 0 && <div className="text-gray-600">No inquiries yet.</div>}
      
      <div className="space-y-3">
        {inquiries.map(inq => (
          <div key={inq.id} className="bg-white p-4 rounded shadow">
            <div className="font-medium">{inq.property_title}</div>
            <div className="text-sm text-gray-500">From: {inq.buyer_name} ({inq.buyer_email})</div>
            <div className="text-sm text-gray-500">Location: {inq.location}</div>
            <div className="mt-2 p-2 bg-gray-50 rounded">
              <div className="text-sm font-semibold">Inquiry:</div>
              <div className="text-sm">{inq.message}</div>
            </div>
            {inq.response && (
              <div className="mt-2 p-2 bg-blue-50 rounded">
                <div className="text-sm font-semibold">Your Response:</div>
                <div className="text-sm">{inq.response}</div>
              </div>
            )}
            <div className="mt-2">
              <span className={`text-sm px-2 py-1 rounded ${inq.status === 'closed' ? 'bg-gray-200' : 'bg-green-100'}`}>
                {inq.status}
              </span>
            </div>
            {!inq.response && (
              <button 
                onClick={() => setSelectedInquiry(inq)}
                className="mt-2 px-3 py-1 text-sm bg-blue-600 text-white rounded"
              >
                Respond
              </button>
            )}
          </div>
        ))}
      </div>

      {selectedInquiry && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-md w-full">
            <h3 className="text-lg font-semibold mb-3">Respond to Inquiry</h3>
            <div className="mb-3 p-2 bg-gray-50 rounded text-sm">{selectedInquiry.message}</div>
            <textarea 
              className="border rounded px-3 py-2 w-full mb-3" 
              placeholder="Your response..."
              value={response}
              onChange={e => setResponse(e.target.value)}
              rows="4"
            />
            <div className="flex gap-2">
              <button 
                onClick={handleRespond}
                disabled={loading || !response}
                className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
              >
                {loading ? 'Sending...' : 'Send Response'}
              </button>
              <button 
                onClick={() => { setSelectedInquiry(null); setResponse('') }}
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
