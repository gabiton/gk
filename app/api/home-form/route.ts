import { NextResponse } from "next/server";

import { crmForms } from "@/lib/crmForms";

export const runtime = "nodejs";

const apiBase = "https://pba27.lat/api/integraciones/v1";
const requestTimeoutMs = 10_000;

type IntegrationConfig = {
    recepcion_habilitada: boolean;
    endpoint_registros: string;
    campos: {
        telefono: { incluido: boolean; requerido: boolean };
        email: { incluido: boolean; requerido: boolean };
        al_menos_un_contacto: boolean;
        mensaje?: { incluido?: boolean; requerido?: boolean };
        provincia?: {
            incluido?: boolean;
            requerido?: boolean;
            defecto?: unknown;
            opciones?: unknown[];
        };
        partido?: {
            incluido?: boolean;
            requerido?: boolean;
            provincia?: unknown;
            opciones?: unknown[];
        };
    };
    aviso: {
        version: string;
        texto_casilla: string;
        url: string;
    };
};

type ProblemResponse = {
    codigo?: string;
    detail?: string;
    solicitud_id?: string;
    errores?: { campo?: string; codigo?: string; mensaje?: string }[];
    estado?: string;
};

function getOptionValue(raw: unknown): string {
    if (typeof raw === "string" || typeof raw === "number") return String(raw);
    if (!raw || typeof raw !== "object") return "";

    const item = raw as Record<string, unknown>;
    const value =
        item.codigo ?? item.id ?? item.value ?? item.valor ?? item.clave;
    return value === undefined || value === null ? "" : String(value);
}

function json(data: unknown, status = 200) {
    return NextResponse.json(data, {
        status,
        headers: { "Cache-Control": "no-store" },
    });
}

/** Formulario pedido en ?formulario=; sin el parámetro, el de la home. */
function getForm(request: Request) {
    const name = new URL(request.url).searchParams.get("formulario") ?? "home";
    return Object.hasOwn(crmForms, name)
        ? crmForms[name as keyof typeof crmForms]
        : null;
}

const unknownForm = () =>
    json(
        {
            codigo: "FORMULARIO_NO_DISPONIBLE",
            detail: "El formulario no está disponible.",
        },
        404,
    );

async function getIntegrationConfig(
    integrationId: string,
): Promise<IntegrationConfig | null> {
    try {
        const response = await fetch(
            `${apiBase}/formularios/${integrationId}/configuracion`,
            {
                cache: "no-store",
                redirect: "manual",
                signal: AbortSignal.timeout(requestTimeoutMs),
            },
        );
        if (!response.ok) return null;

        const config = (await response.json()) as IntegrationConfig;
        if (
            !config?.aviso?.version ||
            !config.aviso.texto_casilla ||
            !config.aviso.url ||
            !config.endpoint_registros
        ) {
            return null;
        }
        if (new URL(config.endpoint_registros).origin !== new URL(apiBase).origin) {
            return null;
        }
        return config;
    } catch {
        return null;
    }
}

export async function GET(request: Request) {
    const form = getForm(request);
    if (!form) return unknownForm();

    const config = await getIntegrationConfig(form.id);
    if (!config) {
        return json({ error: "CONFIGURACION_NO_DISPONIBLE" }, 503);
    }

    return json({
        recepcion_habilitada: config.recepcion_habilitada,
        campos: config.campos,
        aviso: config.aviso,
    });
}

