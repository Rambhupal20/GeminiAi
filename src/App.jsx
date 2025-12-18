import React from 'react'
import Sidebar from './components/Sidebar/Sidebar'
import Main from './components/Main/Main' // ✅ CORRECT: No curly braces { }

const App = () => {
  return (
    <>
      <Sidebar />
      <Main />
    </>
  )
}

export default App