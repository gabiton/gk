import type { Content } from "@prismicio/client";
import { PrismicRichText, type SliceComponentProps } from "@prismicio/react";

import { Container } from "@/components/Layout/Container";
import { Form } from "@/slices/HomeForm/Form";

export type EsquinasFormProps = SliceComponentProps<Content.EsquinasFormSlice>;

const EsquinasForm = ({ slice }: EsquinasFormProps) => (
    <section
        className="EsquinasForm"
        id="contanos"
        data-slice-type={slice.slice_type}
        data-slice-variation={slice.variation}
    >
        <Container>
            <div className="EsquinasForm__text">
                <h2>{slice.primary.title}</h2>
                <PrismicRichText field={slice.primary.text} />
            </div>
            <div className="EsquinasForm__form">
                <Form
                    formulario="testimonios"
                    successMessage="Recibimos tu mensaje. ¡Gracias por contarnos!"
                    messagePlaceholder={
                        slice.primary.message_placeholder ||
                        "Compartí tu mensaje..."
                    }
                    submitLabel={slice.primary.button_label || "Enviar"}
                />
            </div>
        </Container>
    </section>
);

export default EsquinasForm;
