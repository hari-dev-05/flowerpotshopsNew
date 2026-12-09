import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import ToastNotification from './components/ToastNotification';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CartPage from './pages/CartPage';

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <div className="min-h-screen flex flex-col bg-cream text-charcoal">
            <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage searchQuery={searchQuery} />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/cart" element={<CartPage />} />
              </Routes>
            </main>
            <footer className="py-6 text-center text-xs text-sage-700 border-t border-sage-200/60 bg-warm-white">
              © {new Date().getFullYear()} Bloom &amp; Pot. Crafted for plant lovers.
            </footer>
            <ToastNotification />
          </div>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
