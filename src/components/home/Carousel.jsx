import React, { useState, useEffect } from 'react';

const Carousel = () => {
    const slides = [
        {
            id: 1,
            content: "Homemade Goodness",
            description: "Taste the love in every bite",
            color: "#ff8c00"
        },
        {
            id: 2,
            content: "Fresh Ingredients",
            description: "Direct from farm to your table",
            color: "#228b22"
        },
        {
            id: 3,
            content: "Artisanal Treats",
            description: "Crafted with passion",
            color: "#cd5c5c"
        }
    ];

    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [slides.length]);

    return (
        <div className="carousel">
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`slide ${index === currentSlide ? 'active' : ''}`}
                    style={{ backgroundColor: slide.color }}
                >
                    <div className="slide-content">
                        <h2>{slide.content}</h2>
                        <p>{slide.description}</p>
                        <button className="cta-button">Shop Now</button>
                    </div>
                </div>
            ))}
            <div className="carousel-controls">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        className={`control-dot ${index === currentSlide ? 'active' : ''}`}
                        onClick={() => setCurrentSlide(index)}
                    />
                ))}
            </div>
        </div>
    );
};

export default Carousel;
