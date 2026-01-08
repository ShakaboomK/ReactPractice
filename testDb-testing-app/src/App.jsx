import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import DataFetcher from './components/TopiicsComponent'
import CreateNewTopic from './components/CreateNewTopic'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <CreateNewTopic />
    </>
  )
}

export default App
