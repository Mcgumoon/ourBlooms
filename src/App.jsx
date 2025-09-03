import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import ScrollToTop from './components/ScrollToTop';
import {Home, AboutUs, Contact, Gallery} from './content';

import Layout from './Layout';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes >
        <Route element={<Layout />} >
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<AboutUs />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/gallery' element={<Gallery />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
