import type { Content } from "@prismicio/client";
import type { SliceComponentProps } from "@prismicio/react";

import { Container } from "@/components/Layout/Container";

export type EsquinasFranjaProps =
    SliceComponentProps<Content.EsquinasFranjaSlice>;

const EsquinasFranja = ({ slice }: EsquinasFranjaProps) => (
    <section
        className={`EsquinasFranja EsquinasFranja--${
            slice.variation === "azul" ? "azul" : "verde"
        }`}
        data-slice-type={slice.slice_type}
        data-slice-variation={slice.variation}
    >
        <Container>
            {slice.variation === "azul" ? (
                <>
                    <h2>{slice.primary.title}</h2>
                    <p>{slice.primary.subtitle}</p>
                </>
            ) : (
                <p>{slice.primary.text}</p>
            )}
        </Container>
    </section>
);

export default EsquinasFranja;
