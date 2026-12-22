import type { Content } from "@prismicio/client";

/**
 * Contenido de muestra tomado del Figma, para probar /esquinas antes de que el
 * documento exista en Prismic. Se borra (junto con public/esquinas) al cargarlo.
 */
const image = (name: string, alt = "") => ({
    id: name,
    url: `/esquinas/${name}.jpg`,
    alt,
    copyright: null,
    dimensions: { width: 1200, height: 800 },
    edit: { x: 0, y: 0, zoom: 1, background: "transparent" },
});

const paragraph = (text: string) => [{ type: "paragraph", text, spans: [] }];

// Video de prueba: es uno de los que ya están en la home.
const video = {
    link_type: "Web",
    url: "https://www.youtube.com/watch?v=oPX2FmM3nUY",
};

const testimonio = (photo: number, place: string) => ({
    image: image(`testimonio-${photo}`),
    video_url: video,
    place,
    date: "21.11.2026",
});

const cita = {
    quote: "“Es muy grave por el estado de las rutas, por la falta de infraestructura hídrica, porque destruye empleo y, fundamentalmente, porque no nos permite desarrollarnos.”",
    name: "Javier",
    place: "Villa Ballester",
};

const slice = (type: string, primary: object, variation = "default") => ({
    id: `${type}-${variation}`,
    slice_type: type,
    slice_label: null,
    variation,
    version: "sample",
    items: [],
    primary,
});

export const sampleSlices = [
    slice("esquinas_hero", {
        title: "Todo lo que duele del gobierno de Milei",
        text: paragraph(
            "No se llega a fin de mes. Cierran PyMEs y se frenan las fábricas. Alquilar cuesta cada vez más. Se postergan proyectos como estudiar, viajar y cuidar la salud.",
        ),
        desktop_image: image("hero"),
        mobile_image: {},
    }),
    slice("esquinas_form", {
        title: "¿Qué medida del Gobierno Nacional te afectó más?",
        text: paragraph(
            "Queremos conocer cuál es el daño que provocó Milei en tu ciudad, tu barrio, tu familia.",
        ),
        message_placeholder: "Compartí tu mensaje...",
        button_label: "Enviar",
    }),
    slice("esquinas_cifras", {
        title: "Todo lo que duele",
        title_bold: "del gobierno de Milei",
        items: [
            { number: "32.000", label: "PyMEs cerradas" },
            { number: "-274.000", label: "Empleos privados registrados" },
            { number: "-81,7%", label: "Inversión en Obra Pública" },
            { number: "6.000.000", label: "Nuevos deudores morosos" },
            { number: "+1.800%", label: "Suba del transporte público" },
            { number: "+1.100%", label: "Aumento de los servicios públicos" },
            { number: "+600%", label: "Costo de la nafta" },
            { number: "-14,5%", label: "Ventas en supermercados" },
            { number: "-275.000", label: "Puestos de trabajo en la Industria" },
            { number: "-130.000", label: "Empleos en la Construcción" },
            { number: "-22,2%", label: "Presupuesto a Universidades" },
            { number: "0 km", label: "de obras en rutas nacionales" },
        ],
    }),
    slice("esquinas_franja", {
        text: "Creemos en una política que escucha y trabaja para resolver los problemas de la gente.",
    }),
    slice("esquinas_video", {
        image: image("video"),
        video_url: { link_type: "Web", url: "https://youtu.be/HqYMkPY33FA" },
        title: "Todo lo que duele del gobierno de Milei",
    }),
    slice("esquinas_testimonios", {
        title: "Testimonios",
        items: [
            testimonio(1, "Tres de Febrero"),
            testimonio(2, "San Martín"),
            testimonio(3, "Florencio Varela"),
            testimonio(1, "Tres de Febrero"),
        ],
    }),
    slice("esquinas_citas", { items: [cita, cita, cita, cita] }),
    slice(
        "esquinas_franja",
        {
            title: "Construyamos lo que viene.",
            subtitle: "Estamos conectados.",
        },
        "azul",
    ),
    slice("esquinas_galeria", {
        title: "Galería de fotos",
        photos: [
            "Gabriel Katopodis habla con un micrófono junto a vecinos frente al panel de mensajes",
            "Un vecino habla con un micrófono delante de los mensajes del panel",
            "Gabriel Katopodis señala un mensaje del panel junto a una vecina",
            "Una vecina sostiene un cartel que dice “Frustración”",
            "Gabriel Katopodis habla frente al panel con los mensajes de los vecinos",
            "Dos vecinas escriben sus mensajes",
            "Vecinos reunidos en una plaza escuchan a Gabriel Katopodis",
            "Foto grupal de Gabriel Katopodis con vecinos",
        ].map((alt, index) => ({
            image: image(`galeria-${index + 1}`, alt),
        })),
    }),
    slice("esquinas_sumate", {
        title: "Sumate",
        button_label: "Quiero ser parte",
    }),
] as unknown as Content.EsquinasDocument["data"]["slices"];
