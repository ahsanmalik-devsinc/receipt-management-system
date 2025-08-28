import { useState } from 'react'
import { FaDropbox, FaCheck, FaRedo, FaFileAlt } from 'react-icons/fa'

export default function FileRenaming() {
  // Mock data for Dropbox files
  const initialFiles = [
    { 
      id: 1, 
      originalName: 'receipt_scan_001.pdf', 
      path: '/Receipts/receipt_scan_001.pdf',
      extractedData: {
        jobNumber: 'JOB-2025-001',
        vendor: 'McDonalds',
        amount: 24.99
      },
      suggestedName: 'JOB-2025-001-McDonalds-$24.99.pdf',
      renamed: false
    },
    { 
      id: 2, 
      originalName: 'receipt_scan_002.pdf', 
      path: '/Receipts/receipt_scan_002.pdf',
      extractedData: {
        jobNumber: 'JOB-2025-002',
        vendor: 'Starbucks',
        amount: 12.50
      },
      suggestedName: 'JOB-2025-002-Starbucks-$12.50.pdf',
      renamed: false
    },
    { 
      id: 3, 
      originalName: 'receipt_scan_003.pdf', 
      path: '/Receipts/receipt_scan_003.pdf',
      extractedData: {
        jobNumber: 'JOB-2025-003',
        vendor: 'Office Depot',
        amount: 89.75
      },
      suggestedName: 'JOB-2025-003-Office Depot-$89.75.pdf',
      renamed: true
    }
  ]

  const [files, setFiles] = useState(initialFiles)
  const [selectedFolder, setSelectedFolder] = useState('/Receipts')
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleRenameFile = (id) => {
    setFiles(files.map(file => 
      file.id === id ? { ...file, renamed: true } : file
    ))
    
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
  }

  const handleRenameAll = () => {
    setFiles(files.map(file => ({ ...file, renamed: true })))
    
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
  }

  const handleRefresh = () => {
    setIsRefreshing(true)
    
    // Simulate refresh delay
    setTimeout(() => {
      setIsRefreshing(false)
    }, 1000)
  }

  const unnamedFiles = files.filter(file => !file.renamed)

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">File Renaming</h1>
        <p className="text-gray-600 mt-2">Rename files in Dropbox based on extracted receipt data</p>
      </div>

      {showSuccess && (
        <div className="mb-6 p-4 bg-green-50 rounded-md flex items-center">
          <FaCheck className="text-green-500 mr-2" />
          <p className="text-green-700">Files renamed successfully!</p>
        </div>
      )}

      <div className="bg-white shadow rounded-lg p-6 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center">
            <FaDropbox className="text-blue-600 text-2xl mr-2" />
            <h2 className="text-xl font-semibold text-gray-900">Dropbox Connection</h2>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <select 
                className="input py-2 pr-8"
                value={selectedFolder}
                onChange={(e) => setSelectedFolder(e.target.value)}
              >
                <option value="/Receipts">/Receipts</option>
                <option value="/Receipts/2025">/Receipts/2025</option>
                <option value="/Receipts/Archive">/Receipts/Archive</option>
              </select>
            </div>
            
            <button 
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="btn-secondary py-2"
            >
              <FaRedo className={`mr-2 ${isRefreshing ? 'animate-spin' : ''}`} /> 
              Refresh
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Files to Rename</h2>
          
          {unnamedFiles.length > 0 && (
            <button 
              onClick={handleRenameAll}
              className="btn-primary py-2"
            >
              Rename All Files
            </button>
          )}
        </div>
        
        {files.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No files found in the selected folder</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    File
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Extracted Data
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Suggested Name
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {files.map((file) => (
                  <tr key={file.id} className={file.renamed ? 'bg-gray-50' : ''}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <FaFileAlt className="text-gray-400 mr-2" />
                        <div className="text-sm font-medium text-gray-900">{file.originalName}</div>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">{file.path}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">Job: {file.extractedData.jobNumber}</div>
                      <div className="text-sm text-gray-500">Vendor: {file.extractedData.vendor}</div>
                      <div className="text-sm text-gray-500">Amount: ${file.extractedData.amount.toFixed(2)}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{file.suggestedName}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      {file.renamed ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          <FaCheck className="mr-1" /> Renamed
                        </span>
                      ) : (
                        <button
                          onClick={() => handleRenameFile(file.id)}
                          className="text-primary-600 hover:text-primary-900 font-medium"
                        >
                          Rename File
                        </button>
                      )}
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
