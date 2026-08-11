import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import About from './About';
import Contact from './Contact';
import Home from './Home';
import Counter from './Counter';
import Sum from './Sum'; 

function App() {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Hello React JS</h1>
      <Router>
        <nav>
          <Link to="/home">Home</Link> - {" "}
          <Link to="/about">About</Link> - {" "}
          <Link to="/contact">Contact</Link> - {" "}
          <Link to="/counter">Counter</Link> - {" "}
          <Link to="/sum">Sum</Link> {/* <-- Add navigation link */}
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/counter" element={<Counter />} />
          <Route path="/sum" element={<Sum />} /> {/* <-- Add route */}
        </Routes>
      </Router>
    </div>
  );
}

export default App;