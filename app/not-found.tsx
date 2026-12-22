import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/Layout/Container";

export const metadata: Metadata = {
    title: "Página no encontrada",
};

export default function NotFound() {
    return (
        <main className="notFound">
            <Container>
                <p className="notFound__code" aria-hidden="true">
                    404
                </p>
                <h1>Esta página no existe</h1>
                <p>Puede que el link esté mal escrito o que ya no esté disponible.</p>
                <Link className="button" href="/">
                    <span>Volver al inicio</span>
                </Link>
            </Container>
        </main>
    );
}
