"use client";

import { useCallback, useState } from "react";

import { VideoPopup } from "@/components/VideoPopup";

import { Clip } from "./Clip";

export function Block({
    image,
    clip,
    videoUrl,
    title,
}: {
    image: string;
    clip: string;
    videoUrl: string;
    title: string;
}) {
    const [open, setOpen] = useState(false);
    const close = useCallback(() => setOpen(false), []);

    return (
        <>
            <figure className="videoCover">
                {clip ? (
                    <Clip src={clip} poster={image} paused={open} />
                ) : (
                    <img src={image} alt="" loading="lazy" />
                )}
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
