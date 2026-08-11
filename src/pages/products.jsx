import {useState , useEffect} from 'react';
import TopNav from '../components/nav.jsx';
import Footer from '../components/footer.jsx';
import ProductCard from '../components/card.jsx';
import { useParams } from "react-router-dom";
 
function Products() {
    const { category } = useParams();
    const [products, setProducts] = useState([]);

    useEffect(() => {

    fetch(`https://dummyjson.com/products/category/${category}`)
      .then(res => res.json())
      .then(data => {setProducts(data);

      });

  }, [category]);

    return (
    <>
    <TopNav />
    <div className="container-products">
    {products.products?.map((product) => (
      <ProductCard id={product.id} thumbnail={product.thumbnail} alt={product.title} title={product.title} />
    ))}
    </div>
    <Footer/>
    </>
    );

}
export default Products;

