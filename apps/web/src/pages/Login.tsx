import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LogIn, Mail, Lock } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || "/";

    // Check persistence
    useEffect(() => {
        const user = localStorage.getItem('user');
        if (user && user !== 'null') {
            navigate(from, { replace: true });
        }
    }, [navigate, from]);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await fetch('http://localhost:3000/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const result = await response.json();

            if (response.ok) {
                localStorage.setItem('user', JSON.stringify(result.data));
                navigate(from, { replace: true });
                window.location.reload(); // Force navbar and app-level refresh
            } else {
                setError(result.message || 'Login failed');
            }
        } catch (err) {
            setError('Could not connect to the server');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-card">
            <div className="text-center mb-8">
                <div className="logo-icon mb-4" style={{ margin: '0 auto 16px' }}>
                    <LogIn size={24} color="white" />
                </div>
                <h2>Welcome Back</h2>
                <p className="text-muted">Sign in to your account</p>
            </div>

            <form onSubmit={handleLogin}>
                <div className="form-group">
                    <label className="form-label">Username</label>
                    <div style={{ position: 'relative' }}>
                        <Mail size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            type="text"
                            className="form-input"
                            style={{ paddingLeft: '48px' }}
                            placeholder="testuser or email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label className="form-label">Password</label>
                    <div style={{ position: 'relative' }}>
                        <Lock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            type="password"
                            className="form-input"
                            style={{ paddingLeft: '48px' }}
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                </div>

                {error && <p style={{ color: 'var(--secondary)', fontSize: '0.875rem', marginBottom: '16px' }}>{error}</p>}

                <button type="submit" className="btn-primary" disabled={loading}>
                    {loading ? 'Signing in...' : 'Sign In'}
                </button>
            </form>

            <div className="text-center mt-8">
                <p className="text-muted">
                    Don't have an account? <span style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: 600 }}>Sign up</span>
                </p>
            </div>
        </div>
    );
};

export default Login;
