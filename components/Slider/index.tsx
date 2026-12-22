"use client";

import { useRef, type ReactNode } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import type { SwiperOptions } from "swiper/types";
import "swiper/css";
import "swiper/css/pagination";

export function Arrow({
    direction,
    onClick,
}: {
    direction: "prev" | "next";
    onClick: () => void;
}) {
    return (
        <button
            className={`Slider__navigation Slider__navigation--${direction}`}
            type="button"
            aria-label={
                direction === "prev" ? "Ver anteriores" : "Ver siguientes"
            }
            onClick={onClick}
        >
            <svg
                width="11"
                height="18"
                viewBox="0 0 11 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M1.5 1.5L8.651 8.65104L1.5 15.802"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                />
            </svg>
        </button>
    );
}

const threeColumns: SwiperOptions["breakpoints"] = {
    0: { slidesPerView: 1 },
    640: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
};

/**
 * Carrusel del sitio: flechas en escritorio y puntos en mobile.
 */
export function Slider({
    slides,
    breakpoints = threeColumns,
    className = "",
}: {
    slides: ReactNode[];
    breakpoints?: SwiperOptions["breakpoints"];
    className?: string;
}) {
    const swiperRef = useRef<SwiperInstance | null>(null);

    return (
        <div className={`Slider ${className}`.trim()}>
            <Arrow
                direction="prev"
                onClick={() => swiperRef.current?.slidePrev()}
            />
            <Swiper
                modules={[Pagination]}
                onSwiper={(swiper) => {
                    swiperRef.current = swiper;
                }}
                pagination={{ clickable: true }}
                spaceBetween={24}
                breakpoints={breakpoints}
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={index}>{slide}</SwiperSlide>
                ))}
            </Swiper>
            <Arrow
                direction="next"
                onClick={() => swiperRef.current?.slideNext()}
            />
        </div>
    );
}
