import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag, Loader2, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { user, loading: authLoading } = useAuth();
  const { items, totalAmount, loading, updateQuantity, removeItem } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login');
    }
  }, [authLoading, user, navigate]);

  if (authLoading || loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-sage-700 gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-sage-600" />
        <p className="text-sm font-medium">Loading your cart...</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14"
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-charcoal">Your Shopping Cart</h1>
          <p className="text-sm text-sage-700 mt-1">
            Saved securely to your Bloom &amp; Pot account
          </p>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-sage-700 hover:text-charcoal transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Continue Shopping</span>
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="bg-warm-white rounded-3xl p-12 text-center border border-sage-200/80 shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-sage-100 text-sage-600 flex items-center justify-center mx-auto mb-4">
            <ShoppingBag className="w-7 h-7" />
          </div>
          <h2 className="text-lg font-semibold text-charcoal mb-1">Your cart is empty</h2>
          <p className="text-sm text-sage-700 mb-6">
            Explore our collection and add some handcrafted flowerpots.
          </p>
          <Link
            to="/"
            className="inline-flex items-center px-6 py-2.5 rounded-full bg-sage-600 hover:bg-sage-700 text-white text-sm font-medium transition-colors"
          >
            Browse Flowerpots
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-warm-white rounded-3xl border border-sage-200/80 shadow-sm divide-y divide-sage-200/60 overflow-hidden">
            {items.map(({ product, quantity, subtotal }) => (
              <div
                key={product._id}
                className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 justify-between"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-20 h-20 rounded-2xl object-cover bg-sage-100 shrink-0"
                  />
                  <div>
                    <h3 className="font-semibold text-base text-charcoal">
                      {product.name}
                    </h3>
                    <p className="text-sm text-sage-700 mt-0.5">₹{product.price} each</p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-5">
                  {/* Quantity Controls */}
                  <div className="inline-flex items-center rounded-xl border border-sage-200 bg-sage-50">
                    <button
                      onClick={() =>
                        quantity > 1
                          ? updateQuantity(product._id, quantity - 1)
                          : removeItem(product._id)
                      }
                      aria-label="Decrease quantity"
                      className="p-2 text-charcoal hover:bg-sage-200/50 rounded-l-xl transition-colors cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-3.5 text-sm font-semibold text-charcoal">
                      {quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(product._id, quantity + 1)}
                      aria-label="Increase quantity"
                      className="p-2 text-charcoal hover:bg-sage-200/50 rounded-r-xl transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Subtotal */}
                  <div className="text-right min-w-20">
                    <p className="font-semibold text-base text-charcoal">₹{subtotal}</p>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeItem(product._id)}
                    aria-label={`Remove ${product.name}`}
                    className="p-2 text-sage-600 hover:text-terracotta-600 hover:bg-terracotta-500/10 rounded-xl transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Total Summary */}
          <div className="bg-warm-white rounded-3xl p-6 border border-sage-200/80 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-sm text-sage-700">Total Cart Amount</p>
              <p className="text-2xl font-bold text-charcoal mt-0.5">₹{totalAmount}</p>
            </div>
            <Link
              to="/"
              className="px-6 py-2.5 rounded-full bg-sage-600 hover:bg-sage-700 text-white text-sm font-medium transition-colors"
            >
              Add More Pots
            </Link>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default CartPage;
