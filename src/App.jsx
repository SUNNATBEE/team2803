import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Advantages from './pages/Advantages'
import OpenClub from './pages/OpenClub'
import Contacts from './pages/Contacts'

const App = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/advantages" element={<Advantages />} />
        <Route path="/open-club" element={<OpenClub />} />
        <Route path="/contacts" element={<Contacts />} />
      </Route>
    </Routes>
  )
}

export default App
