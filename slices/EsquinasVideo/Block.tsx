"use client";

import { useCallback, useState } from "react";

import { Slider } from "@/components/Slider";
import { VideoPopup } from "@/components/VideoPopup";

import { Clip } from "./Clip";

export type VideoItem = {
    image: string;
    clip: string;
    videoUrl: string;
    title: string;
};

export function Block({ items }: { items: VideoItem[] }) {
    const [active, setActive] = useState<VideoItem | null>(null);
    const close = useCallback(() => setActive(null), []);

    const covers = items.map((item, index) => (
        <figure className="videoCover" key={index}>
            {item.clip ? (
                <Clip
                    src={item.clip}
                    poster={item.image}
                    paused={active !== null}
                />
            ) : (
                <img src={item.image} alt="" loading="lazy" />
            )}
            {item.videoUrl && (
                <button
                    className="videoCover__play"
                    type="button"
                    aria-label={`Reproducir: ${item.title}`}
                    onClick={() => setActive(item)}
                >
                    Reproducir
                </button>
            )}
        </figure>
    ));

    return (
        <>
            {covers.length > 1 ? (
                <Slider
                    className="Slider--dots"
                    slides={covers}
                    breakpoints={{ 0: { slidesPerView: 1 } }}
                />
            ) : (
                covers
            )}
            {active && (
                <VideoPopup
                    videoUrl={active.videoUrl}
                    title={active.title}
                    onClose={close}
                />
            )}
        </>
    );
}
