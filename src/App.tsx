import { useState } from 'react'

import './App.css'
import PageBuilder from './page/PageBuilder'



function App() {
  const [count, setCount] = useState(0)


  return (
    <>
      <PageBuilder></PageBuilder>
  
    </>
  )
}

export default App
