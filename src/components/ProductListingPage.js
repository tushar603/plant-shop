// src/components/ProductListingPage.js
import React from 'react';
import { useSelector, useDispatch } from 'react-redux'; // Import useDispatch
import { selectAllProducts } from '../features/products/productsSlice';
// Import the action and selector from cartSlice
import { addItem, selectItemInCart } from '../features/cart/cartSlice';

// --- New Child Component ---
// It's better to put logic for a single item in its own component
function ProductItem({ plant }) {
  const dispatch = useDispatch();
  
  // Use our new selector to check if this item is in the cart
  const isInCart = useSelector(selectItemInCart(plant.id));

  // This function will dispatch the 'addItem' action with the plant object
  const handleAddToCart = () => {
    dispatch(addItem(plant));
  };

  return (
    <div className="product-item">
      <img src={plant.thumbnail} alt={plant.name} />
      <h3>{plant.name}</h3>
      <p>${plant.price}</p>
      <button 
        onClick={handleAddToCart} 
        disabled={isInCart} // Rubric: Button becomes disabled
        className="btn"
      >
        {isInCart ? 'In Cart' : 'Add to Cart'}
      </button>
    </div>
  );
}

// --- Main Page Component (Updated) ---
function ProductListingPage() {
  const plants = useSelector(selectAllProducts);
  const categories = [...new Set(plants.map(p => p.category))];

  return (
    <div className="container product-listing">
      <h2>Our Plants</h2>
      {categories.map(category => (
        <section key={category} className="category-section">
          <h3>{category}</h3>
          <div className="product-grid">
            {plants
              .filter(p => p.category === category)
              .map(plant => (
                // Use the new component here
                <ProductItem key={plant.id} plant={plant} />
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default ProductListingPage;