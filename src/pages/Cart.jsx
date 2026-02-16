import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, AlertCircle, Upload, Plus, Minus, ArrowLeft, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function Cart() {
    const { cartItems, removeFromCart, updateQuantity, subtotal, clearCart } = useCart();
    const { user } = useAuth();
    const { addToast } = useToast();
    const navigate = useNavigate();
    const fileInputRef = useRef(null);
    const [prescriptionFile, setPrescriptionFile] = useState(null);

    const handleCheckout = () => {
        if (!user) {
            addToast('Please login to checkout', 'info');
            navigate('/login');
            return;
        }

        const needsPrescription = cartItems.some(item => item.prescriptionRequired);
        if (needsPrescription && !prescriptionFile) {
            addToast('Please upload a prescription for the required items.', 'error');
            fileInputRef.current?.scrollIntoView({ behavior: 'smooth' });
            return;
        }

        // Mock Checkout
        addToast('Order placed successfully!', 'success');
        clearCart();
        navigate('/dashboard');
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setPrescriptionFile(e.target.files[0]);
            addToast('Prescription uploaded', 'success');
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Your Cart is Empty</h2>
                <p className="text-gray-500 mb-8 max-w-md mx-auto">Looks like you haven&apos;t added anything to your cart yet. Browse our products to find what you need.</p>
                <Link
                    to="/shop"
                    className="inline-flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors"
                >
                    <ArrowLeft size={18} /> Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart ({cartItems.length} items)</h1>

            <div className="lg:grid grid-cols-12 gap-12">
                {/* Cart Items */}
                <div className="lg:col-span-8 space-y-6">
                    {cartItems.map((item) => (
                        <div key={item.id} className="flex gap-6 p-6 bg-white rounded-xl border border-gray-100 shadow-sm relative group transition-colors hover:border-primary-100">
                            <Link to={`/product/${item.id}`} className="shrink-0 w-24 h-24 bg-gray-50 rounded-lg overflow-hidden border border-gray-200">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            </Link>

                            <div className="flex-1 flex flex-col justify-between">
                                <div>
                                    <div className="flex justify-between items-start">
                                        <Link to={`/product/${item.id}`} className="font-semibold text-lg text-gray-900 hover:text-primary-600 transition-colors line-clamp-1">
                                            {item.name}
                                        </Link>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="text-gray-400 hover:text-red-500 transition-colors p-1"
                                            title="Remove Item"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                    <p className="text-sm text-gray-500">{item.brand}</p>

                                    {item.prescriptionRequired && (
                                        <div className="flex items-center gap-1.5 mt-2 text-xs font-medium text-blue-600 bg-blue-50 w-fit px-2 py-1 rounded">
                                            <AlertCircle size={12} /> Prescription Required
                                        </div>
                                    )}
                                </div>

                                <div className="flex items-end justify-between mt-4">
                                    <div className="flex items-center border border-gray-200 rounded-lg">
                                        <button
                                            onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                            className="p-1.5 hover:bg-gray-50 text-gray-500 disabled:opacity-50 transition-colors"
                                            disabled={item.quantity <= 1}
                                        >
                                            <Minus size={14} />
                                        </button>
                                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="p-1.5 hover:bg-gray-50 text-gray-500 transition-colors"
                                        >
                                            <Plus size={14} />
                                        </button>
                                    </div>
                                    <div className="text-right">
                                        <span className="block font-bold text-lg text-gray-900">
                                            ₹{(item.price * item.quantity).toFixed(2)}
                                        </span>
                                        {item.quantity > 1 && (
                                            <span className="text-xs text-gray-400">
                                                ₹{item.price.toFixed(2)} each
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Prescription Upload Section */}
                    {cartItems.some(item => item.prescriptionRequired) && (
                        <div className="mt-8 bg-blue-50 border border-blue-100 rounded-xl p-6" ref={fileInputRef}>
                            <h3 className="font-semibold text-blue-900 flex items-center gap-2 mb-2">
                                <Upload className="h-5 w-5" /> Upload Prescription
                            </h3>
                            <p className="text-sm text-blue-700 mb-4">
                                Some items in your cart require a valid prescription. Please upload a clear image of your doctor&apos;s prescription.
                            </p>

                            <div className="flex items-center gap-4">
                                <label className="flex items-center gap-2 px-4 py-2 bg-white border border-blue-200 rounded-lg text-blue-700 font-medium cursor-pointer hover:bg-blue-50 transition-colors shadow-sm">
                                    <Upload size={18} />
                                    Choose File
                                    <input
                                        type="file"
                                        accept="image/*,.pdf"
                                        className="hidden"
                                        onChange={handleFileChange}
                                    />
                                </label>
                                {prescriptionFile && (
                                    <span className="text-sm text-green-600 font-medium flex items-center gap-1">
                                        <Check size={14} /> {prescriptionFile.name}
                                    </span>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-4">
                    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm sticky top-24">
                        <h3 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h3>

                        <div className="space-y-3 mb-6">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>₹{subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Shipping Estimate</span>
                                <span>{subtotal > 500 ? 'FREE' : '₹50.00'}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Tax Estimate</span>
                                <span>₹{(subtotal * 0.08).toFixed(2)}</span>
                            </div>
                        </div>

                        <div className="border-t border-gray-100 pt-4 mb-6">
                            <div className="flex justify-between items-end">
                                <span className="font-bold text-gray-900">Order Total</span>
                                <div className="text-right">
                                    <span className="block font-bold text-2xl text-primary-600">
                                        ₹{(subtotal + (subtotal > 500 ? 0 : 50) + (subtotal * 0.08)).toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={handleCheckout}
                            className="w-full bg-primary-600 text-white py-3 rounded-xl font-bold hover:bg-primary-700 transition-all hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
                        >
                            Proceed to Checkout
                        </button>

                        <p className="text-xs text-gray-400 text-center mt-4">
                            Secure Checkout powered by MockPay
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
