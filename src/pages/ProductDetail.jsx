import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Truck, ShieldCheck, Heart, Share2, Minus, Plus } from 'lucide-react';
import { medicines } from '../data/medicines';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import ProductCard from '../components/features/ProductCard';

export default function ProductDetail() {
    const { id } = useParams();
    const { addToCart } = useCart();
    const { addToast } = useToast();
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState('description');

    useEffect(() => {
        const found = medicines.find(p => p.id === parseInt(id));
        setProduct(found);
        setQuantity(1);
        window.scrollTo(0, 0);
    }, [id]);

    if (!product) {
        return <div className="p-10 text-center">Loading...</div>;
    }

    const handleAddToCart = () => {
        addToCart(product, quantity);
        addToast(`Added ${quantity} x ${product.name} to cart`, 'success');
    };

    const relatedProducts = medicines
        .filter(p => p.category === product.category && p.id !== product.id)
        .slice(0, 4);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

            {/* Breadcrumb */}
            <nav className="text-sm text-gray-500 mb-8 flex items-center gap-2">
                <Link to="/" className="hover:text-primary-600">Home</Link>
                <span>/</span>
                <Link to={`/shop?category=${product.category.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-primary-600">{product.category}</Link>
                <span>/</span>
                <span className="text-gray-900 font-medium">{product.name}</span>
            </nav>

            <div className="grid lg:grid-cols-2 gap-12 mb-16">
                {/* Gallery */}
                <div className="space-y-4">
                    <div className="aspect-square bg-gray-50 rounded-2xl overflow-hidden border border-gray-200">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* Info */}
                <div className="space-y-6">
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
                            <div className="text-sm text-gray-500">Brand: <span className="font-medium text-primary-600">{product.brand}</span></div>
                        </div>
                        <div className="flex gap-2">
                            <button className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-red-500 transition-colors">
                                <Heart />
                            </button>
                            <button className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-blue-500 transition-colors">
                                <Share2 />
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                            <span className="font-bold text-gray-900">{product.rating}</span>
                        </div>
                        <span className="text-gray-300">|</span>
                        <span className="text-gray-500">{product.reviews} Reviews</span>
                        <span className="text-gray-300">|</span>
                        {product.stock > 0 ? (
                            <span className="text-green-600 font-medium bg-green-50 px-2 py-1 rounded">In Stock</span>
                        ) : (
                            <span className="text-red-600 font-medium bg-red-50 px-2 py-1 rounded">Out of Stock</span>
                        )}
                    </div>

                    <div className="flex items-end gap-3">
                        <span className="text-4xl font-bold text-gray-900">₹{product.price.toFixed(2)}</span>
                        {product.originalPrice && (
                            <span className="text-xl text-gray-400 line-through mb-1">₹{product.originalPrice.toFixed(2)}</span>
                        )}
                        {product.originalPrice && (
                            <span className="text-green-600 text-sm font-bold mb-2 ml-2">
                                {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                            </span>
                        )}
                    </div>

                    {product.prescriptionRequired && (
                        <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex items-start gap-3">
                            <div className="p-2 bg-white rounded-full text-blue-600 shadow-sm">
                                <ShieldCheck size={20} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-blue-900">Prescription Required</h4>
                                <p className="text-sm text-blue-700 mt-1">This item requires a valid prescription from a doctor. You can upload it during checkout.</p>
                            </div>
                        </div>
                    )}

                    <div className="border-t border-b border-gray-100 py-6 space-y-6">
                        <div className="flex items-center justify-between">
                            <span className="font-medium text-gray-700">Quantity</span>
                            <div className="flex items-center gap-4 border border-gray-200 rounded-lg p-1">
                                <button
                                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                    className="p-2 hover:bg-gray-50 rounded-md transition-colors disabled:opacity-50"
                                    disabled={quantity <= 1}
                                >
                                    <Minus size={16} />
                                </button>
                                <span className="font-bold w-4 text-center">{quantity}</span>
                                <button
                                    onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                                    className="p-2 hover:bg-gray-50 rounded-md transition-colors"
                                >
                                    <Plus size={16} />
                                </button>
                            </div>
                        </div>

                        <button
                            onClick={handleAddToCart}
                            disabled={product.stock === 0}
                            className="w-full bg-primary-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-primary-700 transition-all hover:shadow-lg disabled:bg-gray-300 disabled:cursor-not-allowed"
                        >
                            Add to Cart - ₹{(product.price * quantity).toFixed(2)}
                        </button>
                    </div>

                    <div className="flex items-center gap-6 text-sm text-gray-500">
                        <div className="flex items-center gap-2">
                            <Truck size={18} /> Free Delivery &gt; ₹500
                        </div>
                        <div className="flex items-center gap-2">
                            <ShieldCheck size={18} /> 100% Authentic
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="mb-16">
                <div className="border-b border-gray-200 flex gap-8">
                    {['description', 'usage', 'dosage'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`pb-4 text-lg font-medium capitalize transition-colors relative ${activeTab === tab
                                ? 'text-primary-600'
                                : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            {tab}
                            {activeTab === tab && (
                                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary-600 rounded-t-full" />
                            )}
                        </button>
                    ))}
                </div>
                <div className="py-8 text-gray-600 leading-relaxed">
                    {activeTab === 'description' && <p>{product.description}</p>}
                    {activeTab === 'usage' && <p>{product.usage}</p>}
                    {activeTab === 'dosage' && <p>{product.dosage}</p>}
                </div>
            </div>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
                <section>
                    <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Products</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {relatedProducts.map(p => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}
