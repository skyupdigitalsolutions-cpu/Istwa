
import Carousel from 'react-bootstrap/Carousel';

function CarouselFadeExample() {
  return (
    <Carousel fade interval={3000}
  controls={true}
  indicators={true}
  pause={false}
  wrap={true}>
      <Carousel.Item>
        <img
          className="d-block w-100 object-fill object-cover h-[550px]"
          src="/images/saree1.jpg"
          alt="First slide"
        />
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Discover our beautiful saree collection.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100 object-fill object-cover h-[550px]"
          src="/images/saree2.jpg"
          alt="Second slide"
        />
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Explore elegant traditional designs.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100 object-fill object-cover h-[550px]"
          src="/images/saree3.jpg"
          alt="Third slide"
        />
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>Find your perfect saree.</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default CarouselFadeExample;
