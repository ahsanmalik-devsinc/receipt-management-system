import { Link } from 'react-router-dom'
import { FaUpload, FaList, FaFileAlt } from 'react-icons/fa'

export default function Dashboard({ username }) {
  // Mock data for recent activities
  const recentActivities = [
    { id: 1, type: 'upload', vendor: 'McDonald\'s', amount: 24.99, date: '2025-08-20' },
    { id: 2, type: 'mapping', vendor: 'Starbucks', category: 'Coffee', date: '2025-08-19' },
    { id: 3, type: 'rename', filename: 'Job123-Walmart-$45.67.pdf', date: '2025-08-18' }
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Welcome, {username}</h1>
        <p className="text-gray-600 mt-2">Manage your receipts efficiently</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Link to="/upload" className="card flex flex-col items-center justify-center p-8 hover:border-primary-300 hover:bg-primary-50">
          <FaUpload className="text-5xl text-primary-500 mb-4" />
          <h2 className="text-xl font-semibold text-gray-900">Upload Receipt</h2>
          <p className="text-gray-600 text-center mt-2">Upload and extract information from receipts</p>
        </Link>

        <Link to="/vendor-mapping" className="card flex flex-col items-center justify-center p-8 hover:border-primary-300 hover:bg-primary-50">
          <FaList className="text-5xl text-primary-500 mb-4" />
          <h2 className="text-xl font-semibold text-gray-900">Vendor Mapping</h2>
          <p className="text-gray-600 text-center mt-2">Manage vendor categories and mappings</p>
        </Link>

        <Link to="/file-renaming" className="card flex flex-col items-center justify-center p-8 hover:border-primary-300 hover:bg-primary-50">
          <FaFileAlt className="text-5xl text-primary-500 mb-4" />
          <h2 className="text-xl font-semibold text-gray-900">File Renaming</h2>
          <p className="text-gray-600 text-center mt-2">Rename files in Dropbox based on receipt data</p>
        </Link>
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
        
        {recentActivities.length === 0 ? (
          <p className="text-gray-600">No recent activities</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Activity</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Details</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentActivities.map((activity) => (
                  <tr key={activity.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {activity.type === 'upload' && 'Receipt Upload'}
                      {activity.type === 'mapping' && 'Vendor Mapping'}
                      {activity.type === 'rename' && 'File Renamed'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {activity.type === 'upload' && `${activity.vendor} - $${activity.amount}`}
                      {activity.type === 'mapping' && `${activity.vendor} → ${activity.category}`}
                      {activity.type === 'rename' && activity.filename}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {activity.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
