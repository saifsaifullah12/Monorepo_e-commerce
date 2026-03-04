import * as React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Login from './pages/Login'
import ProductDetails from './pages/ProductDetails'
import OrderConfirmation from './pages/OrderConfirmation'
import ProductList from './pages/ProductList'
import TermsConditions from './pages/TermsConditions'
import { useNavigate, useLocation, Navigate } from 'react-router-dom'
import './App.css'

// Simple Auth Guard
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    const user = localStorage.getItem('user');
    const location = useLocation();

    if (!user || user === 'null') {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return <>{children}</>;
};

function App() {
    return (
        <CartProvider>
            <Router>
                <Layout>
                    <Routes>
                        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
                        <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/products" element={<ProtectedRoute><ProductList /></ProtectedRoute>} />
                        <Route path="/product/:id" element={<ProductDetails />} />
                        <Route path="/order-confirmation" element={<ProtectedRoute><OrderConfirmation /></ProtectedRoute>} />
                        <Route path="/terms" element={<TermsConditions />} />
                        <Route path="/account" element={<ProtectedRoute><div className="text-center py-20"><h1 className="text-4xl font-bold mb-4">Account</h1><p className="text-slate-400">Coming Soon...</p></div></ProtectedRoute>} />
                    </Routes>
                </Layout>
            </Router>
        </CartProvider>
    )
}

export default App
