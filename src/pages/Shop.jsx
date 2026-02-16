import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter } from 'lucide-react';
import ProductCard from '../components/features/ProductCard';
import { medicines } from '../data/medicines';
import { categories } from '../data/categories';

export default function Shop() {
    const [searchParams, setSearchParams] = useSearchParams();
    const categoryParam = searchParams.get('category');
    const searchParam = searchParams.get('search') || '';

    const [selectedCategory, setSelectedCategory] = useState(categoryParam || 'all');
    const [priceRange, setPriceRange] = useState([0, 5000]);
    const [rxFilter, setRxFilter] = useState('all'); // all, rx, otc
    const [sortBy, setSortBy] = useState('popularity'); // popularity, price-low, price-high
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    // Sync with URL
    useEffect(() => {
        if (categoryParam) setSelectedCategory(categoryParam);
    }, [categoryParam]);

    const clearFilters = () => {
        setSelectedCategory('all');
        setPriceRange([0, 5000]);
        setRxFilter('all');
        setSearchParams({}); // Clear URL params
    };

    // Filter Logic
    const filteredProducts = useMemo(() => {
        let filtered = medicines;

        // Search
        if (searchParam) {
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(searchParam.toLowerCase()) ||
                p.description.toLowerCase().includes(searchParam.toLowerCase())
            );
        }

        // Category
        if (selectedCategory !== 'all') {
            const cat = categories.find(c => c.slug === selectedCategory);
            if (cat) {
                filtered = filtered.filter(p => p.category === cat.name);
            }
        }

        // Price
        filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

        // Prescription
        if (rxFilter === 'rx') filtered = filtered.filter(p => p.prescriptionRequired);
        if (rxFilter === 'otc') filtered = filtered.filter(p => !p.prescriptionRequired);

        // Sort
        if (sortBy === 'price-low') filtered.sort((a, b) => a.price - b.price);
        if (sortBy === 'price-high') filtered.sort((a, b) => b.price - a.price);
        // popularity mock (using rating/reviews)
        if (sortBy === 'popularity') filtered.sort((a, b) => b.reviews - a.reviews);

        return filtered;
    }, [searchParam, selectedCategory, priceRange, rxFilter, sortBy]);

    // Pagination
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    const paginatedProducts = filteredProducts.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row gap-8">

                {/* Sidebar */}
                <aside className="w-full md:w-64 space-y-8 bg-white p-6 rounded-xl shadow-sm h-fit">
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                            <Filter size={20} /> Filters
                        </h3>

                        {/* Categories */}
                        <div className="mb-6">
                            <h4 className="text-sm font-medium text-gray-700 mb-3">Categories</h4>
                            <div className="space-y-2">
                                <button
                                    onClick={() => setSelectedCategory('all')}
                                    className={`block text-sm ${selectedCategory === 'all' ? 'text-primary-600 font-bold' : 'text-gray-600 hover:text-primary-600'}`}
                                >
                                    All Categories
                                </button>
                                {categories.map(cat => (
                                    <button
                                        key={cat.id}
                                        onClick={() => setSelectedCategory(cat.slug)}
                                        className={`block text-sm text-left w-full ${selectedCategory === cat.slug ? 'text-primary-600 font-bold' : 'text-gray-600 hover:text-primary-600'}`}
                                    >
                                        {cat.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Price Range */}
                        <div className="mb-6">
                            <h4 className="text-sm font-medium text-gray-700 mb-3">Price Range</h4>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <span>₹{priceRange[0]}</span>
                                <input
                                    type="range"
                                    min="0"
                                    max="5000"
                                    value={priceRange[1]}
                                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                                    className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                                />
                                <span>₹{priceRange[1]}</span>
                            </div>
                        </div>

                        {/* Prescription Status */}
                        <div>
                            <h4 className="text-sm font-medium text-gray-700 mb-3">Product Type</h4>
                            <div className="space-y-2">
                                {['all', 'rx', 'otc'].map((type) => (
                                    <label key={type} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                                        <input
                                            type="radio"
                                            name="rxFilter"
                                            checked={rxFilter === type}
                                            onChange={() => setRxFilter(type)}
                                            className="text-primary-600 focus:ring-primary-500"
                                        />
                                        <span className="capitalize">
                                            {type === 'rx' ? 'Prescription Only' : type === 'otc' ? 'Over the Counter' : 'All Products'}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <div className="flex-1">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-6">
                        <h1 className="text-2xl font-bold text-gray-900">
                            {selectedCategory === 'all' ? 'All Products' : categories.find(c => c.slug === selectedCategory)?.name || 'Products'}
                            <span className="text-sm font-normal text-gray-500 ml-2">({filteredProducts.length} items)</span>
                        </h1>

                        <div className="relative inline-block text-left">
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md bg-white border"
                            >
                                <option value="popularity">Most Popular</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                            </select>
                        </div>
                    </div>

                    {/* Grid */}
                    {paginatedProducts.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {paginatedProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-gray-50 rounded-xl">
                            <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
                            <button
                                onClick={clearFilters}
                                className="mt-4 text-primary-600 font-medium hover:underline"
                            >
                                Clear Filters
                            </button>
                        </div>
                    )}

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="mt-12 flex justify-center gap-2">
                            {[...Array(totalPages)].map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrentPage(i + 1)}
                                    className={`w-10 h-10 rounded-lg flex items-center justify-center font-medium transition-colors ${currentPage === i + 1
                                        ? 'bg-primary-600 text-white shadow-md'
                                        : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                                        }`}
                                >
                                    {i + 1}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
