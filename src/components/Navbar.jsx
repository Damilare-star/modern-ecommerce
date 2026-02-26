import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, X, Search, LayoutDashboard } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { cartCount } = useCart();

  return (
    <nav className="sticky top-0 z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
            LUXE
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="hover:text-purple-400 transition-colors">
              Home
            </Link>
            <Link to="/products" className="hover:text-purple-400 transition-colors">
              Shop
            </Link>
            <Link to="/dashboard" className="hover:text-purple-400 transition-colors flex items-center gap-2">
              <LayoutDashboard size={18} />
              Dashboard
            </Link>
            <Link to="/cart" className="relative hover:text-purple-400 transition-colors">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-purple-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden hover:text-purple-400 transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/10"
          >
            <div className="px-4 py-4 space-y-3">
              <Link
                to="/"
                onClick={() => setIsOpen(false)}
                className="block hover:text-purple-400 transition-colors"
              >
                Home
              </Link>
              <Link
                to="/products"
                onClick={() => setIsOpen(false)}
                className="block hover:text-purple-400 transition-colors"
              >
                Shop
              </Link>
              <Link
                to="/dashboard"
                onClick={() => setIsOpen(false)}
                className="block hover:text-purple-400 transition-colors"
              >
                Dashboard
              </Link>
              <Link
                to="/cart"
                onClick={() => setIsOpen(false)}
                className="block hover:text-purple-400 transition-colors flex items-center gap-2"
              >
                <ShoppingCart size={20} />
                Cart {cartCount > 0 && `(${cartCount})`}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
