import type { Content } from "@prismicio/client";
import type { SliceComponentProps } from "@prismicio/react";

import { Container } from "@/components/Layout/Container";
import { Slider } from "@/components/Slider";

export type EsquinasCitasProps =
    SliceComponentProps<Content.EsquinasCitasSlice>;

const EsquinasCitas = ({ slice }: EsquinasCitasProps) => {
    const items = slice.primary.items.filter((item) => item.quote);

    if (items.length === 0) return null;

    return (
        <section
            className="EsquinasCitas"
            data-slice-type={slice.slice_type}
            data-slice-variation={slice.variation}
        >
            <Container>
                <div className="EsquinasCitas__hr" />
                <Slider
                    slides={items.map((item, index) => (
                        <figure className="EsquinasCitas__item" key={index}>
                            <blockquote>{item.quote}</blockquote>
                            <figcaption>
                                <strong>{item.name}</strong>
                                <span>{item.place}</span>
                            </figcaption>
                        </figure>
                    ))}
                />
            </Container>
        </section>
    );
};

export default EsquinasCitas;
