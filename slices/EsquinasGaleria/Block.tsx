"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { PhotoPopup, type Photo } from "@/components/PhotoPopup";
import { Slider } from "@/components/Slider";

export function Block({
    photos,
}: {
    photos: (Photo & { thumbnail: string })[];
}) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const close = useCallback(() => setOpenIndex(null), []);
    const openerRef = useRef<HTMLButtonElement | null>(null);

    // Al cerrar, el foco vuelve a la foto que se había abierto.
    useEffect(() => {
        if (openIndex === null) return;
        const opener = openerRef.current;
        return () => opener?.focus({ preventScroll: true });
    }, [openIndex]);

    return (
        <>
            <Slider
                breakpoints={{
                    0: { slidesPerView: 1 },
                    751: { slidesPerView: 2 },
                }}
                slides={photos.map((photo, index) => (
                    <button
                        key={index}
                        className="EsquinasGaleria__photo"
                        type="button"
                        aria-label={`Ampliar foto ${index + 1}${
                            photo.alt ? `: ${photo.alt}` : ""
                        }`}
                        onClick={(event) => {
                            openerRef.current = event.currentTarget;
                            setOpenIndex(index);
                        }}
                    >
                        <img src={photo.thumbnail} alt="" loading="lazy" />
                    </button>
                ))}
            />
            {openIndex !== null && (
                <PhotoPopup
                    photos={photos}
                    initialIndex={openIndex}
                    onClose={close}
                />
            )}
        </>
    );
}
