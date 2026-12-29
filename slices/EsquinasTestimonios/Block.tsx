"use client";

import { useCallback, useState } from "react";

import { Slider } from "@/components/Slider";
import { VideoPopup } from "@/components/VideoPopup";

type Testimonio = {
    image: string;
    videoUrl: string;
    place: string;
    date: string;
};

// En celular entra una tarjeta y media: se nota que hay más.
const breakpoints = {
    0: { slidesPerView: 1.5, spaceBetween: 16 },
    640: { slidesPerView: 2.5, spaceBetween: 24 },
    1024: { slidesPerView: 3, spaceBetween: 24 },
};

export function Block({ items }: { items: Testimonio[] }) {
    const [active, setActive] = useState<Testimonio | null>(null);
    const close = useCallback(() => setActive(null), []);

    return (
        <>
            <Slider
                className="Slider--peek"
                breakpoints={breakpoints}
                slides={items.map((item, index) => (
                    <article className="EsquinasTestimonios__item" key={index}>
                        <figure className="videoCover">
                            <img
                                src={item.image}
                                alt={`Testimonio en ${item.place}`}
                                loading="lazy"
                            />
                            {item.videoUrl && (
                                <button
                                    className="videoCover__play"
                                    type="button"
                                    aria-label={`Reproducir testimonio de ${item.place}`}
                                    onClick={() => setActive(item)}
                                >
                                    Reproducir
                                </button>
                            )}
                        </figure>
                        <h3>{item.place}</h3>
                        {item.date && (
                            <div className="date">{item.date}</div>
                        )}
                    </article>
                ))}
            />
            {active && (
                <VideoPopup
                    videoUrl={active.videoUrl}
                    title={`Testimonio en ${active.place}`}
                    onClose={close}
                />
            )}
        </>
    );
}
