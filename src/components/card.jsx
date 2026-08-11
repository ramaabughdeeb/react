import Card from 'react-bootstrap/Card';
import '../style/card.css';
import { useLocation } from "react-router-dom";
import ProdectsDetails from '../pages/product details.jsx'
import { Link } from "react-router-dom";



function ProductCard(props){

return(
   <div className="card" style={{width: '18rem'}}>
        <img src={props.thumbnail} className="card-img-top" alt={props.title}/>
        <div className="card-body">
        <h5 className="card-title">{props.title}</h5>
        <Link className="btn btn-primary" to={`/product/${props.id}`}> more details</Link>
        </div>
      </div>

);
}
export default ProductCard;