import { Link } from "react-router-dom";
import Carousel from 'react-bootstrap/Carousel';
import TopNav from '../components/nav.jsx';
import Footer from '../components/footer.jsx';
function Home() {
return(
  <>
  <TopNav />
    <Carousel interval={2000}>
      <Carousel.Item>
        <img src="/src/assets/3_beauty_tall.png" className="d-block w-100" alt="Beauty"/>
      </Carousel.Item>

      <Carousel.Item>
        <img src="/src/assets/4_dresses_tall.png" className="d-block w-100" alt="Dresses"/>
      </Carousel.Item>

      <Carousel.Item>
        <img src="/src/assets/7_watches_tall.png" className="d-block w-100" alt="Watches"/>
      </Carousel.Item>

      <Carousel.Item>
        <img src="/src/assets/6_bags_tall.png" className="d-block w-100" alt="Bags"/>
      </Carousel.Item>

      <Carousel.Item>
        <img src="/src/assets/5_shoes_tall.png" className="d-block w-100"alt="Shoes"/>
      </Carousel.Item>

      <Carousel.Item>
        <img src="/src/assets/2_smartphones_tall.png" className="d-block w-100" alt="Smartphones"/>
      </Carousel.Item>
    </Carousel>
  <Footer/>
  </>
 );
 
}
export default Home;