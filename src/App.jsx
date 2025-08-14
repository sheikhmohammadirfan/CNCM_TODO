import React from 'react'
import Cards from './components/Layout'


const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-center">Todo</h1>
        <Cards />
      </main>
    </div>
  )
}

export default App