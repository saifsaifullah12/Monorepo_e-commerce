import React from 'react';
import Navbar from './Navbar';
import { useLocation } from 'react-router-dom';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const location = useLocation();
    const isLoginPage = location.pathname === '/login';

    return (
        <div className="main-layout">
            {!isLoginPage && <Navbar />}
            <div className={isLoginPage ? '' : 'app-container main-content'}>
                {children}
            </div>

            {/* Decorative Orbs */}
            <div style={{
                position: 'fixed',
                top: '-10%',
                left: '-10%',
                width: '40%',
                height: '40%',
                background: 'rgba(139, 92, 246, 0.1)',
                filter: 'blur(120px)',
                borderRadius: '50%',
                pointerEvents: 'none',
                zIndex: -10
            }} />
            <div style={{
                position: 'fixed',
                bottom: '-10%',
                right: '-10%',
                width: '40%',
                height: '40%',
                background: 'rgba(236, 72, 153, 0.1)',
                filter: 'blur(120px)',
                borderRadius: '50%',
                pointerEvents: 'none',
                zIndex: -10
            }} />
        </div>
    );
};

export default Layout;
