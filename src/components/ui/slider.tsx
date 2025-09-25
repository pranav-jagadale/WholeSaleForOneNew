import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

interface SliderItem {
  id: number;
  title: string;
  image: string;
  link: string;
}

const sliderItems: SliderItem[] = [
  {
    id: 1,
    title: "Kitchen Appliances",
    image:
      "//deodap.in/cdn/shop/files/Kitchen_Appliances_2401x1381px_4_11zon.webp?v=1758286429&width=750",
    link: "/collections/kitchen-appliances",
  },
  {
    id: 2,
    title: "Living Room",
    image:
      "//deodap.in/cdn/shop/files/Living_Room_2401x1381px_1.webp?v=1758286500&width=750",
    link: "/collections/living-room",
  },
  {
    id: 3,
    title: "Electronics",
    image:
      "//deodap.in/cdn/shop/files/Electronics_2401x1381px_2.webp?v=1758286501&width=750",
    link: "/collections/electronics",
  },
];

const Slider: React.FC = () => {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={20}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      loop={true}
      autoplay={{ delay: 4000 }}
    >
      {sliderItems.map((item) => (
        <SwiperSlide key={item.id}>
          <a href={item.link} className="block relative w-full h-64 md:h-96">
            <img
              src={item.image}
              alt={item.title}
              className="object-cover w-full h-full rounded-lg"
            />
            <div className="absolute bottom-4 left-4 bg-black/50 text-white px-3 py-1 rounded">
              {item.title}
            </div>
          </a>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Slider;
