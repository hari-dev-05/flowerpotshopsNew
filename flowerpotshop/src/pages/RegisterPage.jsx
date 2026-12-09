import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sprout, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name.trim() || !email.trim() || !password) {
      setError('All fields are required.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setSubmitting(true);
    try {
      const data = await register(name, email, password);
      setSuccess(data.message || 'Account created! Redirecting to login...');
      setTimeout(() => {
        navigate('/login');
      }, 1000);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12"
    >
      <div className="w-full max-w-md bg-warm-white rounded-3xl p-8 border border-sage-200/80 shadow-sm">
        <div className="text-center mb-7">
          <div className="w-11 h-11 rounded-2xl bg-sage-100 text-sage-700 flex items-center justify-center mx-auto mb-3">
            <Sprout className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-charcoal">Create your account</h1>
          <p className="text-sm text-sage-700 mt-1">
            Join Bloom &amp; Pot to save your favorite planters
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-terracotta-500/10 border border-terracotta-500/25 text-terracotta-600 text-sm">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-4 p-3 rounded-xl bg-sage-100 border border-sage-300 text-sage-700 text-sm">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-1.5">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Aarav Sharma"
              required
              className="w-full px-4 py-2.5 rounded-xl bg-sage-50 border border-sage-200 text-charcoal text-sm focus:outline-none focus:ring-2 focus:ring-sage-500/40 focus:border-sage-500"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-1.5">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="w-full px-4 py-2.5 rounded-xl bg-sage-50 border border-sage-200 text-charcoal text-sm focus:outline-none focus:ring-2 focus:ring-sage-500/40 focus:border-sage-500"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-charcoal mb-1.5">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              required
              className="w-full px-4 py-2.5 rounded-xl bg-sage-50 border border-sage-200 text-charcoal text-sm focus:outline-none focus:ring-2 focus:ring-sage-500/40 focus:border-sage-500"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 px-4 rounded-xl bg-sage-600 hover:bg-sage-700 disabled:opacity-60 text-white font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Creating Account...</span>
              </>
            ) : (
              'Create Account'
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-sage-700">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-terracotta-600 hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </motion.div>
  );
};

export default RegisterPage;
