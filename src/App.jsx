import { useReducer, useState , useContext, createContext,useMemo} from 'react';
import { Routes, Route, Link } from "react-router-dom";
import { useRef } from "react";
import Home from './pages/home.jsx';
import Products from './pages/products.jsx';


function App() {
  return(
    <>
    <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/products/:category" element={<Products />} />
    </Routes>
    </>
  );
}
export default App;