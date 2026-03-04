import React from 'react';
import { Sparkles, TrendingUp, Zap, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="app-container">
            <section className="hero" style={{ height: '500px', margin: '40px 0' }}>
                <div className="hero-bg" />
                <div className="hero-content">
                    <div className="badge">
                        <Sparkles size={14} style={{ marginRight: 8 }} />
                        NEW COLLECTION 2026
                    </div>
                    <h1 style={{ fontSize: '4rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem' }}>
                        Elevate Your <br />
                        <span className="gradient-text">Lifestyle.</span>
                    </h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', marginBottom: '2.5rem' }}>
                        Experience the nexus of design and technology with our latest premium essentials.
                    </p>
                    <button
                        className="btn-primary"
                        style={{ maxWidth: '240px', padding: '18px 32px' }}
                        onClick={() => navigate('/products')}
                    >
                        <Zap size={20} />
                        Explore Collection
                    </button>
                </div>
            </section>

            <section style={{ padding: '80px 0', borderTop: '1px solid var(--glass-border)' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px' }}>
                    <div className="text-center">
                        <div className="logo-icon" style={{ margin: '0 auto 24px' }}>
                            <TrendingUp size={24} color="white" />
                        </div>
                        <h3 style={{ marginBottom: '12px' }}>Trending Styles</h3>
                        <p style={{ color: 'var(--text-muted)' }}>Curated selection of the most popular items this season.</p>
                    </div>
                    <div className="text-center">
                        <div className="logo-icon" style={{ margin: '0 auto 24px', background: 'linear-gradient(135deg, var(--secondary), var(--accent))' }}>
                            <Zap size={24} color="white" />
                        </div>
                        <h3 style={{ marginBottom: '12px' }}>Fast Delivery</h3>
                        <p style={{ color: 'var(--text-muted)' }}>Express shipping to your doorstep within 48 hours.</p>
                    </div>
                    <div className="text-center">
                        <div className="logo-icon" style={{ margin: '0 auto 24px', background: 'linear-gradient(135deg, var(--accent), var(--primary))' }}>
                            <ShieldCheck size={24} color="white" />
                        </div>
                        <h3 style={{ marginBottom: '12px' }}>Secure Payments</h3>
                        <p style={{ color: 'var(--text-muted)' }}>Every transaction is encrypted and protected.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
