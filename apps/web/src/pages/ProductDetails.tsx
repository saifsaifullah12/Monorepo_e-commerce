import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Product } from '@my-app/types';
import { useCart } from '../context/CartContext';
import { ShoppingCart, ArrowLeft, Star, ShieldCheck, Truck } from 'lucide-react';

const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await fetch(`http://localhost:3000/api/products/${id}`);
                const result = await response.json();
                if (response.ok) {
                    setProduct(result.data);
                }
            } catch (err) {
                console.error('Error fetching product:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) return <div className="py-20 text-center">Loading product...</div>;
    if (!product) return <div className="py-20 text-center">Product not found</div>;

    return (
        <div className="app-container">
            <button
                onClick={() => navigate(-1)}
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', marginBottom: '32px' }}
            >
                <ArrowLeft size={20} />
                Back to Products
            </button>

            <div className="product-details">
                <div className="product-gallery">
                    {product.image}
                </div>

                <div className="product-meta">
                    <div className="badge">NEW ARRIVAL</div>
                    <h1 style={{ fontSize: '3rem', fontWeight: 800 }}>{product.name}</h1>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <div style={{ display: 'flex', color: '#f59e0b' }}>
                            {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="#f59e0b" />)}
                        </div>
                        <span className="text-muted">(48 reviews)</span>
                    </div>

                    <div className="price" style={{ fontSize: '2.5rem' }}>{product.price}</div>

                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: 1.8 }}>
                        {product.description}
                    </p>

                    <button
                        className="btn-primary"
                        onClick={() => addToCart(product)}
                        style={{ marginTop: '16px' }}
                    >
                        <ShoppingCart size={20} />
                        Add to Cart
                    </button>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginTop: '32px' }}>
                        <div className="text-center" style={{ padding: '16px', background: 'var(--bg-card)', borderRadius: '16px', border: '1px solid var(--border)' }}>
                            <Truck size={24} color="var(--primary)" style={{ margin: '0 auto 8px' }} />
                            <div style={{ fontSize: '0.75rem', fontWeight: 600 }}>Free Delivery</div>
                        </div>
                        <div className="text-center" style={{ padding: '16px', background: 'var(--bg-card)', borderRadius: '16px', border: '1px solid var(--border)' }}>
                            <ShieldCheck size={24} color="var(--primary)" style={{ margin: '0 auto 8px' }} />
                            <div style={{ fontSize: '0.75rem', fontWeight: 600 }}>1 Year Warranty</div>
                        </div>
                        <div className="text-center" style={{ padding: '16px', background: 'var(--bg-card)', borderRadius: '16px', border: '1px solid var(--border)' }}>
                            <Star size={24} color="var(--primary)" style={{ margin: '0 auto 8px' }} />
                            <div style={{ fontSize: '0.75rem', fontWeight: 600 }}>4.9 Rating</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
