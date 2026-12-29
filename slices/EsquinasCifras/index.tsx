import { isFilled, type Content } from "@prismicio/client";
import { PrismicRichText, type SliceComponentProps } from "@prismicio/react";

import { Counter } from "@/components/Counter";
import { Container } from "@/components/Layout/Container";
import { Slider } from "@/components/Slider";

export type EsquinasCifrasProps =
    SliceComponentProps<Content.EsquinasCifrasSlice>;

const PER_SLIDE = 4;

const EsquinasCifras = ({ slice }: EsquinasCifrasProps) => {
    const { title, title_bold, source } = slice.primary;
    const items = slice.primary.items.filter((item) => item.number);
    const pages = Array.from(
        { length: Math.ceil(items.length / PER_SLIDE) },
        (_, page) => items.slice(page * PER_SLIDE, (page + 1) * PER_SLIDE),
    );

    return (
        <section
            className="EsquinasCifras"
            data-slice-type={slice.slice_type}
            data-slice-variation={slice.variation}
        >
            <Container>
                {(title || title_bold) && (
                    <h2>
                        {title} {title_bold && <strong>{title_bold}</strong>}
                    </h2>
                )}
                {pages.length > 0 && (
                    <Slider
                        className="Slider--dots"
                        autoplayDelay={6000}
                        breakpoints={{ 0: { slidesPerView: 1 } }}
                        slides={pages.map((page, index) => (
                            <ul className="EsquinasCifras__grid" key={index}>
                                {page.map((item, itemIndex) => (
                                    <li key={itemIndex}>
                                        <div className="EsquinasCifras__number">
                                            <Counter value={item.number || ""} />
                                        </div>
                                        <p>{item.label}</p>
                                    </li>
                                ))}
                            </ul>
                        ))}
                    />
                )}
                {isFilled.richText(source) && (
                    <div className="EsquinasCifras__source">
                        <PrismicRichText field={source} />
                    </div>
                )}
            </Container>
        </section>
    );
};

export default EsquinasCifras;
