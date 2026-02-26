import { Link } from 'react-router-dom';
import { ShoppingCart, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    toggleWishlist(product);
  };

  return (
    <Link to={`/product/${product.id}`}>
      <motion.div
        whileHover={{ y: -8 }}
        className="glass rounded-2xl overflow-hidden glass-hover group"
      >
        <div className="relative overflow-hidden aspect-square">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <button
            onClick={handleWishlist}
            className="absolute top-4 right-4 p-2 glass rounded-full hover:bg-white/20 transition-colors"
          >
            <Heart
              size={20}
              className={isInWishlist(product.id) ? 'fill-red-500 text-red-500' : ''}
            />
          </button>
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <h3 className="font-semibold text-lg mb-1 line-clamp-1">
                {product.title}
              </h3>
              <p className="text-sm text-gray-400 line-clamp-2">
                {product.description}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between mt-4">
            <div>
              <p className="text-2xl font-bold text-purple-400">
                ${product.price}
              </p>
              <div className="flex items-center gap-1 mt-1">
                <span className="text-yellow-400">★</span>
                <span className="text-sm text-gray-400">{product.rating}</span>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              className="p-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl hover:shadow-lg hover:shadow-purple-500/50 transition-all"
            >
              <ShoppingCart size={20} />
            </button>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
