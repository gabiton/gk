import type { Metadata } from "next";
import { cache } from "react";
import { notFound } from "next/navigation";
import { isFilled, NotFoundError, type Content } from "@prismicio/client";
import { SliceZone } from "@prismicio/react";

import { createClient } from "@/prismicio";
import { components } from "@/slices";

import { sampleSlices } from "./sample";

type EsquinasData = Pick<Content.EsquinasDocument["data"], "slices"> &
    Partial<Content.EsquinasDocument["data"]>;

const getEsquinas = cache(async (): Promise<EsquinasData> => {
    try {
        return (await createClient().getSingle("esquinas")).data;
    } catch (error) {
        if (!(error instanceof NotFoundError)) throw error;
        // Mientras no exista el documento en Prismic, el contenido de muestra
        // se ve solo en local y en los previews de Vercel, nunca en producción.
        if (process.env.VERCEL_ENV === "production") notFound();
        return { slices: sampleSlices };
    }
});

export async function generateMetadata(): Promise<Metadata> {
    const data = await getEsquinas();

    return {
        title: data.meta_title || "Esquinas",
        description: data.meta_description || "",
        // Sacar esta línea cuando la página se lance.
        robots: { index: false, follow: false },
        openGraph: isFilled.image(data.meta_image)
            ? { images: [data.meta_image.url] }
            : undefined,
    };
}

export default async function EsquinasPage() {
    const { slices } = await getEsquinas();

    return (
        <main className="esquinasPage">
            <SliceZone slices={slices} components={components} />
        </main>
    );
}
