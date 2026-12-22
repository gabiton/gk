"use client";

import { useLayoutEffect, useRef, useState } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Keyboard } from "swiper/modules";
import "swiper/css";

import { Arrow } from "@/components/Slider";

export type Photo = { src: string; alt: string };

/** Fotos en grande, de a una: flechas, teclado o deslizando en mobile. */
export function PhotoPopup({
    photos,
    initialIndex,
    onClose,
}: {
    photos: Photo[];
    initialIndex: number;
    onClose: () => void;
}) {
    const dialogRef = useRef<HTMLDialogElement | null>(null);
    const swiperRef = useRef<SwiperInstance | null>(null);
    const [current, setCurrent] = useState(initialIndex);

    useLayoutEffect(() => {
        const dialog = dialogRef.current;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        // El <dialog> nativo resuelve Esc y retiene el foco.
        dialog?.showModal();

        return () => {
            document.body.style.overflow = previousOverflow;
            dialog?.close();
        };
    }, []);

    return (
        <dialog
            ref={dialogRef}
            className="PhotoPopup"
            aria-label="Galería de fotos"
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            onClick={(event) => {
                // Un clic fuera de la foto cierra.
                if (!(event.target as Element).closest("img, button"))
                    onClose();
            }}
        >
            <button
                className="PhotoPopup__close"
                type="button"
                aria-label="Cerrar galería"
                onClick={onClose}
            >
                ×
            </button>
            <Swiper
                modules={[Keyboard]}
                keyboard={{ enabled: true }}
                initialSlide={initialIndex}
                spaceBetween={24}
                rewind
                onSwiper={(swiper) => {
                    swiperRef.current = swiper;
                }}
                onSlideChange={(swiper) => setCurrent(swiper.activeIndex)}
            >
                {photos.map((photo, index) => (
                    <SwiperSlide key={index}>
                        <img
                            src={photo.src}
                            alt={photo.alt}
                            loading={
                                Math.abs(index - current) <= 1
                                    ? "eager"
                                    : "lazy"
                            }
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
            {photos.length > 1 && (
                <>
                    <Arrow
                        direction="prev"
                        onClick={() => swiperRef.current?.slidePrev()}
                    />
                    <Arrow
                        direction="next"
                        onClick={() => swiperRef.current?.slideNext()}
                    />
                    <p className="PhotoPopup__count" aria-live="polite">
                        {current + 1} / {photos.length}
                    </p>
                </>
            )}
        </dialog>
    );
}
