import { isFilled } from "@prismicio/client";
import type { Content } from "@prismicio/client";
import type { SliceComponentProps } from "@prismicio/react";

import { Container } from "@/components/Layout/Container";
import { imageUrl } from "@/lib/imageUrl";

import { Block } from "./Block";

export type EsquinasGaleriaProps =
    SliceComponentProps<Content.EsquinasGaleriaSlice>;

const EsquinasGaleria = ({ slice }: EsquinasGaleriaProps) => {
    const photos = slice.primary.photos.filter((photo) =>
        isFilled.image(photo.image),
    );

    if (photos.length === 0) return null;

    return (
        <section
            className="EsquinasGaleria"
            id="galeria"
            data-slice-type={slice.slice_type}
            data-slice-variation={slice.variation}
        >
            <Container>
                {slice.primary.title && (
                    <h2 className="sectionTag">{slice.primary.title}</h2>
                )}
                <Block
                    photos={photos.map(({ image }) => ({
                        thumbnail: imageUrl(image, 1200),
                        src: imageUrl(image, 2000),
                        alt: image.alt || "",
                    }))}
                />
            </Container>
        </section>
    );
};

export default EsquinasGaleria;
