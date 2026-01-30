import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { MoveRight } from "lucide-react";
const Banner = () => {
  const products = [
    {
      id: 1,
      title: "Best Furniture Collections for your interior",
      subTitle: "Welcome to Buyniq",
      image: "/src/assets/Banner/banner_image.png",
    },
    {
      id: 2,
      title: "Quality Furniture Crafted for Your Space",
      subTitle: "Welcome to Buyniq",
      image: "/src/assets/Banner/banner_image2.png",
    },
    {
      id: 3,
      title: "Designed for Comfort. Styled for Living",
      subTitle: "Welcome to Buyniq",
      image: "/src/assets/Banner/banner_image.png",
    },
    {
      id: 4,
      title: "Style Your Space with Confidence",
      subTitle: "Welcome to Buyniq",
      image: "/src/assets/Banner/banner_image3.png",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  return (
<div className="container mx-auto px-4">
      <div className="slider-container slider_container w-full h-full">
        <Slider {...settings}>
          {products?.map((product) => (
            <div key={product?.id} className="banner_slider_item">
              {/* banner text */}
              <div className="banner_text">
                <p className="text-sm font-inter text-[#272343] uppercase font-normal">
                  {product?.subTitle}
                </p>
                <h3 className="text-6xl text-[#272343] font-inter font-bold mb-6 leading-[1.15]">{product?.title}</h3>
                <button className="max-w-[171px] w-full flex items-center justify-center gap-2 h-[52px] bg-[#029fae] rounded-lg capitalize text-white cursor-pointer">
                  Shop Now
                  <MoveRight />
                </button>
              </div>
              {/* banner image */}
              <div className="banner_image w-full h-full flex items-center justify-end">
                <img src={product?.image} alt={product?.title} />
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Banner;
