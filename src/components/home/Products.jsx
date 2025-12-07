import React, { useState } from 'react';

const Products = ({ addToCart, toggleFavorite, currentFavorites }) => {
    // Mock data with discounts, original prices, and ratings
    const products = [
        { id: 1, name: 'Mango Pickle', price: '$10', originalPrice: '$12', discount: '17% OFF', rating: 4.5, image: '🥭' },
        { id: 2, name: 'Chili Powder', price: '$8', originalPrice: null, discount: null, rating: 4.0, image: '🌶️' },
        { id: 3, name: 'Homemade Cookies', price: '$12', originalPrice: '$15', discount: '20% OFF', rating: 5.0, image: '🍪' },
        { id: 4, name: 'Fruit Jam', price: '$9', originalPrice: '$10', discount: '10% OFF', rating: 4.8, image: '🍓' },
    ];

    const renderStars = (rating) => {
        return (
            <div className="rating">
                {'★'.repeat(Math.floor(rating))}
                {rating % 1 !== 0 ? '½' : ''}
                {'☆'.repeat(5 - Math.ceil(rating))}
            </div>
        );
    };

    return (
        <section id="products" className="products-section">
            <h2 className="section-title">Featured Products</h2>
            <div className="products-grid">
                {products.map((product) => (
                    <div key={product.id} className="product-card">
                        <div className="product-image">
                            {product.discount && (
                                <span className="discount-badge">{product.discount}</span>
                            )}
                            <button
                                className={`favorite-btn ${currentFavorites[product.id] ? 'active' : ''}`}
                                onClick={() => toggleFavorite(product.id)}
                                aria-label="Add to favorites"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={currentFavorites[product.id] ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                                </svg>
                            </button>
                            {product.image}
                        </div>
                        <div className="product-info">
                            <h3>{product.name}</h3>
                            {renderStars(product.rating)}
                            <div className="price-container">
                                <span className="price">{product.price}</span>
                                {product.originalPrice && (
                                    <span className="original-price">{product.originalPrice}</span>
                                )}
                            </div>
                            <button className="add-to-cart-btn" onClick={() => addToCart(product)}>Add to Cart</button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Products;
