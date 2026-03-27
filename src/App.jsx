import { useState, useMemo } from 'react'

const initialEmployees = [
  { id: 1, name: 'Alice Johnson', role: 'Frontend Developer', department: 'Engineering' },
  { id: 2, name: 'Bob Smith', role: 'UX Designer', department: 'Product' },
  { id: 3, name: 'Charlie Brown', role: 'Backend Developer', department: 'Engineering' },
  { id: 4, name: 'Diana Ross', role: 'Marketing Manager', department: 'Marketing' },
  { id: 5, name: 'Edward Norton', role: 'QA Engineer', department: 'Engineering' },
  { id: 6, name: 'Fiona Apple', role: 'Product Manager', department: 'Product' },
  { id: 7, name: 'George Clooney', role: 'Sales Representative', department: 'Sales' },
  { id: 8, name: 'Hannah Montana', role: 'Content Creator', department: 'Marketing' },
  { id: 9, name: 'Ian McKellen', role: 'Project Manager', department: 'Operations' },
  { id: 10, name: 'Jack Black', role: 'System Admin', department: 'IT' },
]

function App() {
  const [query, setQuery] = useState('')

  const filteredEmployees = useMemo(() => {
    return initialEmployees.filter((emp) =>
      emp.name.toLowerCase().includes(query.toLowerCase()) ||
      emp.role.toLowerCase().includes(query.toLowerCase()) ||
      emp.department?.toLowerCase().includes(query.toLowerCase())
    )
  }, [query])

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 text-center mb-8">
          Employee Directory
        </h1>

        <div className="mb-8">
          <div className="relative">
            <input
              type="text"
              placeholder="Search by name, role, or department..."
              className="w-full px-5 py-3 pl-12 bg-white border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
          <p className="mt-2 text-sm text-gray-500">
            Showing {filteredEmployees.length} of {initialEmployees.length} employees
          </p>
        </div>

        <div className="space-y-4">
          {filteredEmployees.length > 0 ? (
            filteredEmployees.map((emp) => (
              <div
                key={emp.id}
                className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200 flex justify-between items-center"
              >
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{emp.name}</h3>
                  <p className="text-sm text-gray-600">{emp.role}</p>
                </div>
                <div className="text-xs font-medium px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full border border-blue-100">
                  {emp.department || 'Engineering'}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No employees found matching "{query}"</p>
              <button
                onClick={() => setQuery('')}
                className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
