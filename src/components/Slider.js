import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { motion } from 'framer-motion';
import './Slider.css';

const slides = [
  { id: 1, text: 'Latest Fashion for Men', bg: '#ff9f43' },
  { id: 2, text: 'Exclusive Women Collection', bg: '#1dd1a1' },
  { id: 3, text: 'Kids & Accessories', bg: '#ff6b6b' },
];

function Slider() {
  return (
    <Swiper spaceBetween={0} slidesPerView={1} loop autoplay={{ delay: 4000 }}>
      {slides.map(slide => (
        <SwiperSlide key={slide.id}>
          <motion.div
            className="slide"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            style={{ backgroundColor: slide.bg }}
          >
            <motion.h1
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.5, delay: 0.3 }}
            >
              {slide.text}
            </motion.h1>
          </motion.div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default Slider;
