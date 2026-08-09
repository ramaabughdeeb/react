import Card from 'react-bootstrap/Card';
import '../style/card.css';
function ProductCard(props){
return(
   <div className="card" style={{width: '18rem'}}>
        <img src={props.thumbnail} className="card-img-top" alt={props.title}/>
        <div className="card-body">
        <h5 className="card-title">{props.title}</h5>
        <a href="#" className="btn btn-primary">more details</a>
        </div>
      </div>
);
}
export default ProductCard;