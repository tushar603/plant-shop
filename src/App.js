// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import LandingPage from './components/LandingPage';
import ProductListingPage from './components/ProductListingPage';
import ShoppingCartPage from './components/ShoppingCartPage';

function App() {
  return (
    <Router>
      {/* This <Routes> block controls when the Header is visible */}
      <Routes>
        <Route path="/products" element={<Header />} />
        <Route path="/cart" element={<Header />} />
      </Routes>
      
      <main>
        {/* This <Routes> block switches the main page content */}
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/products" element={<ProductListingPage />} />
          <Route path="/cart" element={<ShoppingCartPage />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;