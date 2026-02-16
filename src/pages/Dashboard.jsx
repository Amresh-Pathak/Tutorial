import { useAuth } from '../context/AuthContext';
import { Package, MapPin, User, Settings, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    if (!user) {
        navigate('/login');
        return null;
    }

    const mockOrders = [
        { id: '#ORD-7752', date: '24 Oct, 2023', status: 'Delivered', total: 4599.00, items: 3 },
        { id: '#ORD-7751', date: '12 Oct, 2023', status: 'Delivered', total: 2850.00, items: 2 },
        { id: '#ORD-7750', date: '28 Sep, 2023', status: 'Processing', total: 11200.00, items: 5 },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

                {/* Sidebar */}
                <div className="lg:col-span-1 space-y-4">
                    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm text-center">
                        <img
                            src={user.avatar}
                            alt={user.name}
                            className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-primary-50"
                        />
                        <h2 className="font-bold text-xl text-gray-900">{user.name}</h2>
                        <p className="text-gray-500 text-sm">{user.email}</p>
                    </div>

                    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                        <nav className="flex flex-col">
                            <a href="#" className="flex items-center gap-3 px-6 py-4 bg-primary-50 text-primary-700 font-medium border-l-4 border-primary-600">
                                <User size={20} /> My Profile
                            </a>
                            <a href="#" className="flex items-center gap-3 px-6 py-4 text-gray-600 hover:bg-gray-50 transition-colors">
                                <Package size={20} /> My Orders
                            </a>
                            <a href="#" className="flex items-center gap-3 px-6 py-4 text-gray-600 hover:bg-gray-50 transition-colors">
                                <MapPin size={20} /> Addresses
                            </a>
                            <a href="#" className="flex items-center gap-3 px-6 py-4 text-gray-600 hover:bg-gray-50 transition-colors">
                                <Settings size={20} /> Settings
                            </a>
                            <button
                                onClick={() => { logout(); navigate('/'); }}
                                className="flex items-center gap-3 px-6 py-4 text-red-600 hover:bg-red-50 transition-colors w-full text-left border-t border-gray-100"
                            >
                                <LogOut size={20} /> Sign Out
                            </button>
                        </nav>
                    </div>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-3 space-y-8">

                    {/* Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-gray-500 font-medium">Total Orders</h3>
                                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                                    <Package size={20} />
                                </div>
                            </div>
                            <p className="text-3xl font-bold text-gray-900">12</p>
                        </div>
                        {/* More stats if needed */}
                    </div>

                    {/* Recent Orders */}
                    <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
                        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                            <h3 className="font-bold text-gray-900 text-lg">Recent Orders</h3>
                            <a href="#" className="text-primary-600 text-sm font-medium hover:underline">View All</a>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="text-left text-sm text-gray-500 bg-gray-50/50">
                                        <th className="px-6 py-4 font-medium">Order ID</th>
                                        <th className="px-6 py-4 font-medium">Date</th>
                                        <th className="px-6 py-4 font-medium">Items</th>
                                        <th className="px-6 py-4 font-medium">Total</th>
                                        <th className="px-6 py-4 font-medium">Status</th>
                                        <th className="px-6 py-4 font-medium">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {mockOrders.map((order) => (
                                        <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900">{order.id}</td>
                                            <td className="px-6 py-4 text-gray-600">{order.date}</td>
                                            <td className="px-6 py-4 text-gray-600">{order.items} items</td>
                                            <td className="px-6 py-4 font-bold text-gray-900">₹{order.total.toFixed(2)}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${order.status === 'Delivered'
                                                    ? 'bg-green-50 text-green-700 border-green-100'
                                                    : 'bg-yellow-50 text-yellow-700 border-yellow-100'
                                                    }`}>
                                                    {order.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <button className="text-primary-600 hover:text-primary-800 font-medium text-sm">
                                                    View Details
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
