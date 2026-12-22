"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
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
 * Con autoplayDelay (en milisegundos) pasa solo mientras está en pantalla, y
 * espera si el mouse o el foco del teclado están encima.
 */
export function Slider({
    slides,
    breakpoints = threeColumns,
    className = "",
    autoplayDelay,
}: {
    slides: ReactNode[];
    breakpoints?: SwiperOptions["breakpoints"];
    className?: string;
    autoplayDelay?: number;
}) {
    const swiperRef = useRef<SwiperInstance | null>(null);
    const rootRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const root = rootRef.current;
        if (!autoplayDelay || !root) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            swiperRef.current?.autoplay.stop();
            return;
        }

        let visible = false;
        let focused = false;
        const sync = () => {
            const autoplay = swiperRef.current?.autoplay;
            if (visible && !focused) autoplay?.start();
            else autoplay?.stop();
        };
        const observer = new IntersectionObserver(
            ([entry]) => {
                visible = entry.isIntersecting;
                sync();
            },
            { threshold: 0.35 },
        );
        const handleFocus = (event: FocusEvent) => {
            focused = (event.target as Element).matches(":focus-visible");
            sync();
        };
        const handleBlur = () => {
            focused = false;
            sync();
        };
        observer.observe(root);
        root.addEventListener("focusin", handleFocus);
        root.addEventListener("focusout", handleBlur);

        return () => {
            observer.disconnect();
            root.removeEventListener("focusin", handleFocus);
            root.removeEventListener("focusout", handleBlur);
        };
    }, [autoplayDelay]);

    return (
        <div className={`Slider ${className}`.trim()} ref={rootRef}>
            <Arrow
                direction="prev"
                onClick={() => swiperRef.current?.slidePrev()}
            />
            <Swiper
                modules={[Autoplay, Pagination]}
                onSwiper={(swiper) => {
                    swiperRef.current = swiper;
                }}
                pagination={{ clickable: true }}
                autoplay={
                    autoplayDelay
                        ? {
                              delay: autoplayDelay,
                              disableOnInteraction: false,
                              pauseOnMouseEnter: true,
                          }
                        : false
                }
                rewind={Boolean(autoplayDelay)}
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
