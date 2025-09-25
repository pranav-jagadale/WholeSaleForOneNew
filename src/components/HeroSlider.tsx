import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay, FreeMode } from "swiper/modules";
import { useNavigate } from "react-router-dom";

const slides = [
  { id: 1, src: "https://deodap.in/cdn/shop/files/Kitchen_Appliances_2401x1381px_4_11zon.webp?v=1758286429&width=750", alt: "Kitchen Appliances", link: "/products/kitchen-appliances" },
  { id: 2, src: "https://deodap.in/cdn/shop/files/Sale_365_days_2401x1381px_1_11zon.webp?v=1758372136&width=750", alt: "365 Days Sale", link: "/products/365-days-sale" },
  { id: 3, src: "https://deodap.in/cdn/shop/files/Kitchen_Appliances_2401x1381px_4_11zon.webp?v=1758286429&width=750", alt: "Electronics", link: "/products/electronics" },
  { id: 4, src: "https://deodap.in/cdn/shop/files/Sale_365_days_2401x1381px_1_11zon.webp?v=1758372136&width=750", alt: "Furniture", link: "/products/furniture" },
  { id: 5, src: "https://deodap.in/cdn/shop/files/Kitchen_Appliances_2401x1381px_4_11zon.webp?v=1758286429&width=750", alt: "Home", link: "/products/home" },
  { id: 6, src: "https://deodap.in/cdn/shop/files/Kitchen_Appliances_2401x1381px_4_11zon.webp?v=1758286429&width=750", alt: "Kitchen Appliances", link: "/products/kitchen-appliances" },
  { id: 7, src: "https://deodap.in/cdn/shop/files/Sale_365_days_2401x1381px_1_11zon.webp?v=1758372136&width=750", alt: "365 Days Sale", link: "/products/365-days-sale" },
];

const HeroSlider: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative w-full overflow-hidden mt-1"> {/* Reduced top margin */}
      <Swiper
        modules={[Navigation, Autoplay, FreeMode]}
        loop
        slidesPerView={3} // 3 slides visible
        spaceBetween={10}  // spacing between slides
        freeMode={{ enabled: true, momentum: false }}
        autoplay={{ delay: 0, disableOnInteraction: false, pauseOnMouseEnter: false }}
        speed={2000} // continuous sliding speed
        navigation={true}
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative group cursor-pointer w-full h-60"> {/* Bigger block */}
              <img
                src={slide.src}
                alt={slide.alt}
                className="w-full h-full object-contain rounded-md" // Full image visible
              />
              <button
                onClick={() => navigate(slide.link)}
                className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity"
              >
                Shop Now
              </button>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation Buttons */}
      <style>
        {`
          .swiper-button-prev, .swiper-button-next {
            color: rgba(230, 20, 20, 1); 
            width: 30px;
            height: 30px;
            background: rgba(255, 255, 255, 0.9);
            border-radius: 10%;
            display: flex;
            align-items: center;
            justify-content: center;
            top: 50%;
            transform: translateY(-50%);
            z-index: 10;
          }
          .swiper-button-prev::after, .swiper-button-next::after {
            font-size: 22px;
            font-weight: bold;
          }
        `}
      </style>
    </div>
  );
};

export default HeroSlider;
