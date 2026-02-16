import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

                    {/* Brand */}
                    <div className="space-y-4">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="bg-primary-600 p-1.5 rounded-lg">
                                <span className="text-white font-bold text-xl">M+</span>
                            </div>
                            <span className="text-xl font-bold text-white">
                                MediCare<span className="text-primary-500">Plus</span>
                            </span>
                        </Link>
                        <p className="text-sm text-gray-400">
                            Your trusted partner in health. Providing quality medicines and healthcare products with fast delivery.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <a href="#" className="hover:text-primary-500 transition-colors"><Facebook size={20} /></a>
                            <a href="#" className="hover:text-primary-500 transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="hover:text-primary-500 transition-colors"><Instagram size={20} /></a>
                            <a href="#" className="hover:text-primary-500 transition-colors"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h3 className="text-white font-semibold text-lg">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><Link to="/about" className="hover:text-primary-500 transition-colors">About Us</Link></li>
                            <li><Link to="/contact" className="hover:text-primary-500 transition-colors">Contact Us</Link></li>
                            <li><Link to="/faq" className="hover:text-primary-500 transition-colors">FAQs</Link></li>
                            <li><Link to="/blog" className="hover:text-primary-500 transition-colors">Health Blog</Link></li>
                            <li><Link to="/careers" className="hover:text-primary-500 transition-colors">Careers</Link></li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div className="space-y-4">
                        <h3 className="text-white font-semibold text-lg">Popular Categories</h3>
                        <ul className="space-y-2">
                            <li><Link to="/shop?category=pain-relief" className="hover:text-primary-500 transition-colors">Pain Relief</Link></li>
                            <li><Link to="/shop?category=cold-flu" className="hover:text-primary-500 transition-colors">Cold & Flu</Link></li>
                            <li><Link to="/shop?category=vitamins" className="hover:text-primary-500 transition-colors">Vitamins</Link></li>
                            <li><Link to="/shop?category=diabetes" className="hover:text-primary-500 transition-colors">Diabetes Care</Link></li>
                            <li><Link to="/shop?category=personal" className="hover:text-primary-500 transition-colors">Personal Care</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="space-y-4">
                        <h3 className="text-white font-semibold text-lg">Contact Us</h3>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                                <MapPin className="text-primary-500 mt-1 flex-shrink-0" size={18} />
                                <span>123 Health Avenue, Medical District, NY 10001</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="text-primary-500 flex-shrink-0" size={18} />
                                <span>+1 (800) 123-4567</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="text-primary-500 flex-shrink-0" size={18} />
                                <span>support@medicareplus.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} MediCare Plus. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
