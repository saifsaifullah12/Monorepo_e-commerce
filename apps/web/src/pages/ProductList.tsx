import React, { useEffect, useState } from 'react';
import { Product } from '@my-app/types';
import ProductCard from '../components/ProductCard';
import { ShoppingBag } from 'lucide-react';

const ProductList = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch('http://localhost:3000/api/products');
                const result = await response.json();
                if (response.ok) {
                    setProducts(result.data);
                }
            } catch (err) {
                console.error('Error fetching products:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    return (
        <div className="app-container py-20">
            <div className="text-center mb-12">
                <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '16px' }}>
                    Our <span className="gradient-text">Collection</span>
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                    Explore our range of premium tech and lifestyle essentials.
                </p>
            </div>

            <div className="product-grid">
                {loading ? (
                    <div className="text-center py-20 w-full">
                        <div className="loading-spinner" style={{ margin: '0 auto 16px' }}></div>
                        <p>Discovering products...</p>
                    </div>
                ) : (
                    products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))
                )}
            </div>
        </div>
    );
};

export default ProductList;