function validateInput(input: unknown) {
    const data =
        input && typeof input === "object"
            ? (input as Record<string, unknown>)
            : {};
    const nombre = typeof data.nombre === "string" ? data.nombre.trim() : "";
    const apellido =
        typeof data.apellido === "string" ? data.apellido.trim() : "";
    const email = typeof data.email === "string" ? data.email.trim() : "";
    const telefono =
        typeof data.telefono === "string" ? data.telefono.trim() : "";
    const provincia =
        typeof data.provincia === "string" ? data.provincia.trim() : "";
    const partido =
        typeof data.partido === "string" ? data.partido.trim() : "";
    // El CRM guarda el mensaje en una línea y rechaza los saltos.
    const mensaje =
        typeof data.mensaje === "string"
            ? data.mensaje.replace(/[\s\u0000-\u001f\u007f-\u009f]+/g, " ").trim()
            : "";
    const avisoVersion =
        typeof data.aviso_version === "string" ? data.aviso_version : "";
    const errores: { campo: string; codigo: string; mensaje: string }[] = [];
    const invalidName = (value: string) =>
        !value ||
        value.length > 100 ||
        /[<>\u0000-\u001f\u007f]/.test(value);

    if (invalidName(nombre)) {
        errores.push({
            campo: "nombre",
            codigo: "FORMATO_INVALIDO",
            mensaje: "Ingresá un nombre válido, de hasta 100 caracteres.",
        });
    }
    if (invalidName(apellido)) {
        errores.push({
            campo: "apellido",
            codigo: "FORMATO_INVALIDO",
            mensaje: "Ingresá un apellido válido, de hasta 100 caracteres.",
        });
    }
    if (nombre.length + apellido.length > 200) {
        errores.push({
            campo: "apellido",
            codigo: "DEMASIADO_LARGO",
            mensaje: "El nombre y el apellido no pueden superar 200 caracteres en total.",
        });
    }
    if (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
        errores.push({
            campo: "email",
            codigo: "FORMATO_INVALIDO",
            mensaje: "Ingresá una dirección de email válida.",
        });
    }
    if (telefono && !/^\+?[0-9 .()\-]{6,20}$/.test(telefono)) {
        errores.push({
            campo: "telefono",
            codigo: "FORMATO_INVALIDO",
            mensaje: "Ingresá el teléfono completo, con el código de área.",
        });
    }
    for (const [campo, value] of [
        ["provincia", provincia],
        ["partido", partido],
    ]) {
        if (value.length > 128 || /[<>\u0000-\u001f\u007f]/.test(value)) {
            errores.push({
                campo,
                codigo: "FORMATO_INVALIDO",
                mensaje: "Selecciona una opcion valida.",
            });
        }
    }
    if (mensaje.length > 1000) {
        errores.push({
            campo: "mensaje",
            codigo: "DEMASIADO_LARGO",
            mensaje: "El mensaje no puede superar los 1000 caracteres.",
        });
    }
    if (!email && !telefono) {
        errores.push({
            campo: "email",
            codigo: "REQUERIDO",
            mensaje: "Ingresá un email o un teléfono para que podamos contactarte.",
        });
    }
    if (data.consentimiento !== true) {
        errores.push({
            campo: "consentimiento",
            codigo: "REQUERIDO",
            mensaje: "Necesitamos tu consentimiento para continuar.",
        });
    }

    return {
        nombre,
        apellido,
        email,
        telefono,
        provincia,
        partido,
        mensaje,
        avisoVersion,
        errores,
    };
}

