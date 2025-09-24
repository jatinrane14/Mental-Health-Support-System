import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import Home from './Pages/Home/Home';
import Footer from './Components/Footer/Footer';
function App() {
  return (
    <React.Fragment>
      <Router>
        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/Search' element={<div>Search</div>}></Route>
          <Route path='*' element={<div>Page Not found</div>}></Route>
        </Routes>
        <Footer></Footer>
      </Router>
    </React.Fragment>
  )
}

export default App
