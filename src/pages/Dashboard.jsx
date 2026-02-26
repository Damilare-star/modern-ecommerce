import { motion } from 'framer-motion';
import { DollarSign, Package, ShoppingBag, TrendingUp } from 'lucide-react';

export default function Dashboard() {
  const stats = [
    { icon: DollarSign, label: 'Total Sales', value: '$45,231', change: '+12.5%' },
    { icon: Package, label: 'Total Products', value: '12', change: '+2' },
    { icon: ShoppingBag, label: 'Total Orders', value: '156', change: '+8.2%' },
    { icon: TrendingUp, label: 'Growth', value: '23.5%', change: '+4.3%' },
  ];

  const recentOrders = [
    { id: '#ORD-001', customer: 'John Doe', product: 'Wireless Headphones', amount: 299.99, status: 'Delivered' },
    { id: '#ORD-002', customer: 'Jane Smith', product: 'Smart Watch Pro', amount: 399.99, status: 'Processing' },
    { id: '#ORD-003', customer: 'Mike Johnson', product: 'Mechanical Keyboard', amount: 149.99, status: 'Shipped' },
    { id: '#ORD-004', customer: 'Sarah Williams', product: 'Designer Sunglasses', amount: 179.99, status: 'Delivered' },
    { id: '#ORD-005', customer: 'Tom Brown', product: 'Portable Speaker', amount: 129.99, status: 'Processing' },
  ];

  const salesData = [
    { month: 'Jan', sales: 4200 },
    { month: 'Feb', sales: 5100 },
    { month: 'Mar', sales: 4800 },
    { month: 'Apr', sales: 6200 },
    { month: 'May', sales: 7500 },
    { month: 'Jun', sales: 8900 },
  ];

  const maxSales = Math.max(...salesData.map(d => d.sales));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
          Dashboard
        </h1>
        <p className="text-gray-400">Overview of your store performance</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-500/20 rounded-xl">
                <stat.icon className="text-purple-400" size={24} />
              </div>
              <span className="text-green-400 text-sm font-semibold">
                {stat.change}
              </span>
            </div>
            <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
            <p className="text-3xl font-bold">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2 glass rounded-2xl p-6">
          <h2 className="text-2xl font-bold mb-6">Sales Overview</h2>
          <div className="flex items-end justify-between h-64 gap-4">
            {salesData.map((data, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(data.sales / maxSales) * 100}%` }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="w-full bg-gradient-to-t from-purple-600 to-pink-600 rounded-t-lg min-h-[20px]"
                />
                <div className="text-center">
                  <p className="text-xs text-gray-400">{data.month}</p>
                  <p className="text-sm font-semibold">${(data.sales / 1000).toFixed(1)}k</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <h2 className="text-2xl font-bold mb-6">Quick Stats</h2>
          <div className="space-y-4">
            <div className="p-4 bg-white/5 rounded-xl">
              <p className="text-sm text-gray-400 mb-1">Avg Order Value</p>
              <p className="text-2xl font-bold text-purple-400">$289.99</p>
            </div>
            <div className="p-4 bg-white/5 rounded-xl">
              <p className="text-sm text-gray-400 mb-1">Conversion Rate</p>
              <p className="text-2xl font-bold text-purple-400">3.2%</p>
            </div>
            <div className="p-4 bg-white/5 rounded-xl">
              <p className="text-sm text-gray-400 mb-1">Customer Satisfaction</p>
              <p className="text-2xl font-bold text-purple-400">4.8/5</p>
            </div>
          </div>
        </div>
      </div>

      <div className="glass rounded-2xl p-6">
        <h2 className="text-2xl font-bold mb-6">Recent Orders</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-3 px-4 text-gray-400 font-semibold">Order ID</th>
                <th className="text-left py-3 px-4 text-gray-400 font-semibold">Customer</th>
                <th className="text-left py-3 px-4 text-gray-400 font-semibold">Product</th>
                <th className="text-left py-3 px-4 text-gray-400 font-semibold">Amount</th>
                <th className="text-left py-3 px-4 text-gray-400 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order, index) => (
                <motion.tr
                  key={order.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors"
                >
                  <td className="py-4 px-4 font-mono text-sm">{order.id}</td>
                  <td className="py-4 px-4">{order.customer}</td>
                  <td className="py-4 px-4 text-gray-400">{order.product}</td>
                  <td className="py-4 px-4 font-semibold">${order.amount}</td>
                  <td className="py-4 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        order.status === 'Delivered'
                          ? 'bg-green-500/20 text-green-400'
                          : order.status === 'Shipped'
                          ? 'bg-blue-500/20 text-blue-400'
                          : 'bg-yellow-500/20 text-yellow-400'
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
