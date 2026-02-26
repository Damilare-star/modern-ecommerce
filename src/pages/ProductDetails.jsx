import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, ArrowLeft, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Link to="/products" className="text-purple-400 hover:underline">
          Back to products
        </Link>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
      >
        <ArrowLeft size={20} />
        Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass rounded-2xl overflow-hidden"
        >
          <img
            src={product.image}
            alt={product.title}
            className="w-full aspect-square object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col justify-center"
        >
          <div className="inline-block px-4 py-1 glass rounded-full text-sm mb-4 w-fit">
            {product.category}
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {product.title}
          </h1>

          <div className="flex items-center gap-2 mb-6">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  className={i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600'}
                />
              ))}
            </div>
            <span className="text-gray-400">({product.rating})</span>
          </div>

          <p className="text-5xl font-bold text-purple-400 mb-6">
            ${product.price}
          </p>

          <p className="text-gray-300 text-lg mb-8 leading-relaxed">
            {product.description}
          </p>

          <div className="flex gap-4">
            <button
              onClick={handleAddToCart}
              className="flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transition-all"
            >
              <ShoppingCart size={20} />
              Add to Cart
            </button>

            <button
              onClick={() => toggleWishlist(product)}
              className="p-4 glass rounded-2xl hover:bg-white/10 transition-colors"
            >
              <Heart
                size={24}
                className={isInWishlist(product.id) ? 'fill-red-500 text-red-500' : ''}
              />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-8 glass rounded-2xl p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-400">2-3</p>
              <p className="text-sm text-gray-400">Days Delivery</p>
            </div>
            <div className="text-center border-x border-white/10">
              <p className="text-2xl font-bold text-purple-400">1 Year</p>
              <p className="text-sm text-gray-400">Warranty</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-400">Free</p>
              <p className="text-sm text-gray-400">Returns</p>
            </div>
          </div>
        </motion.div>
      </div>

      {relatedProducts.length > 0 && (
        <div>
          <h2 className="text-3xl font-bold mb-8">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
