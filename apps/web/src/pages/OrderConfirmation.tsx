import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ShoppingBag, ArrowRight } from 'lucide-react';

const OrderConfirmation = () => {
    return (
        <div className="py-20 text-center" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <div style={{ display: 'inline-flex', padding: '24px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '50%', marginBottom: '32px' }}>
                <CheckCircle size={64} color="#10b981" />
            </div>

            <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '16px' }}>Order Confirmed!</h1>
            <p className="text-muted" style={{ fontSize: '1.25rem', marginBottom: '40px' }}>
                Thank you for your purchase. Your order has been placed successfully and will be delivered soon.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <Link to="/" className="btn-primary">
                    <ShoppingBag size={20} />
                    Continue Shopping
                </Link>

                <Link to="/account" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                    View Order History
                    <ArrowRight size={16} />
                </Link>
            </div>
        </div>
    );
};

export default OrderConfirmation;
