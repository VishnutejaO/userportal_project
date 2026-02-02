import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AddUser() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    username: '',
    phone: '',
    website: '',
    company: ''
  })
  const [loading, setLoading] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.name || !formData.email || !formData.username) {
      alert('Name, Email, and Username are required!')
      return
    }

    try {
      setLoading(true)
      
      // Create new user with unique ID
      const newUser = {
        ...formData,
        id: Date.now(),
        company: { name: formData.company }
      }

      // Save to localStorage
      const storedUsers = JSON.parse(localStorage.getItem('addedUsers') || '[]')
      storedUsers.push(newUser)
      localStorage.setItem('addedUsers', JSON.stringify(storedUsers))

      alert('User added successfully!')
      setFormData({
        name: '',
        email: '',
        username: '',
        phone: '',
        website: '',
        company: ''
      })
      navigate('/')
    } catch (error) {
      console.error('Error adding user:', error)
      alert('Failed to add user')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      username: '',
      phone: '',
      website: '',
      company: ''
    })
  }

  return (
    <div className="max-w-2xl mx-auto px-5 py-12 min-h-screen flex items-center">
      <div className="w-full bg-white p-10 rounded-xl shadow-lg border border-gray-200">
        <h1 className="text-3xl font-bold text-gray-800 m-0 mb-2">Add New User</h1>
        <p className="text-gray-600 m-0 mb-8 text-sm">Fill in the details below to add a new user</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col">
            <label htmlFor="name" className="mb-2 text-gray-800 font-semibold text-sm">Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter full name"
              value={formData.name}
              onChange={handleInputChange}
              className="px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200 transition-all"
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="email" className="mb-2 text-gray-800 font-semibold text-sm">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={handleInputChange}
              className="px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200 transition-all"
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="username" className="mb-2 text-gray-800 font-semibold text-sm">Username *</label>
            <input
              type="text"
              id="username"
              name="username"
              placeholder="Enter username"
              value={formData.username}
              onChange={handleInputChange}
              className="px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200 transition-all"
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="phone" className="mb-2 text-gray-800 font-semibold text-sm">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={handleInputChange}
              className="px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200 transition-all"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="website" className="mb-2 text-gray-800 font-semibold text-sm">Website</label>
            <input
              type="url"
              id="website"
              name="website"
              placeholder="Enter website URL"
              value={formData.website}
              onChange={handleInputChange}
              className="px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200 transition-all"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="company" className="mb-2 text-gray-800 font-semibold text-sm">Company</label>
            <input
              type="text"
              id="company"
              name="company"
              placeholder="Enter company name"
              value={formData.company}
              onChange={handleInputChange}
              className="px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200 transition-all"
            />
          </div>

          <div className="flex gap-3 mt-2">
            <button 
              type="submit" 
              className="flex-1 py-3 bg-indigo-600 text-white border-0 rounded-lg cursor-pointer text-base font-semibold hover:bg-indigo-700 hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed transition-all"
              disabled={loading}
            >
              {loading ? 'Adding...' : '✅ Add User'}
            </button>
            <button 
              type="button" 
              className="flex-1 py-3 bg-gray-300 text-gray-800 border-0 rounded-lg cursor-pointer text-base font-semibold hover:bg-gray-400 transition-colors"
              onClick={handleReset}
            >
              🔄 Clear Form
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
