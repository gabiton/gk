import { isFilled, type ImageField } from "@prismicio/client";

/** URL de una imagen de Prismic, limitada al ancho que se va a mostrar. */
export function imageUrl(field: ImageField<never>, width: number) {
    if (!isFilled.image(field)) return "";
    if (!field.url.startsWith("https://images.prismic.io/")) return field.url;

    const url = new URL(field.url);
    url.searchParams.set("w", String(width));
    url.searchParams.set("fit", "max");
    return url.toString();
}
