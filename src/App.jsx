import './index.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Services from './pages/Services.jsx'
import Events from './pages/Events.jsx'
import Contact from './pages/Contact.jsx'
import Give from './pages/Give.jsx'
import Gallery from './pages/Gallery.jsx'
import ReachOut from './pages/ReachOut.jsx';
import Testimonies from './pages/Testimonies.jsx'
import Recordings from './pages/Recordings.jsx'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <>
      <div>
        <Router basename={import.meta.env.BASE_URL}>
          <Nav />
            <Routes>
                <Route path="/" className="active Home" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />}/>
                <Route path="/events" element={<Events />} />
                <Route path="/contact" element={<Contact />}/>
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/reachout" element={<ReachOut />}/>
                <Route path="/testimonies" element={<Testimonies/>} />
                <Route path="/recordings" element={<Recordings />} />
                <Route path="/give" element={<Give />} className="menu-toggle"/>
            </Routes>
        </Router>
        <Footer />
      </div>
    </>
  )
}

export default App
