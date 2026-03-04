import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '@my-app/types';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface Props {
    product: Product;
}

const ProductCard: React.FC<Props> = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <div className="product-card">
            <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="product-image-container">
                    {product.image}
                </div>

                <div className="product-info">
                    <h3>{product.name}</h3>
                    <p className="price">{product.price}</p>
                </div>

                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', flexGrow: 1 }}>
                    {product.description}
                </p>
            </Link>

            <button className="btn-add" onClick={() => addToCart(product)}>
                <ShoppingCart size={18} />
                Add to Cart
            </button>
        </div>
    );
};

export default ProductCard;
