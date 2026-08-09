import { FaFacebook, FaInstagram, FaGithub } from "react-icons/fa";
import '../style/footer.css';
function Footer() {

 return(

<div className="footer">
  <div className="about-us">
    <h3>products store</h3>
    <p>  Discover the latest products
   with the best quality and prices.</p>
    <p>Nablus-palestine</p>

  </div>
  <div className="contact">
    {/* <p className="contact-title">contact</p> */}
     <a className="contact-icons" href="https://www.facebook.com/"><FaFacebook /></a>
     <a className="contact-icons"href="https://www.instagram.com/?hl=en"><FaInstagram /></a>
     <a className="contact-icons"href="https://github.com/"><FaGithub /></a>
  </div>
</div>

 );
}
export default Footer;