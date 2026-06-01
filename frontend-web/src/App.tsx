import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { Pizzeria } from './pages/Pizzeria';
import { Builder } from './pages/Builder';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pizzeria/:id" element={<Pizzeria />} />
        <Route path="/builder/:id" element={<Builder />} />
      </Routes>
    </Router>
  );
}

export default App;
