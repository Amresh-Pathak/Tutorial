import { Link } from 'react-router-dom';
import { Plus, Star } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

export default function ProductCard({ product }) {
    const { addToCart } = useCart();
    const { addToast } = useToast();

    const handleAddToCart = (e) => {
        e.preventDefault();
        addToCart(product);
        addToast(`Added ${product.name} to cart`, 'success');
    };

    return (
        <Link to={`/product/${product.id}`} className="group relative bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col h-full">
            {/* Badge */}
            {product.prescriptionRequired && (
                <div className="absolute top-3 left-3 bg-red-50 text-red-600 text-xs font-bold px-2 py-1 rounded-full border border-red-100 z-10">
                    Rx Required
                </div>
            )}

            {/* Image */}
            <div className="aspect-square bg-gray-50 relative overflow-hidden">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                {/* Quick Add Overlay */}
                <button
                    onClick={handleAddToCart}
                    className="absolute bottom-3 right-3 bg-white p-2 rounded-full shadow-md text-primary-600 hover:bg-primary-600 hover:text-white transition-colors translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 duration-300"
                >
                    <Plus size={20} />
                </button>
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col flex-1">
                <div className="text-xs text-gray-400 mb-1">{product.brand}</div>
                <h3 className="font-semibold text-gray-800 mb-1 group-hover:text-primary-600 transition-colors line-clamp-1">
                    {product.name}
                </h3>

                <div className="flex items-center gap-1 mb-3">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs text-gray-500 font-medium">{product.rating}</span>
                    <span className="text-xs text-gray-300">•</span>
                    <span className="text-xs text-gray-400">{product.reviews} reviews</span>
                </div>

                <div className="mt-auto flex items-center justify-between">
                    <div className="flex flex-col">
                        <span className="font-bold text-lg text-gray-900">₹{product.price.toFixed(2)}</span>
                        {product.originalPrice && (
                            <span className="text-xs text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
                        )}
                    </div>
                    <button
                        onClick={handleAddToCart}
                        className="text-xs font-medium text-primary-600 hover:text-primary-700 bg-primary-50 hover:bg-primary-100 px-3 py-1.5 rounded-lg transition-colors"
                    >
                        Add
                    </button>
                </div>
            </div>
        </Link>
    );
}
