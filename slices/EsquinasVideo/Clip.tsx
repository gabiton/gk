"use client";

import { useEffect, useRef } from "react";

/**
 * Video corto en loop y sin sonido. Se descarga y se reproduce solo cuando está
 * en pantalla, y queda en la portada si la persona pidió menos movimiento.
 */
export function Clip({
    src,
    poster,
    paused,
}: {
    src: string;
    poster: string;
    paused: boolean;
}) {
    const videoRef = useRef<HTMLVideoElement | null>(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video || paused) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return;

        // Sin esto algunos navegadores bloquean la reproducción automática.
        video.muted = true;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) video.play().catch(() => {});
                else video.pause();
            },
            { threshold: 0.25 },
        );
        observer.observe(video);

        return () => {
            observer.disconnect();
            video.pause();
        };
    }, [paused]);

    return (
        <video
            ref={videoRef}
            src={src}
            poster={poster || undefined}
            preload={poster ? "none" : "metadata"}
            muted
            loop
            playsInline
            disablePictureInPicture
            aria-hidden="true"
        />
    );
}
