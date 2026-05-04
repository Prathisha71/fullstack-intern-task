import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import LoginPage from './pages/Login.jsx';
import RegisterPage from './pages/Register.jsx';
import TemplatesPage from './pages/Templates.jsx';
import FavoritesPage from './pages/Favorites.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { getToken, removeToken, getUser } from './services/auth.js';

function App() {
  const navigate = useNavigate();
  const token = getToken();
  const user = getUser();

  const handleLogout = () => {
    removeToken();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur sticky top-0 z-20">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link to="/templates" className="text-xl font-semibold text-slate-900">Template Store</Link>
          <nav className="flex items-center gap-3 text-sm font-medium text-slate-700">
            <Link to="/templates" className="hover:text-slate-900">Templates</Link>
            <Link to="/favorites" className="hover:text-slate-900">My Favorites</Link>
            {token ? (
              <>
                <span className="hidden sm:inline">Hi, {user?.name}</span>
                <button onClick={handleLogout} className="rounded-md bg-slate-900 px-3 py-2 text-white hover:bg-slate-700">Logout</button>
              </>
            ) : (
              <Link to="/login" className="rounded-md bg-slate-900 px-3 py-2 text-white hover:bg-slate-700">Login</Link>
            )}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <Routes>
          <Route path="/" element={<TemplatesPage />} />
          <Route path="/templates" element={<TemplatesPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/favorites" element={<ProtectedRoute><FavoritesPage /></ProtectedRoute>} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
