// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux'; // 1. Import
import { store } from './app/store';     // 2. Import
import App from './App';
import './App.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* 3. Wrap your App with the Provider */}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);