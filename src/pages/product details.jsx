import TopNav from '../components/nav.jsx';
import Footer from '../components/footer.jsx';
import { useParams } from "react-router-dom";
import {useState , useEffect} from 'react';
import '../style/product-details.css';

function ProdectsDetails(props) {

const { id } = useParams();
const [product, setProduct] = useState([]);
const [mainImage, setMainImage] = useState(null);


useEffect(() => {

fetch(`https://dummyjson.com/products/${id}`)
.then(res => res.json())
.then(data => {setProduct(data);
 setMainImage(product.thumbnail);

});

}, [id]);


return(
<>
<TopNav />

<div className="product-details">
   <div className="produc-images"> 
    <div className="main-img">
    <img className="image" src={mainImage}/> 
    </div>
    <div className="support-image-cntiner">
    {product.images?.map((img)=>(
       <img src={img} className="support-img" onClick={()=>{setMainImage(img)}}/>
    ))}
    </div>
    </div> 

   <div className="producr-information">
    <h2 className="product-title">{product.title}</h2>
 
    <div className="price">
    <p className="product-price">{Math.round(product.price)}</p>
    <p className="poduct-discount">{Math.round(product.price - (product.price *product.discountPercentage /100))}</p>
    <p className="discount">{product.discountPercentage}% disc</p>
   </div>
    <div className="rating">
    {[1, 2, 3, 4, 5].map((star) => (
    <span key={star}>
      {star <= Math.round(product.rating) ? "★" : "☆"}
    </span>
    ))}
    
    <h2 className="stock">stock: {product.stock}</h2>
    <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button"  type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne">
        description
      </button>
    </h2>
    <div id="collapseOne" class="accordion-collapse collapse show" data-bs-parent="#accordionExample">
      <div className="accordion-body">
        <p>{product.description}</p>
      </div>
    </div>
  </div>
      <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button"  type="button" data-bs-toggle="collapse" data-bs-target="#collapsetow">
        warrantyInformation
      </button>
    </h2>
    <div id="collapsetow" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
      <div className="accordion-body">
        <p>{product.warrantyInformation}</p>
      </div>
    </div>
  </div>
       <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapsethree">
        shippingInformation
      </button>
    </h2>
    <div id="collapsethree" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
      <div className="accordion-body">
        <p>{product.shippingInformation}</p>
      </div>
    </div>
  </div>
  </div>
  </div>
   
</div>

<h1 className="reviews">RATING & REVIEWS</h1>
<div className="reviews-container">
 {product.reviews?.map((review)=>(
    <div className="review-box">
    <h5 className="reviewerName">{review.reviewerName}</h5>
    <div className="rating-reviewr">
    {[1, 2, 3, 4, 5].map((star) => (
    <span key={star}>
    {star <= Math.round(review.rating) ? "★" : "☆"}
    </span>
    ))}
    </div>
    <p className="comment">{review.comment}</p>
    <p className="reviewerEmail">{review.reviewerEmail}</p>
    <p className="date">{review.date}</p>

    </div>
    ))}

</div>
   
<Footer />
</>);
}
export default ProdectsDetails;