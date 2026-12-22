"use client";

import { useEffect } from "react";

import { getYouTubeVideo } from "@/lib/youtube";

export function VideoPopup({
    videoUrl,
    title,
    onClose,
}: {
    videoUrl: string;
    title: string;
    onClose: () => void;
}) {
    const video = getYouTubeVideo(videoUrl);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [onClose]);

    if (!video) return null;

    return (
        <div
            className="VideoPopup"
            onClick={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div
                className={`VideoPopup__dialog${
                    video.vertical ? " VideoPopup__dialog--vertical" : ""
                }`}
                role="dialog"
                aria-modal="true"
                aria-label="Reproductor de video"
            >
                <button
                    className="VideoPopup__close"
                    type="button"
                    aria-label="Cerrar video"
                    autoFocus
                    onClick={onClose}
                >
                    ×
                </button>
                <div className="VideoPopup__player">
                    <iframe
                        src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
                        title={title}
                        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                        allowFullScreen
                    />
                </div>
            </div>
        </div>
    );
}
