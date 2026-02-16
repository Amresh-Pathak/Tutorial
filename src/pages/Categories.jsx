import { Link } from 'react-router-dom';
import { categories } from '../data/categories';

export default function Categories() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">Browse Categories</h1>
            <p className="text-gray-500 text-center mb-12">Select a category to view medicines</p>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {categories.map((cat) => (
                    <Link
                        key={cat.id}
                        to={`/shop?category=${cat.slug}`}
                        className="group flex flex-col items-center gap-4 p-8 bg-white rounded-2xl shadow-sm hover:shadow-lg border border-gray-100 transition-all hover:-translate-y-1"
                    >
                        <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-colors text-2xl font-bold">
                            {cat.name[0]}
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors text-center">{cat.name}</h3>
                    </Link>
                ))}
            </div>
        </div>
    );
}
