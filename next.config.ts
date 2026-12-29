import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    output: "standalone",
    turbopack: {
        root: process.cwd(),
    },
    // La dirección anterior de la página lleva a la nueva.
    async redirects() {
        return [
            {
                source: "/esquinas",
                destination: "/lasesquinasdeKato",
                permanent: false,
            },
        ];
    },
    // Abre también si la dirección se escribe con otras mayúsculas.
    async rewrites() {
        return [
            {
                source: "/lasesquinasdekato",
                destination: "/lasesquinasdeKato",
            },
        ];
    },
};

export default nextConfig;
