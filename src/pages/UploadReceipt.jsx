import { useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { FaUpload, FaCheck, FaExclamationTriangle } from 'react-icons/fa'

export default function UploadReceipt() {
  const [file, setFile] = useState(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [extractedData, setExtractedData] = useState(null)
  const [error, setError] = useState(null)

  const onDrop = (acceptedFiles) => {
    if (acceptedFiles && acceptedFiles.length > 0) {
      setFile(acceptedFiles[0])
      setError(null)
      processReceipt(acceptedFiles[0])
    }
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png'],
      'application/pdf': ['.pdf']
    },
    maxFiles: 1
  })

  const processReceipt = (file) => {
    setIsProcessing(true)
    setExtractedData(null)
    
    // Simulate processing delay
    setTimeout(() => {
      // Mock extraction - in a real app, this would call an API
      const mockExtractedData = {
        jobNumber: 'JOB-2025-08-21',
        vendor: 'McDonalds',
        amount: 24.99,
        date: '2025-08-21',
        hasVendorMapping: true
      }
      
      setExtractedData(mockExtractedData)
      setIsProcessing(false)
    }, 1500)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Upload Receipt</h1>
        <p className="text-gray-600 mt-2">Upload a receipt to extract information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Upload</h2>
          
          <div 
            {...getRootProps()} 
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
              isDragActive ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-primary-400'
            }`}
          >
            <input {...getInputProps()} />
            <FaUpload className="mx-auto text-4xl text-gray-400 mb-4" />
            <p className="text-gray-600">
              {isDragActive
                ? 'Drop the receipt here...'
                : 'Drag & drop a receipt image or PDF here, or click to select'}
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Supported formats: JPEG, PNG, PDF
            </p>
          </div>

          {file && (
            <div className="mt-4 p-4 bg-gray-50 rounded-md">
              <p className="text-sm font-medium text-gray-700">Selected file:</p>
              <p className="text-sm text-gray-600">{file.name} ({(file.size / 1024).toFixed(1)} KB)</p>
            </div>
          )}

          {error && (
            <div className="mt-4 p-4 bg-red-50 rounded-md flex items-start">
              <FaExclamationTriangle className="text-red-500 mt-1 mr-2 flex-shrink-0" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Extracted Information</h2>
          
          {isProcessing ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500 mx-auto"></div>
              <p className="mt-4 text-gray-600">Processing receipt...</p>
            </div>
          ) : extractedData ? (
            <div className="space-y-4">
              <div className="flex items-center">
                <FaCheck className="text-green-500 mr-2" />
                <span className="text-green-700 font-medium">Information extracted successfully</span>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <p className="text-sm text-gray-500">Job Number</p>
                  <p className="font-medium">{extractedData.jobNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Vendor</p>
                  <p className="font-medium">{extractedData.vendor}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Amount</p>
                  <p className="font-medium">${extractedData.amount.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Date</p>
                  <p className="font-medium">{extractedData.date}</p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-200">
                <h3 className="font-medium text-gray-900 mb-2">Vendor Mapping</h3>
                
                {extractedData.hasVendorMapping ? (
                  <div className="flex items-center text-green-700">
                    <FaCheck className="mr-2" />
                    <span>Vendor mapping exists for {extractedData.vendor}</span>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <p className="text-gray-600">No mapping exists for this vendor. Please select a category:</p>
                    <select className="input">
                      <option value="">Select a category</option>
                      <option value="food">Food</option>
                      <option value="transportation">Transportation</option>
                      <option value="office">Office Supplies</option>
                      <option value="utilities">Utilities</option>
                      <option value="other">Other</option>
                    </select>
                    <button className="btn-primary">Save Mapping</button>
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-gray-200">
                <h3 className="font-medium text-gray-900 mb-2">File Renaming</h3>
                <p className="text-gray-600 mb-3">
                  Suggested filename: {extractedData.jobNumber}-{extractedData.vendor}-${extractedData.amount.toFixed(2)}.pdf
                </p>
                <button className="btn-primary">Rename File in Dropbox</button>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <p>Upload a receipt to see extracted information</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
