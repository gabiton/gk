import { isFilled } from "@prismicio/client";
import type { Content } from "@prismicio/client";
import type { SliceComponentProps } from "@prismicio/react";

import { Container } from "@/components/Layout/Container";
import { Slider } from "@/components/Slider";
import { imageUrl } from "@/lib/imageUrl";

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
                <Slider
                    breakpoints={{
                        0: { slidesPerView: 1 },
                        751: { slidesPerView: 2 },
                    }}
                    slides={photos.map((photo, index) => (
                        <img
                            key={index}
                            src={imageUrl(photo.image, 1200)}
                            alt={photo.image.alt || ""}
                            loading="lazy"
                        />
                    ))}
                />
            </Container>
        </section>
    );
};

export default EsquinasGaleria;
