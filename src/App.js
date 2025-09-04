import { Link, Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import About from './pages/About';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';



function App() {
  return (
    <>
     <nav>
      <Link  style={{padding:'8px'}}  to='/'>Home</Link>
      <Link  style={{padding:'8px'}} to='/about'>About</Link>
      <Link   style={{padding:'8px'}}  to='/Gallery'>Gallery</Link>
      <Link  style={{padding:'8px'}}  to='/Contact'>Contact</Link>
     </nav>

     <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/Gallery' element={<Gallery/>}/>
          <Route path='/Contact' element={<Contact/>}/>
     </Routes>
     </>
    
  );
}

export default App;