export async function POST(request: Request) {
    const form = getForm(request);
    if (!form) return unknownForm();

    const idempotencyKey = request.headers.get("Idempotency-Key") || "";
    if (
        !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
            idempotencyKey,
        )
    ) {
        return json(
            {
                codigo: "IDEMPOTENCY_KEY_INVALIDA",
                detail: "No se pudo identificar este envío. Actualizá la página e intentá nuevamente.",
            },
            400,
        );
    }

    let input: unknown;
    try {
        const body = await request.text();
        if (Buffer.byteLength(body, "utf8") > 16 * 1024) {
            return json(
                {
                    codigo: "CUERPO_DEMASIADO_GRANDE",
                    detail: "El envío supera el tamaño permitido.",
                },
                413,
            );
        }
        input = JSON.parse(body);
    } catch {
        return json({ codigo: "JSON_INVALIDO", detail: "El envío no tiene un formato válido." }, 400);
    }

    const {
        nombre,
        apellido,
        email,
        telefono,
        provincia,
        partido,
        mensaje,
        avisoVersion,
        errores,
    } = validateInput(input);
    if (errores.length) {
        return json(
            {
                codigo: "DATOS_INVALIDOS",
                detail: "Revisá los datos ingresados.",
                errores,
            },
            422,
        );
    }

    const config = await getIntegrationConfig(form.id);
    if (!config) {
        return json(
            {
                codigo: "SERVICIO_NO_DISPONIBLE",
                detail: "No se pudo verificar la disponibilidad del formulario.",
            },
            503,
        );
    }
    if (!config.recepcion_habilitada) {
        return json(
            {
                codigo: "RECEPCION_PAUSADA",
                detail: "El formulario no está recibiendo respuestas por el momento.",
            },
            409,
        );
    }

    // Se envía la versión del aviso que la persona aceptó, nunca otra.
    if (avisoVersion !== config.aviso.version) {
        return json(
            {
                codigo: "AVISO_DESACTUALIZADO",
                detail: "El aviso de privacidad cambió. Revisalo y volvé a aceptarlo para enviar. Si el aviso no cambia, actualizá la página.",
            },
            409,
        );
    }

    // Si el CRM dejara de recibir el mensaje, avisamos en lugar de descartarlo.
    if (mensaje && !config.campos.mensaje?.incluido) {
        return json(
            {
                codigo: "MENSAJE_NO_HABILITADO",
                detail: "Todavía no podemos recibir mensajes. Probá nuevamente más adelante.",
            },
            503,
        );
    }
    if (!mensaje && config.campos.mensaje?.requerido) {
        return json(
            {
                codigo: "DATOS_INVALIDOS",
                detail: "Revisá los datos ingresados.",
                errores: [
                    {
                        campo: "mensaje",
                        codigo: "REQUERIDO",
                        mensaje: "Escribí tu mensaje.",
                    },
                ],
            },
            422,
        );
    }

    const provinciaOpciones = (config.campos.provincia?.opciones ?? [])
        .map(getOptionValue)
        .filter(Boolean);
    const partidoOpciones = (config.campos.partido?.opciones ?? [])
        .map(getOptionValue)
        .filter(Boolean);
    const provinciaPartidos = getOptionValue(config.campos.partido?.provincia);
    const erroresUbicacion: { campo: string; codigo: string; mensaje: string }[] = [];

    if (provincia && !provinciaOpciones.includes(provincia)) {
        erroresUbicacion.push({
            campo: "provincia",
            codigo: "OPCION_INVALIDA",
            mensaje: "Selecciona una opcion valida.",
        });
    }
    if (
        partido &&
        (provincia !== provinciaPartidos || !partidoOpciones.includes(partido))
    ) {
        erroresUbicacion.push({
            campo: "partido",
            codigo: "OPCION_INVALIDA",
            mensaje: "Selecciona una opcion valida.",
        });
    }
    if (erroresUbicacion.length) {
        return json(
            {
                codigo: "DATOS_INVALIDOS",
                detail: "Revisá la provincia y el municipio seleccionados.",
                errores: erroresUbicacion,
            },
            422,
        );
    }

    if (
        (config.campos.email.requerido && !email) ||
        (config.campos.telefono.requerido && !telefono) ||
        (config.campos.al_menos_un_contacto &&
            !email &&
            !telefono)
    ) {
        return json(
            {
                codigo: "DATOS_INVALIDOS",
                detail: "Ingresá los datos de contacto solicitados.",
                errores: [
                    {
                        campo: "email",
                        codigo: "REQUERIDO",
                        mensaje: "Ingresá un email o un teléfono para que podamos contactarte.",
                    },
                ],
            },
            422,
        );
    }

    const token = process.env[form.tokenEnv];
    if (!token) {
        return json(
            {
                codigo: "CONFIGURACION_INCOMPLETA",
                detail: "El formulario no está disponible en este momento.",
            },
            503,
        );
    }

    const payload: Record<string, string | boolean> = {
        nombre,
        apellido,
        consentimiento: true,
        aviso_version: config.aviso.version,
    };
    if (config.campos.email.incluido && email) payload.email = email;
    if (config.campos.telefono.incluido && telefono) payload.telefono = telefono;
    if (provincia) payload.provincia = provincia;
    if (partido) payload.partido = partido;
    if (mensaje) payload.mensaje = mensaje;

    try {
        const response = await fetch(config.endpoint_registros, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json; charset=utf-8",
                "Idempotency-Key": idempotencyKey,
            },
            body: JSON.stringify(payload),
            cache: "no-store",
            redirect: "manual",
            signal: AbortSignal.timeout(requestTimeoutMs),
        });
        const result = (await response.json().catch(() => ({}))) as ProblemResponse;

        if (
            (response.status === 200 || response.status === 201) &&
            result.estado === "recibido"
        ) {
            return json({ ok: true }, response.status);
        }

        return json(
            {
                codigo: result.codigo || "SERVICIO_NO_DISPONIBLE",
                detail:
                    result.codigo === "DATOS_INVALIDOS"
                        ? "Revisá los datos ingresados."
                        : result.codigo === "AVISO_DESACTUALIZADO"
                          ? "El aviso de privacidad cambió. Revisalo y volvé a aceptarlo para enviar."
                        : "No se pudo completar el envío. Probá nuevamente más tarde.",
                errores: result.errores?.map(({ campo, codigo, mensaje }) => ({
                    campo,
                    codigo,
                    mensaje,
                })),
                solicitud_id: result.solicitud_id,
            },
            response.status >= 400 && response.status < 600
                ? response.status
                : 503,
        );
    } catch {
        return json(
            {
                codigo: "SERVICIO_NO_DISPONIBLE",
                detail: "No se pudo conectar con el servicio. Intentá más tarde.",
            },
            503,
        );
    }
}
