import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import CartPage from './components/CartPage';
import { CartProvider } from './context/CartContext';

export default function App(){
  return (
    <CartProvider>
      <BrowserRouter>
        <header>
          <Link to='/'>Home</Link> | <Link to='/cart'>Cart</Link>
        </header>
        <Routes>
          <Route path='/' element={<ProductList/>} />
          <Route path='/product/:id' element={<ProductDetail/>} />
          <Route path='/cart' element={<CartPage/>} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}
