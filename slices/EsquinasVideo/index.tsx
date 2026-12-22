import { isFilled } from "@prismicio/client";
import type { Content } from "@prismicio/client";
import type { SliceComponentProps } from "@prismicio/react";

import { Container } from "@/components/Layout/Container";
import { imageUrl } from "@/lib/imageUrl";
import { getYouTubeVideo } from "@/lib/youtube";

import { Block } from "./Block";

export type EsquinasVideoProps =
    SliceComponentProps<Content.EsquinasVideoSlice>;

const EsquinasVideo = ({ slice }: EsquinasVideoProps) => {
    const { image, video_url, title } = slice.primary;
    const url = isFilled.link(video_url) ? (video_url.url ?? "") : "";
    const cover = imageUrl(image, 1600);

    if (!cover) return null;

    return (
        <section
            className="EsquinasVideo"
            data-slice-type={slice.slice_type}
            data-slice-variation={slice.variation}
        >
            <Container>
                <Block
                    image={cover}
                    videoUrl={getYouTubeVideo(url) ? url : ""}
                    title={title || "Video"}
                />
            </Container>
        </section>
    );
};

export default EsquinasVideo;
