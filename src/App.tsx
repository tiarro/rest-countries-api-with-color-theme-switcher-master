import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import ThemeToggle from './components/ThemeToggle';
import HomePage from './pages/HomePage';
import CountryDetail from './pages/CountryDetail';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="app">
          <header className="app-header">
            <div className="app-header__content">
              <Link to="/" className="logo">
                🌍 REST Countries API
              </Link>
              <ThemeToggle />
            </div>
          </header>

          <main className="app-main">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/country/:countryCode" element={<CountryDetail />} />
            </Routes>
          </main>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
