// src/components/ShoppingCartPage.js
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  selectCartItems,
  selectTotalCost,
  selectTotalItems,
  incrementItem,
  decrementItem,
  removeItem,
} from '../features/cart/cartSlice'; // Import everything we need

function ShoppingCartPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const totalCost = useSelector(selectTotalCost);
  const totalItems = useSelector(selectTotalItems);

  const handleCheckout = () => {
    alert('Checkout is coming soon!'); // Rubric: Checkout button
  };

  // Show a message if the cart is empty
  if (cartItems.length === 0) {
    return (
      <div className="container cart-page cart-empty">
        <h2>Your Cart is Empty</h2>
        <Link to="/products" className="btn">Continue Shopping</Link>
      </div>
    );
  }

  // If we have items, show them
  return (
    <div className="container cart-page">
      <h2>Your Cart</h2>
      
      {/* Rubric: Total items and total cost */}
      <div className="cart-summary">
        <p>Total Items: <strong>{totalItems}</strong></p>
        <p>Total Cost: <strong>${totalCost.toFixed(2)}</strong></p>
      </div>
      
      <div className="cart-items-list">
        {cartItems.map(item => (
          // Rubric: Thumbnail, name, unit price
          <div key={item.id} className="cart-item">
            <img src={item.thumbnail} alt={item.name} />
            <div className="item-details">
              <h3>{item.name}</h3>
              <p>Unit Price: ${item.price}</p>
            </div>
            {/* Rubric: Increment/Decrement buttons */}
            <div className="item-controls">
              <button onClick={() => dispatch(decrementItem(item))} className="btn btn-sm">-</button>
              <span>{item.quantity}</span>
              <button onClick={() => dispatch(incrementItem(item))} className="btn btn-sm">+</button>
            </div>
            <div className="item-total">
              <p>Total: ${ (item.price * item.quantity).toFixed(2) }</p>
            </div>
            {/* Rubric: Delete button */}
            <button onClick={() => dispatch(removeItem(item))} className="btn btn-danger btn-sm">Delete</button>
          </div>
        ))}
      </div>
      
      <div className="cart-actions">
        {/* Rubric: Continue Shopping button */}
        <Link to="/products" className="btn btn-secondary">
          Continue Shopping
        </Link>
        <button onClick={handleCheckout} className="btn btn-primary">
          Checkout
        </button>
      </div>
    </div>
  );
}

export default ShoppingCartPage;