"use client";

import { useCallback, useState } from "react";

import { VideoPopup } from "@/components/VideoPopup";

export function Block({
    image,
    videoUrl,
    title,
}: {
    image: string;
    videoUrl: string;
    title: string;
}) {
    const [open, setOpen] = useState(false);
    const close = useCallback(() => setOpen(false), []);

    return (
        <>
            <figure className="videoCover">
                <img src={image} alt="" loading="lazy" />
                {videoUrl && (
                    <button
                        className="videoCover__play"
                        type="button"
                        aria-label={`Reproducir: ${title}`}
                        onClick={() => setOpen(true)}
                    >
                        Reproducir
                    </button>
                )}
            </figure>
            {open && (
                <VideoPopup videoUrl={videoUrl} title={title} onClose={close} />
            )}
        </>
    );
}
