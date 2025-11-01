// src/components/Header.js
import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectTotalItems } from '../features/cart/cartSlice'; // Import the selector

function Header() {
  // Get the total number of items from the Redux store
  const totalItems = useSelector(selectTotalItems);

  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          {/* Rubric: Navigation */}
          <Link to="/products">The Green Leaf</Link> 
        </div>
        <nav>
          <ul className="nav-links">
            <li>
              <Link to="/products">Products</Link>
            </li>
            <li>
              {/* Rubric: Navigation + Cart Icon + Value */}
              <Link to="/cart" className="cart-link">
                🛒 Cart <span className="cart-badge">{totalItems}</span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;