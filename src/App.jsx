import { useReducer, useState , useContext, createContext,useMemo} from 'react';
import { Routes, Route, Link } from "react-router-dom";
import { useRef } from "react";
import Home from './pages/home.jsx';
import Products from './pages/products.jsx';
import ProdectsDetails from './pages/product details.jsx'


function App() {
  return(
    <>
    <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/products/:category" element={<Products />} />
      <Route path="/product/:id" element={<ProdectsDetails />} />
    </Routes>
    </>
  );
}
export default App;