import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home/Home';
import Produtos from './pages/Produtos';

function App() {
  return (
    <Router>
      {/* Menu de navegação obrigatório */}
      <nav style={{ padding: '1rem', background: '#f4f4f4', display: 'flex', gap: '1rem' }}>
        <Link to="/">Home</Link>
        <Link to="/produtos">Gerenciar Produtos</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/produtos" element={<Produtos />} />
      </Routes>
    </Router>
  );
}

export default App;