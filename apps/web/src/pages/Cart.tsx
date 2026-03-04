import React from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Trash2, Plus, Minus, CreditCard } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, totalPrice, totalItems, clearCart } = useCart();
    const navigate = useNavigate();

    const handleCheckout = () => {
        clearCart();
        navigate('/order-confirmation');
    };

    if (cart.length === 0) {
        return (
            <div style={{ textAlign: 'center', padding: '100px 0' }}>
                <div style={{
                    width: '120px',
                    height: '120px',
                    background: 'rgba(255,255,255,0.05)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 24px'
                }}>
                    <ShoppingBag size={48} color="var(--text-muted)" />
                </div>
                <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>Your cart is empty</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>Looks like you haven't added anything yet.</p>
                <Link to="/" className="btn-add" style={{ background: 'var(--primary)', maxWidth: '200px', margin: '0 auto' }}>
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="cart-layout">
            <div>
                <h2 style={{ fontSize: '2rem', marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    Shopping <span className="gradient-text">Cart</span>
                    <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 400 }}>({totalItems} items)</span>
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {cart.map((item) => (
                        <div key={item.id} className="cart-item">
                            <div style={{
                                width: '100px',
                                height: '100px',
                                background: 'rgba(15, 23, 42, 0.5)',
                                borderRadius: '16px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '3rem'
                            }}>
                                {item.image}
                            </div>

                            <div style={{ flex: 1 }}>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '4px' }}>{item.name}</h3>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{item.description}</p>
                            </div>

                            <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-end' }}>
                                <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary)' }}>{item.price}</span>

                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    background: 'rgba(15, 23, 42, 0.8)',
                                    padding: '4px 8px',
                                    borderRadius: '12px',
                                    border: '1px solid var(--glass-border)'
                                }}>
                                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}><Minus size={14} /></button>
                                    <span style={{ fontWeight: 700, minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}><Plus size={14} /></button>
                                </div>

                                <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', color: '#f87171', cursor: 'pointer', padding: '4px' }}>
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="cart-summary">
                <h3 style={{ fontSize: '1.5rem', marginBottom: '24px' }}>Order Summary</h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                        <span>Subtotal</span>
                        <span>${totalPrice.toFixed(2)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                        <span>Shipping</span>
                        <span style={{ color: '#4ade80' }}>FREE</span>
                    </div>
                    <div style={{ height: '1px', background: 'rgba(255,255,255,0.05)', margin: '8px 0' }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 800 }}>
                        <span>Total</span>
                        <span className="gradient-text">${totalPrice.toFixed(2)}</span>
                    </div>
                </div>

                <button
                    className="btn-add"
                    onClick={handleCheckout}
                    style={{ background: 'var(--primary)', padding: '16px', fontSize: '1.1rem' }}
                >
                    <CreditCard size={20} style={{ marginRight: 8 }} />
                    Checkout Now
                </button>

                <p style={{
                    fontSize: '0.7rem',
                    color: 'var(--text-muted)',
                    textAlign: 'center',
                    marginTop: '24px',
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                }}>
                    Secure payment gateway enabled
                </p>
            </div>
        </div>
    );
};

export default Cart;
