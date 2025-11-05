import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Home'
import Contact from './Contact'
import Testimonials from './Testimonials'
import Blog from './Blog'
import About from './About'
import Super from './Super'


function App() {

  return (
    <>
    <Super />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/Contact' element={<Contact />}/>
        <Route path='/About' element={<About />}/>
        <Route path='/Blog' element={<Blog />}/>
        <Route path='/Testimonials' element={<Testimonials />}/>
      </Routes>
    </>
  )
}

export default App
