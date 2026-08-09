import '../style/nav.css';
import { Routes, Route, Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { FaHome } from "react-icons/fa";
import { FiMenu } from "react-icons/fi";

function TopNav() {
return (
    
<nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <h3 className="navbar-brand">products store</h3>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/about">about us</Link>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Products
          </a>
        <ul className="dropdown-menu">
         <li><Link className="dropdown-item" to="/products/laptops">laptops</Link></li>
         <li><Link className="dropdown-item" to="/products/tablets">tablets</Link></li>
         <li><Link className="dropdown-item" to="/products/beauty">beauty</Link></li>
         <li><Link className="dropdown-item" to="/products/skin-care">skin-care</Link></li>
         <li><Link className="dropdown-item" to="/products/womens-dresses">womens-dresses</Link></li>
         <li><Link className="dropdown-item" to="/products/vehicle">vehicle</Link></li>
         <li> <Link className="dropdown-item" to="/products/smartphones">smartphones</Link></li>
         <li><Link className="dropdown-item" to="/products/kitchen-accessories">kitchen-accessories</Link></li>
         <li><Link className="dropdown-item" to="/products/home-decoration">home-decoration</Link></li>
         </ul>
        </li>
      
      </ul>
      <form className="d-flex" role="search">
        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button className="btn btn-outline-primary" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
  
 );
 
}
export default TopNav;