import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, LogOut, User, Sprout } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = ({ searchQuery, onSearchChange }) => {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleSearchInput = (e) => {
    const value = e.target.value;
    if (onSearchChange) {
      onSearchChange(value);
    }
    if (location.pathname !== '/') {
      navigate('/');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-warm-white/90 backdrop-blur-md border-b border-sage-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 text-sage-700 hover:text-sage-600 transition-colors shrink-0"
        >
          <span className="w-9 h-9 rounded-xl bg-sage-500 text-white flex items-center justify-center shadow-sm">
            <Sprout className="w-5 h-5" />
          </span>
          <span className="font-semibold text-lg tracking-tight text-charcoal">
            Bloom &amp; Pot
          </span>
        </Link>

        {/* Search Bar */}
        <div className="flex-1 max-w-md hidden sm:block">
          <div className="relative">
            <Search className="w-4 h-4 text-sage-600 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchInput}
              placeholder="Search flowerpots..."
              aria-label="Search flowerpots"
              className="w-full pl-10 pr-4 py-2 text-sm bg-sage-50 border border-sage-200 rounded-full text-charcoal placeholder:text-sage-600/70 focus:outline-none focus:ring-2 focus:ring-sage-500/40 focus:border-sage-500 transition-all"
            />
          </div>
        </div>

        {/* Right Actions */}
        <nav className="flex items-center gap-3 sm:gap-4 shrink-0">
          <Link
            to="/cart"
            className="relative inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium text-charcoal hover:bg-sage-100 transition-colors"
            aria-label="Shopping Cart"
          >
            <ShoppingBag className="w-5 h-5 text-sage-700" />
            <span className="hidden md:inline">Cart</span>
            {totalItems > 0 && (
              <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 text-xs font-semibold text-white bg-terracotta-500 rounded-full">
                {totalItems}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="hidden md:inline-flex items-center gap-1.5 text-sm text-sage-700 font-medium bg-sage-100 px-3 py-1.5 rounded-full">
                <User className="w-4 h-4" />
                {user.name}
              </span>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium text-charcoal hover:bg-sage-100 border border-sage-200 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4 text-terracotta-500" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-4 py-2 rounded-full text-sm font-medium text-charcoal hover:bg-sage-100 transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 rounded-full text-sm font-medium text-white bg-sage-600 hover:bg-sage-700 transition-colors shadow-sm"
              >
                Register
              </Link>
            </div>
          )}
        </nav>
      </div>

      {/* Mobile Search Bar */}
      <div className="sm:hidden px-4 pb-3">
        <div className="relative">
          <Search className="w-4 h-4 text-sage-600 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchInput}
            placeholder="Search flowerpots..."
            aria-label="Search flowerpots"
            className="w-full pl-10 pr-4 py-2 text-sm bg-sage-50 border border-sage-200 rounded-full text-charcoal placeholder:text-sage-600/70 focus:outline-none focus:ring-2 focus:ring-sage-500/40"
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
