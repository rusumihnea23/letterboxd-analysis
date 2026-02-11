import { useState ,useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from "axios"
import Dropzone from "./Components/Dropzone.jsx"
import Dashboard from "./Components/Dashboard/Dashboard.jsx"
function App() {
  const [count, setCount] = useState(0)



  return (
    <>

<Dashboard></Dashboard>

    </>
  )
}

export default App
