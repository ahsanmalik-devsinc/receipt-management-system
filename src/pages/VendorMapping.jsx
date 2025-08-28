import { useState } from 'react'
import { FaPlus, FaEdit, FaTrash, FaCheck, FaTimes } from 'react-icons/fa'

export default function VendorMapping() {
  // Mock initial vendor mappings
  const initialMappings = [
    { id: 1, vendor: 'McDonalds', category: 'Food' },
    { id: 2, vendor: 'Starbucks', category: 'Coffee' },
    { id: 3, vendor: 'Uber', category: 'Transportation' },
    { id: 4, vendor: 'Office Depot', category: 'Office Supplies' }
  ]

  const [mappings, setMappings] = useState(initialMappings)
  const [newVendor, setNewVendor] = useState('')
  const [newCategory, setNewCategory] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editVendor, setEditVendor] = useState('')
  const [editCategory, setEditCategory] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  const categories = [
    'Food', 
    'Coffee', 
    'Transportation', 
    'Office Supplies', 
    'Utilities', 
    'Entertainment', 
    'Other'
  ]

  const handleAddMapping = (e) => {
    e.preventDefault()
    
    if (!newVendor.trim() || !newCategory) {
      return
    }
    
    const newMapping = {
      id: Date.now(),
      vendor: newVendor.trim(),
      category: newCategory
    }
    
    setMappings([...mappings, newMapping])
    setNewVendor('')
    setNewCategory('')
  }

  const startEditing = (mapping) => {
    setEditingId(mapping.id)
    setEditVendor(mapping.vendor)
    setEditCategory(mapping.category)
  }

  const cancelEditing = () => {
    setEditingId(null)
    setEditVendor('')
    setEditCategory('')
  }

  const saveEdit = (id) => {
    if (!editVendor.trim() || !editCategory) {
      return
    }
    
    setMappings(mappings.map(mapping => 
      mapping.id === id 
        ? { ...mapping, vendor: editVendor.trim(), category: editCategory } 
        : mapping
    ))
    
    setEditingId(null)
  }

  const deleteMapping = (id) => {
    setMappings(mappings.filter(mapping => mapping.id !== id))
  }

  const filteredMappings = mappings.filter(mapping => 
    mapping.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mapping.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Vendor Mapping</h1>
        <p className="text-gray-600 mt-2">Manage vendor categories for receipt processing</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Add New Mapping</h2>
            
            <form onSubmit={handleAddMapping}>
              <div className="mb-4">
                <label htmlFor="vendor" className="block text-sm font-medium text-gray-700 mb-1">
                  Vendor Name
                </label>
                <input
                  type="text"
                  id="vendor"
                  className="input"
                  placeholder="Enter vendor name"
                  value={newVendor}
                  onChange={(e) => setNewVendor(e.target.value)}
                  required
                />
              </div>
              
              <div className="mb-4">
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select
                  id="category"
                  className="input"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  required
                >
                  <option value="">Select a category</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              
              <button 
                type="submit" 
                className="btn-primary w-full flex justify-center items-center"
              >
                <FaPlus className="mr-2" /> Add Mapping
              </button>
            </form>
          </div>
        </div>
        
        <div className="lg:col-span-2">
          <div className="bg-white shadow rounded-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Vendor Mappings</h2>
              
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search mappings..."
                  className="input py-1 px-3 text-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            {filteredMappings.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                {searchTerm ? 'No mappings found matching your search' : 'No vendor mappings yet'}
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Vendor
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Category
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredMappings.map((mapping) => (
                      <tr key={mapping.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {editingId === mapping.id ? (
                            <input
                              type="text"
                              className="input py-1 px-2 text-sm"
                              value={editVendor}
                              onChange={(e) => setEditVendor(e.target.value)}
                            />
                          ) : (
                            <div className="text-sm font-medium text-gray-900">{mapping.vendor}</div>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {editingId === mapping.id ? (
                            <select
                              className="input py-1 px-2 text-sm"
                              value={editCategory}
                              onChange={(e) => setEditCategory(e.target.value)}
                            >
                              {categories.map((category) => (
                                <option key={category} value={category}>{category}</option>
                              ))}
                            </select>
                          ) : (
                            <div className="text-sm text-gray-500">{mapping.category}</div>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          {editingId === mapping.id ? (
                            <div className="flex justify-end space-x-2">
                              <button
                                onClick={() => saveEdit(mapping.id)}
                                className="text-green-600 hover:text-green-900"
                              >
                                <FaCheck />
                              </button>
                              <button
                                onClick={cancelEditing}
                                className="text-red-600 hover:text-red-900"
                              >
                                <FaTimes />
                              </button>
                            </div>
                          ) : (
                            <div className="flex justify-end space-x-2">
                              <button
                                onClick={() => startEditing(mapping)}
                                className="text-primary-600 hover:text-primary-900"
                              >
                                <FaEdit />
                              </button>
                              <button
                                onClick={() => deleteMapping(mapping.id)}
                                className="text-red-600 hover:text-red-900"
                              >
                                <FaTrash />
                              </button>
                            </div>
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
      </div>
    </div>
  )
}
