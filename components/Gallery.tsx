// "use client";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Keyboard, Navigation, Pagination } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";
// import Zoom from "./Zoom";

// export default function Gallery({ items }: { items: { src: string; title: string }[] }) {
//     return (
//         <Swiper modules={[Navigation, Pagination, Keyboard]} navigation pagination={{ clickable: true }} keyboard spaceBetween={16} className="!pb-10">
//             {items.map((item, i) => <SwiperSlide key={i}><Zoom {...item} /></SwiperSlide>)}        </Swiper>
//     );
// }



"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Keyboard, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Zoom from "./Zoom";

export default function Gallery({ items }: { items: { src: string; title: string }[] }) {
  return (
    <Swiper modules={[EffectCoverflow, Navigation, Pagination, Keyboard]} effect="coverflow" centeredSlides grabCursor navigation keyboard
      pagination={{ type: "fraction" }} slidesPerView={1.1} breakpoints={{ 768: { slidesPerView: 1.4 } }}
      coverflowEffect={{ rotate: 18, depth: 160, slideShadows: false }} className="!pb-10">
      {items.map((item, i) => <SwiperSlide key={i}><Zoom {...item} /></SwiperSlide>)}
    </Swiper>
  );
}
