import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './View/Show.jsx';
import  {CreateFormHelp}  from './View/Create.jsx';
import Navbar from './Component/NavBar.jsx';
import Quiz from './View/Quiz.jsx';

function App() {
  return (
    <Router>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/helps/create" element={<CreateFormHelp/>} />
        <Route path="/helps/quiz" element={<Quiz/>} />
        
        
      </Routes>
    </Router>
  );
}

export default App;