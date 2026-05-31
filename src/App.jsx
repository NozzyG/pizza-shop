import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './compoonents/Home';
import MenuPage from './compoonents/MenuPage';
import Events from './compoonents/Events';
import About from './compoonents/About';
import Layout from './compoonents/Layout';

function App() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<Home />} />
          <Route path='menu' element={<MenuPage />} />
          <Route path='events' element={<Events />} />
          <Route path='about' element={<About />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App     