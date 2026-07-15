import { useState } from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Nav from './components/Nav'
import Home from './views/Home'
import Skills from './views/Skills';
import Experience from './views/Experience';
import Projects from './views/Projects';
import About from './views/About';
import Resume from './views/Resume';

function App() {

  return (
    <>
      <Router>
        <Nav/>
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/about' element={<About/>}/>
            <Route path='/skills' element={<Skills/>}/>
            <Route path='/projects' element={<Projects/>}/>
            <Route path='/experience' element={<Experience/>}/>
            <Route path='/resume' element={<Resume/>}/>
        </Routes>
      </Router>
    </>
  )
}

export default App
