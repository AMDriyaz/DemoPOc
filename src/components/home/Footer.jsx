import React from 'react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#products">Shop</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </div>
                <div className="footer-social">
                    <h3>Follow Us</h3>
                    <div className="social-icons">
                        <span>📘</span>
                        <span>📷</span>
                        <span>🐦</span>
                    </div>
                </div>
                <div className="footer-info">
                    <h3>Mama's Kitchen</h3>
                    <p>123 Foodie Lane, Flavor Town</p>
                    <p>Email: hello@mamaskitchen.com</p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2024 Mama's Kitchen. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
