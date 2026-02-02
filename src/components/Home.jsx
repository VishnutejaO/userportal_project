import React, { useState, useEffect } from 'react'

export default function Home() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 6

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      setLoading(true)
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      const apiUsers = await response.json()

      // Get newly added users from localStorage
      const storedUsers = JSON.parse(localStorage.getItem('addedUsers') || '[]')

      // Combine API users with newly added users
      const combinedUsers = [...apiUsers, ...storedUsers]
      setUsers(combinedUsers)
    } catch (error) {
      console.error('Error fetching users:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteUser = async (id) => {
    if (!confirm('Are you sure you want to delete this user?')) return

    try {
      // Check if user is from localStorage (newly added)
      const storedUsers = JSON.parse(localStorage.getItem('addedUsers') || '[]')
      const isStoredUser = storedUsers.some(i => i.id === id)

      if (isStoredUser) {
        // Remove from localStorage
        const updatedUsers = storedUsers.filter(i => i.id !== id)
        localStorage.setItem('addedUsers', JSON.stringify(updatedUsers))
      } else {
        // Delete from API
        await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
          method: 'DELETE'
        })
      }

      setUsers(prev => prev.filter(user => user.id !== id))
      setCurrentPage(1)
      alert('User deleted successfully!')
    } catch (error) {
      console.error('Error deleting user:', error)
      alert('Failed to delete user')
    }
  }

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.username.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + itemsPerPage)

  const handlePrevPage = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1))
  }

  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(prev + 1, totalPages))
  }

  return (
    <div className="max-w-6xl mx-auto px-5 py-8">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">User Directory</h1>
      
      <div className="flex justify-center mb-8">
        <input
          type="text"
          placeholder="Search by name, email, or username..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value)
            setCurrentPage(1)
          }}
          className="w-full max-w-md px-4 py-3 text-base border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200 transition-all"
        />
      </div>

      {loading ? (
        <p className="text-center text-lg text-gray-600 py-10">Loading users...</p>
      ) : filteredUsers.length === 0 ? (
        <p className="text-center text-lg text-gray-600 py-10">
          {searchTerm ? 'No users match your search' : 'No users found'}
        </p>
      ) : (
        <div>
          <div className="text-center text-gray-600 text-sm mb-6">
            Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredUsers.length)} of {filteredUsers.length} user{filteredUsers.length !== 1 ? 's' : ''}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {paginatedUsers.map(user => {
              return (
                <div key={user.id} className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:shadow-lg hover:-translate-y-2 transition-all">
                  <div className="border-b-2 border-indigo-600 pb-3 mb-4">
                    <h3 className="text-xl font-bold text-gray-800 m-0 mb-2">{user.name}</h3>
                    <span className="text-indigo-600 text-sm font-medium">@{user.username}</span>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-sm text-gray-700 my-2"><strong className="text-gray-900">Email:</strong> {user.email}</p>
                    <p className="text-sm text-gray-700 my-2"><strong className="text-gray-900">Phone:</strong> {user.phone}</p>
                    <p className="text-sm text-gray-700 my-2"><strong className="text-gray-900">Website:</strong> {user.website}</p>
                    <p className="text-sm text-gray-700 my-2"><strong className="text-gray-900">Company:</strong> {user.company?.name}</p>
                  </div>

                  <button 
                    className="w-full py-3 bg-red-500 text-white border-0 rounded-lg cursor-pointer text-sm font-semibold hover:bg-red-600 transition-colors"
                    onClick={() => handleDeleteUser(user.id)}
                  >
                    🗑️ Delete User
                  </button>
                </div>
              )
            })}
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                ← Previous
              </button>
              
              <div className="flex gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 py-2 rounded-lg font-semibold transition-colors ${
                      currentPage === page
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
