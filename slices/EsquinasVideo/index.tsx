import { isFilled } from "@prismicio/client";
import type { Content } from "@prismicio/client";
import type { SliceComponentProps } from "@prismicio/react";

import { Container } from "@/components/Layout/Container";
import { imageUrl } from "@/lib/imageUrl";
import { getYouTubeVideo } from "@/lib/youtube";

import { Block, type VideoItem } from "./Block";

export type EsquinasVideoProps =
    SliceComponentProps<Content.EsquinasVideoSlice>;

type VideoFields = Pick<
    Content.EsquinasVideoSlice["primary"],
    "image" | "short_video" | "video_url" | "title"
>;

const toItem = (fields: VideoFields): VideoItem => {
    const { image, short_video, video_url, title } = fields;
    const url = isFilled.link(video_url) ? (video_url.url ?? "") : "";

    return {
        image: imageUrl(image, 1600),
        clip: isFilled.linkToMedia(short_video) ? short_video.url : "",
        videoUrl: getYouTubeVideo(url) ? url : "",
        title: title || "Video",
    };
};

// El primer video va en los campos sueltos; los demás, en "Más videos".
const EsquinasVideo = ({ slice }: EsquinasVideoProps) => {
    const items = [slice.primary, ...(slice.primary.more_videos ?? [])]
        .map(toItem)
        .filter((item) => item.image || item.clip);

    if (items.length === 0) return null;

    return (
        <section
            className="EsquinasVideo"
            data-slice-type={slice.slice_type}
            data-slice-variation={slice.variation}
        >
            <Container>
                <Block items={items} />
            </Container>
        </section>
    );
};

export default EsquinasVideo;
