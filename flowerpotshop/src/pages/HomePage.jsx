import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Leaf, Loader2 } from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';

const HomePage = ({ searchQuery }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const timer = setTimeout(async () => {
      setLoading(true);
      setError('');
      try {
        const params = searchQuery.trim() ? { search: searchQuery.trim() } : {};
        const { data } = await api.get('/products', { params });
        setProducts(data.products || []);
      } catch (err) {
        console.error('Failed to load products:', err);
        setError('Could not load products. Please make sure the backend server is running.');
      } finally {
        setLoading(false);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sage-100 via-cream to-sage-50 border-b border-sage-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sage-200/60 text-sage-700 text-xs font-semibold uppercase tracking-wider mb-4">
              <Leaf className="w-3.5 h-3.5" />
              Nature-Inspired Planters
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold text-charcoal tracking-tight leading-tight mb-4">
              Bring warmth &amp; greenery to every corner.
            </h1>
            <p className="text-base sm:text-lg text-sage-700/90 max-w-lg mb-6 leading-relaxed">
              Discover handcrafted terracotta, ceramic, and wooden flowerpots designed to help your indoor plants thrive in style.
            </p>
            <a
              href="#collection"
              className="inline-flex items-center px-6 py-3 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white font-medium text-sm shadow-sm transition-colors"
            >
              Explore Collection
            </a>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border border-sage-200/80">
              <img
                src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1000&q=80"
                alt="Indoor plants in terracotta and ceramic pots"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="collection" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal tracking-tight">
              Our Flowerpot Collection
            </h2>
            <p className="text-sm text-sage-700 mt-1">
              {searchQuery.trim()
                ? `Showing results for "${searchQuery.trim()}"`
                : 'Thoughtfully crafted pots for succulents, ferns, and statement plants.'}
            </p>
          </div>
        </div>

        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center text-sage-700 gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-sage-600" />
            <p className="text-sm font-medium">Loading flowerpots...</p>
          </div>
        ) : error ? (
          <div className="py-12 px-6 rounded-2xl bg-terracotta-500/10 border border-terracotta-500/20 text-center text-terracotta-600 text-sm">
            {error}
          </div>
        ) : products.length === 0 ? (
          <div className="py-16 text-center bg-warm-white rounded-2xl border border-sage-200/70">
            <p className="text-charcoal font-medium mb-1">No flowerpots found</p>
            <p className="text-sm text-sage-700">
              Try searching with a different keyword.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </motion.div>
  );
};

export default HomePage;
