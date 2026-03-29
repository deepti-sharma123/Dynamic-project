import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Component/Header'
import Move from './Component/Move'
import Solution from './Component/Solution'
import Dynamic from './Component/Dynamic'
import Finish from './Component/Finish'
import Track from './Component/Track'
import Relocatation from './Component/Relocatation'
import Footer from './Component/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
       <Move/>
       <Solution/>
       <Dynamic/>
       <Finish/>
       <Track/>
       <Relocatation/>
       <Footer/>
    </>
  )
}

export default App
