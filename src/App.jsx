import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Portafolio from './pages/Portafolio'
import Servicios from './pages/Servicios'
import Soporte from './pages/Soporte'
import Navbar from './Navbar'
import './App.css'

function App() {

  return (
    <BrowserRouter>
    <Navbar></Navbar>
      <Routes>
        <Route path='/' element={<Dashboard></Dashboard>}></Route>
        <Route path='/portafolio' element={<Portafolio></Portafolio>}></Route>
        <Route path='/servicios' element={<Servicios></Servicios>}></Route>
        <Route path='/soporte' element={<Soporte></Soporte>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
