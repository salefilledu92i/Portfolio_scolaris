import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LenisProvider from './components/LenisProvider';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Services from './pages/Services';
import Projects from './pages/Projects';
import About from './pages/About';
import Contact from './pages/Contact';

export default function App() {
  return (
    <BrowserRouter>
      <LenisProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="/start" element={<Contact />} />
        </Routes>
      </LenisProvider>
    </BrowserRouter>
  );
}
