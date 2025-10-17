import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Home from './pages/Home';
import Quiz from './pages/Quiz';
import 'bootstrap/dist/css/bootstrap.min.css';

/**
 * Composant App - Racine de l'application StreamFlix
 * Configure React Router et la structure globale de l'application
 */
function App() {
  return (
    <Router>
      <div className="app">
        {/* Navbar fixe en haut */}
        <Navbar />

        {/* Contenu principal avec routes */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quiz" element={<Quiz />} />
          </Routes>
        </main>

        {/* Footer en bas */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
