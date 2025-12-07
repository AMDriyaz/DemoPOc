import React, { useState } from 'react';

const Header = ({ cartCount, favoriteCount }) => {
    const [isPanelOpen, setIsPanelOpen] = useState(false);

    const togglePanel = () => {
        setIsPanelOpen(!isPanelOpen);
    };

    return (
        <>
            <header className="header">
                <div className="header-left">
                    <button className="icon-btn menu-btn" onClick={togglePanel} aria-label="Open menu">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                    </button>
                </div>

                <div className="logo">
                    <h1>Mama's Kitchen</h1>
                </div>

                <div className="header-right">
                    <button className="icon-btn search-trigger" onClick={togglePanel} aria-label="Search">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    </button>

                    <button className="icon-btn login-btn" aria-label="Login">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                    </button>

                    <div className="action-icon fav-icon">
                        <span className="icon">❤️</span>
                        <span className="count-badge">{favoriteCount}</span>
                    </div>

                    <div className="action-icon cart-icon">
                        <span className="icon">🛒</span>
                        <span className="count-badge">{cartCount}</span>
                    </div>
                </div>
            </header>

            {/* Right Side Panel (Drawer) */}
            <div className={`overlay ${isPanelOpen ? 'open' : ''}`} onClick={togglePanel}></div>
            <div className={`right-panel ${isPanelOpen ? 'open' : ''}`}>
                <div className="panel-header">
                    <h2>Menu</h2>
                    <button className="close-btn" onClick={togglePanel}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                </div>

                <div className="panel-content">
                    <div className="panel-search">
                        <input type="text" placeholder="Search for pickles..." />
                        <button className="panel-search-btn">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                        </button>
                    </div>

                    <nav className="panel-nav">
                        <ul>
                            <li>
                                <a href="#home" onClick={togglePanel}>
                                    <span className="icon">🏠</span> <span>Home</span>
                                </a>
                            </li>
                            <li>
                                <a href="#categories" onClick={togglePanel}>
                                    <span className="icon">🍱</span> <span>All Categories</span>
                                </a>
                            </li>
                            <li>
                                <a href="#best-selling" onClick={togglePanel}>
                                    <span className="icon">🔥</span> <span>Best Selling</span>
                                    <span className="badge badge-hot">HOT</span>
                                </a>
                            </li>
                            <li>
                                <a href="#special" onClick={togglePanel}>
                                    <span className="icon">⭐</span> <span>Special</span>
                                    <span className="badge badge-best">BEST</span>
                                </a>
                            </li>
                            <li>
                                <a href="#combo" onClick={togglePanel}>
                                    <span className="icon">🎁</span> <span>Combo Offers</span>
                                </a>
                            </li>
                            <li>
                                <a href="#track" onClick={togglePanel}>
                                    <span className="icon">🚚</span> <span>Track Order</span>
                                </a>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
        </>
    );
};

export default Header;
