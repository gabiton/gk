import type { Content } from "@prismicio/client";
import type { SliceComponentProps } from "@prismicio/react";

import { Container } from "@/components/Layout/Container";
import { Form } from "@/slices/HomeForm/Form";

export type EsquinasSumateProps =
    SliceComponentProps<Content.EsquinasSumateSlice>;

const EsquinasSumate = ({ slice }: EsquinasSumateProps) => (
    <section
        className="EsquinasSumate"
        id="sumate"
        data-slice-type={slice.slice_type}
        data-slice-variation={slice.variation}
    >
        <Container>
            {slice.primary.title && (
                <h2 className="sectionTag">{slice.primary.title}</h2>
            )}
            <Form
                formulario="sumate"
                submitLabel={slice.primary.button_label || undefined}
            />
        </Container>
    </section>
);

export default EsquinasSumate;
