
import React, { useState } from 'react';
import Header from './components/home/Header';
import Carousel from './components/home/Carousel';
import Categories from './components/home/Categories';
import Products from './components/home/Products';
import About from './components/home/About';
import Contact from './components/home/Contact';
import Footer from './components/home/Footer';
import './App.css';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [favorites, setFavorites] = useState({});

  const addToCart = (product) => {
    setCartItems(prev => [...prev, product]);
    // Optional: Add toast or notification here
  };

  const toggleFavorite = (id) => {
    setFavorites(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const favoriteCount = Object.values(favorites).filter(Boolean).length;

  return (
    <div className="app-container">
      <Header cartCount={cartItems.length} favoriteCount={favoriteCount} />
      <main>
        <div id="home">
          <Carousel />
        </div>
        <Categories />
        <Products
          addToCart={addToCart}
          toggleFavorite={toggleFavorite}
          currentFavorites={favorites}
        />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;


