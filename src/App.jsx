import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Categories from './pages/Categories';

function App() {
    return (
        <AuthProvider>
            <CartProvider>
                <ToastProvider>
                    <Router>
                        <Routes>
                            <Route path="/" element={<Layout />}>
                                <Route index element={<Home />} />
                                <Route path="shop" element={<Shop />} />
                                <Route path="categories" element={<Categories />} />
                                <Route path="product/:id" element={<ProductDetail />} />
                                <Route path="cart" element={<Cart />} />
                                <Route path="login" element={<Login />} />
                                <Route path="register" element={<Register />} />
                                <Route path="dashboard" element={<Dashboard />} />
                            </Route>
                        </Routes>
                    </Router>
                </ToastProvider>
            </CartProvider>
        </AuthProvider>
    );
}

export default App;
