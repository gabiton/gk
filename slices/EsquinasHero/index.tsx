import type { Content } from "@prismicio/client";
import { PrismicRichText, type SliceComponentProps } from "@prismicio/react";

import { Container } from "@/components/Layout/Container";
import { imageUrl } from "@/lib/imageUrl";

export type EsquinasHeroProps = SliceComponentProps<Content.EsquinasHeroSlice>;

const EsquinasHero = ({ slice }: EsquinasHeroProps) => {
    const { kicker, title, text, desktop_image, mobile_image } = slice.primary;
    const desktop = imageUrl(desktop_image, 2000);
    const mobile = imageUrl(mobile_image, 1000) || desktop;

    return (
        <section
            className="EsquinasHero"
            data-slice-type={slice.slice_type}
            data-slice-variation={slice.variation}
        >
            {desktop && (
                <picture className="EsquinasHero__bg">
                    <source media="(max-width: 900px)" srcSet={mobile} />
                    <img src={desktop} alt="" fetchPriority="high" />
                </picture>
            )}
            <Container>
                {kicker && (
                    <div className="sectionTag EsquinasHero__kicker">
                        {kicker}
                    </div>
                )}
                <div className="EsquinasHero__box">
                    <h1>{title}</h1>
                    <PrismicRichText field={text} />
                </div>
            </Container>
        </section>
    );
};

export default EsquinasHero;
