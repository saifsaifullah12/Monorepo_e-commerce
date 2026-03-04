import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Home, User, ShoppingBag, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const { totalItems } = useCart();
    const location = useLocation();
    const [user, setUser] = React.useState(JSON.parse(localStorage.getItem('user') || 'null'));

    React.useEffect(() => {
        const handleStorageChange = () => {
            setUser(JSON.parse(localStorage.getItem('user') || 'null'));
        };
        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    const navItems = [
        { icon: Home, label: 'Home', path: '/' },
        { icon: ShoppingBag, label: 'Products', path: '/products' },
        { icon: ShieldCheck, label: 'Terms', path: '/terms' },
        ...(user ? [] : [{ icon: User, label: 'Login', path: '/login' }]),
    ];

    const handleLogout = () => {
        localStorage.removeItem('user');
        window.location.reload();
    };

    return (
        <nav className="navbar">
            <div className="app-container navbar-inner">
                <Link to="/" className="logo">
                    <div className="logo-icon">
                        <ShoppingCart size={24} color="white" />
                    </div>
                    <span>Vibe<span className="gradient-text">Store</span></span>
                </Link>

                <div className="nav-links">
                    {navItems.map((item) => (
                        <Link
                            key={item.label}
                            to={item.path}
                            className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                        >
                            <item.icon size={20} />
                            <span>{item.label}</span>
                        </Link>
                    ))}

                    <Link to="/cart" className="nav-link" style={{ position: 'relative' }}>
                        <ShoppingCart size={24} />
                        {totalItems > 0 && (
                            <span style={{
                                position: 'absolute',
                                top: '-8px',
                                right: '-8px',
                                background: 'var(--secondary)',
                                color: 'white',
                                fontSize: '10px',
                                fontWeight: 'bold',
                                width: '18px',
                                height: '18px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                {totalItems}
                            </span>
                        )}
                    </Link>

                    {user && (
                        <button onClick={handleLogout} className="nav-link" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                            <User size={20} />
                            <span>Logout</span>
                        </button>
                    )}
                </div>
            </div>
        </nav >
    );
};

export default Navbar;
