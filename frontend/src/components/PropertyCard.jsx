export default function PropertyCard({ property, onClick }) {
  return (
    <div className="border rounded-lg p-4 bg-white shadow-sm hover:shadow cursor-pointer" onClick={onClick}>
      <div className="text-sm text-gray-500">{property.type} • {property.location}</div>
      <div className="font-semibold text-lg">{property.title}</div>
      <div className="text-green-700 font-medium">${Number(property.price).toLocaleString()}</div>
      <div className="text-gray-600 text-sm line-clamp-2">{property.description}</div>
    </div>
  )
}
