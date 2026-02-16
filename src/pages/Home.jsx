import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShieldCheck, Truck, Lock } from 'lucide-react';
import ProductCard from '../components/features/ProductCard';
import { medicines } from '../data/medicines';
import { categories } from '../data/categories';

export default function Home() {
    const featuredProducts = medicines.slice(0, 4);

    return (
        <div className="space-y-16 pb-16">

            {/* Hero Section */}
            <section className="relative bg-primary-50 py-20 lg:py-28 overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block">
                    <img
                        src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&q=80&w=2070"
                        alt="Medical Professionals"
                        className="w-full h-full object-cover rounded-bl-[10rem] opacity-90"
                    />
                    <div className="absolute inset-0 bg-primary-900/10 rounded-bl-[10rem]"></div>
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="lg:w-1/2 space-y-8">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                            Your Health, <br />
                            <span className="text-primary-600">Our Priority</span>
                        </h1>
                        <p className="text-lg text-gray-600 max-w-lg">
                            Get authentic medicines, supplements, and healthcare products delivered to your doorstep. Safe, reliable, and fast.
                        </p>
                        <div className="flex gap-4">
                            <Link
                                to="/shop"
                                className="inline-flex items-center gap-2 bg-primary-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-primary-700 transition-transform hover:-translate-y-1 shadow-lg shadow-primary-200"
                            >
                                Shop Now <ArrowRight size={20} />
                            </Link>
                            <Link
                                to="/upload-prescription"
                                className="inline-flex items-center gap-2 bg-white text-gray-700 border border-gray-200 px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 hover:text-primary-600 transition-colors"
                            >
                                Upload Rx
                            </Link>
                        </div>

                        <div className="flex items-center gap-8 pt-8 text-gray-500 text-sm font-medium">
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="text-primary-500" /> 100% Genuine
                            </div>
                            <div className="flex items-center gap-2">
                                <Truck className="text-primary-500" /> Fast Delivery
                            </div>
                            <div className="flex items-center gap-2">
                                <Lock className="text-primary-500" /> Secure Payment
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">Shop by Category</h2>
                        <p className="text-gray-500">Find exactly what you need quickly</p>
                    </div>
                    <Link to="/categories" className="text-primary-600 font-medium hover:text-primary-700 flex items-center gap-1">
                        View All <ArrowRight size={16} />
                    </Link>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
                    {categories.slice(0, 8).map((cat) => (
                        <Link
                            key={cat.id}
                            to={`/shop?category=${cat.slug}`}
                            className="group flex flex-col items-center gap-3 p-4 bg-white rounded-xl shadow-sm hover:shadow-md border border-gray-100 transition-all hover:border-primary-200 hover:-translate-y-1"
                        >
                            <div className="w-12 h-12 bg-primary-50 rounded-full flex items-center justify-center text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                                {/* Normally render dynamic icon here based on cat.icon string, for now placeholders */}
                                <span className="font-bold text-lg">{cat.name[0]}</span>
                            </div>
                            <span className="text-sm font-medium text-gray-700 text-center group-hover:text-primary-600 line-clamp-2 leading-tight h-10 flex items-center">{cat.name}</span>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Featured Products */}
            <section className="bg-gray-50 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
                        <Link to="/shop" className="text-primary-600 font-medium hover:text-primary-700">View All</Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {featuredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">What Our Customers Say</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                            <div className="flex gap-1 mb-4">
                                {[...Array(5)].map((_, idx) => (
                                    <Star key={idx} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>
                            <p className="text-gray-600 mb-6 italic">
                                &quot;Finding my prescription medicines has never been easier. The delivery was super fast and the packaging was excellent.&quot;
                            </p>
                            <div className="flex items-center gap-4">
                                <img src={`https://ui-avatars.com/api/?name=User+${i}&background=random`} alt="User" className="w-10 h-10 rounded-full" />
                                <div>
                                    <h4 className="font-bold text-gray-900">{['Rahul Sharma', 'Priya Patel', 'Amit Verma'][i - 1]}</h4>
                                    <p className="text-xs text-gray-500">Verified Customer</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
