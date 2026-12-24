import Carousel from "react-bootstrap/Carousel";

function CarouselFadeExample() {
  return (
    <Carousel
      fade
      interval={3000}
      controls={false}
      indicators={false}
      pause={false}
      wrap={true}
    >
      <Carousel.Item>
        <img
          className="d-block w-100 object-fill object-cover h-[320px] lg:h-[590px]"
          src="/images/saree1.jpg"
          alt="First slide"
        />
        <Carousel.Caption>
          <h3 className="text-[12px] lg:text-[64px]">Elegance Woven in Every Thread</h3>
          <p className="text-[14px] text-[18px] leading-5">Discover the beauty of Indian craftsmanship, where every saree tells a story of tradition and grace.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100 object-fill object-cover h-[320px] lg:h-[590px]"
          src="/images/saree2.jpg"
          alt="Second slide"
        />
        <Carousel.Caption>
          <h3 className="text-[12px] lg:text-[64px]">Tradition Meets Timeless Elegance</h3>
          <p className="text-[14px] text-[18px] leading-5">Celebrate every occasion with exquisite sarees designed to make every moment unforgettable.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100 object-fill object-cover h-[320px] lg:h-[590px]"
          src="/images/saree3.jpg"
          alt="Third slide"
        />
        <Carousel.Caption>
          <h3 className="text-[12px] lg:text-[64px]">A Legacy of Art, Woven for You</h3>
          <p className="text-[14px] lg:text-[18px] leading-5">Experience the richness of authentic Indian textiles, crafted with love and timeless artistry.</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default CarouselFadeExample;
