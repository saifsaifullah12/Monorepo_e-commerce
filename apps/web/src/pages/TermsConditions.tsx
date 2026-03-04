import React from 'react';
import { ShieldCheck, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TermsConditions = () => {
    const navigate = useNavigate();

    return (
        <div className="app-container py-20">
            <button
                onClick={() => navigate(-1)}
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', marginBottom: '32px' }}
            >
                <ArrowLeft size={20} />
                Go Back
            </button>

            <div className="auth-card" style={{ maxWidth: '800px', margin: '0 auto' }}>
                <div className="text-center mb-12">
                    <div className="logo-icon mb-4" style={{ margin: '0 auto 16px' }}>
                        <ShieldCheck size={24} color="white" />
                    </div>
                    <h1>Terms & Conditions</h1>
                    <p className="text-muted">Last updated: March 2026</p>
                </div>

                <div style={{ color: 'var(--text-main)', display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <section>
                        <h3 style={{ marginBottom: '8px', color: 'var(--primary)' }}>1. Acceptance of Terms</h3>
                        <p style={{ color: 'var(--text-muted)' }}>
                            By accessing and using VibeStore, you agree to be bound by these Terms and Conditions and all applicable laws and regulations.
                        </p>
                    </section>

                    <section>
                        <h3 style={{ marginBottom: '8px', color: 'var(--primary)' }}>2. Use License</h3>
                        <p style={{ color: 'var(--text-muted)' }}>
                            Permission is granted to temporarily download one copy of the materials on VibeStore's website for personal, non-commercial transitory viewing only.
                        </p>
                    </section>

                    <section>
                        <h3 style={{ marginBottom: '8px', color: 'var(--primary)' }}>3. Privacy Policy</h3>
                        <p style={{ color: 'var(--text-muted)' }}>
                            Your privacy is important to us. It is our policy to respect your privacy regarding any information we may collect while operating our website.
                        </p>
                    </section>

                    <section>
                        <h3 style={{ marginBottom: '8px', color: 'var(--primary)' }}>4. Limitations</h3>
                        <p style={{ color: 'var(--text-muted)' }}>
                            In no event shall VibeStore or its suppliers be liable for any damages arising out of the use or inability to use the materials on VibeStore's website.
                        </p>
                    </section>
                </div>

                <div className="text-center mt-12">
                    <button className="btn-primary" onClick={() => navigate('/')}>
                        I Accept These Terms
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TermsConditions;
