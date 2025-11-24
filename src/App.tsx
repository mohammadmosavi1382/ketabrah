import { useState } from 'react'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './componenet/Header'
import Slider from './componenet/description/DescriptionBook'
import Main from './componenet/description/Description'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header/>
    <Slider/>
    <Main/>
    </>
  )
}

export default App
