import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";

export default function ProductSlider({ images }) {
  return (
    <Swiper
      modules={[Pagination, Autoplay]}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      loop={true}
      className="rounded-3xl shadow-2xl overflow-hidden bg-white"
    >
      {images.map((img, i) => (
        <SwiperSlide key={i}>
          <img
            src={img}
            alt="Crop"
            onError={(e) =>
              (e.target.src =
                "https://images.unsplash.com/photo-1501004318641-b39e6451bec6")
            }
            className="w-full h-[360px] md:h-[420px] object-cover"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
