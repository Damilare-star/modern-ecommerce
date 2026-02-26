import { Minus, Plus, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="glass rounded-2xl p-4 flex gap-4"
    >
      <img
        src={item.image}
        alt={item.title}
        className="w-24 h-24 object-cover rounded-xl"
      />

      <div className="flex-1">
        <h3 className="font-semibold mb-1">{item.title}</h3>
        <p className="text-sm text-gray-400 mb-2">{item.category}</p>
        <p className="text-purple-400 font-bold">${item.price}</p>
      </div>

      <div className="flex flex-col items-end justify-between">
        <button
          onClick={() => removeFromCart(item.id)}
          className="text-red-400 hover:text-red-300 transition-colors"
        >
          <Trash2 size={18} />
        </button>

        <div className="flex items-center gap-2 glass rounded-lg p-1">
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            className="p-1 hover:bg-white/10 rounded transition-colors"
          >
            <Minus size={16} />
          </button>
          <span className="w-8 text-center font-semibold">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="p-1 hover:bg-white/10 rounded transition-colors"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
