import { isFilled } from "@prismicio/client";
import type { Content } from "@prismicio/client";
import type { SliceComponentProps } from "@prismicio/react";

import { Container } from "@/components/Layout/Container";
import { imageUrl } from "@/lib/imageUrl";
import { getYouTubeVideo } from "@/lib/youtube";

import { Block } from "./Block";

export type EsquinasTestimoniosProps =
    SliceComponentProps<Content.EsquinasTestimoniosSlice>;

const EsquinasTestimonios = ({ slice }: EsquinasTestimoniosProps) => {
    const items = slice.primary.items
        .map((item) => {
            const url = isFilled.link(item.video_url)
                ? (item.video_url.url ?? "")
                : "";

            return {
                image: imageUrl(item.image, 800),
                videoUrl: getYouTubeVideo(url) ? url : "",
                place: item.place || "",
                date: item.date || "",
            };
        })
        .filter((item) => item.image);

    if (items.length === 0) return null;

    return (
        <section
            className="EsquinasTestimonios"
            id="testimonios"
            data-slice-type={slice.slice_type}
            data-slice-variation={slice.variation}
        >
            <Container>
                {slice.primary.title && (
                    <h2 className="sectionTag">{slice.primary.title}</h2>
                )}
                <Block items={items} />
            </Container>
        </section>
    );
};

export default EsquinasTestimonios;
