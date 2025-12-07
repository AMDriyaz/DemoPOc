import React from 'react';

const Categories = () => {
    const categories = [
        { id: 1, name: 'Pickles', icon: '🥒' },
        { id: 2, name: 'Spices', icon: '🌶️' },
        { id: 3, name: 'Sweets', icon: '🍬' },
        { id: 4, name: 'Snacks', icon: '🍪' },
    ];

    return (
        <section id="categories" className="categories-section">
            <h2 className="section-title">Explore Categories</h2>
            <div className="categories-grid">
                {categories.map((cat) => (
                    <div key={cat.id} className="category-card">
                        <div className="category-icon">{cat.icon}</div>
                        <h3>{cat.name}</h3>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Categories;
