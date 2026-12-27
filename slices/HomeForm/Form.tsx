"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";

import type { CrmFormName } from "@/lib/crmForms";

type FormConfig = {
    recepcion_habilitada: boolean;
    campos: {
        telefono: { incluido: boolean; requerido: boolean };
        email: { incluido: boolean; requerido: boolean };
        al_menos_un_contacto: boolean;
        mensaje?: { incluido?: boolean; requerido?: boolean };
        provincia?: { opciones?: unknown[]; defecto?: unknown };
        partido?: {
            incluido: boolean;
            requerido: boolean;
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

type ApiError = {
    campo?: string;
    mensaje?: string;
};

type SubmitResult = {
    ok?: boolean;
    codigo?: string;
    detail?: string;
    errores?: ApiError[];
};

type PendingSubmission = {
    key: string;
    serializedPayload: string;
};

type LocationOption = { value: string; label: string };

function toLocationOption(raw: unknown): LocationOption | null {
    if (typeof raw === "string" || typeof raw === "number") {
        const value = String(raw);
        return { value, label: value };
    }
    if (!raw || typeof raw !== "object") return null;

    const item = raw as Record<string, unknown>;
    const value =
        item.codigo ?? item.id ?? item.value ?? item.valor ?? item.clave;
    const label =
        item.nombre ?? item.label ?? item.descripcion ?? item.name ?? value;
    if (
        value === undefined ||
        value === null ||
        label === undefined ||
        label === null
    )
        return null;

    return { value: String(value), label: String(label) };
}

function getLocationValue(raw: unknown) {
    return toLocationOption(raw)?.value ?? "";
}

async function loadConfig(endpoint: string) {
    const response = await fetch(endpoint, { cache: "no-store" });
    if (!response.ok) throw new Error("No se pudo cargar el formulario");
    return (await response.json()) as FormConfig;
}

type FormProps = {
    /** Formulario del CRM que recibe los datos. */
    formulario?: CrmFormName;
    /** Suma el campo de mensaje, con este texto de ayuda. */
    messagePlaceholder?: string;
    submitLabel?: string;
    successMessage?: string;
};

export function Form({
    formulario = "home",
    messagePlaceholder,
    submitLabel = "Quiero ser parte",
    successMessage = "Datos recibidos. Gracias por sumarte!",
}: FormProps = {}) {
    const endpoint = `/api/home-form?formulario=${formulario}`;
    const partidosListId = useId();
    const [config, setConfig] = useState<FormConfig | null>(null);
    const [configError, setConfigError] = useState(false);
    const [sending, setSending] = useState(false);
    const [feedback, setFeedback] = useState("");
    const [submittedSuccessfully, setSubmittedSuccessfully] = useState(false);
    const [fieldErrors, setFieldErrors] = useState<ApiError[]>([]);
    const [selectedProvince, setSelectedProvince] = useState("");
    const [partidoSearch, setPartidoSearch] = useState("");
    const [pendingSubmission, setPendingSubmission] =
        useState<PendingSubmission | null>(null);
    const submitting = useRef(false);
    const provinceOptions = (config?.campos.provincia?.opciones ?? [])
        .map(toLocationOption)
        .filter((option): option is LocationOption => Boolean(option));
    const partidoOptions = (config?.campos.partido?.opciones ?? [])
        .map(toLocationOption)
        .filter((option): option is LocationOption => Boolean(option));
    const partidoProvince = getLocationValue(config?.campos.partido?.provincia);
    const partidoEnabled =
        Boolean(selectedProvince) && selectedProvince === partidoProvince;

    const campos = config?.campos;
    useEffect(() => {
        if (!campos) return;
        setSelectedProvince(getLocationValue(campos.provincia?.defecto));
        setPartidoSearch("");
    }, [campos]);

    useEffect(() => {
        let active = true;

        loadConfig(endpoint)
            .then((data) => {
                if (active) setConfig(data);
            })
            .catch(() => {
                if (active) setConfigError(true);
            });

        return () => {
            active = false;
        };
    }, [endpoint]);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (
            !config ||
            sending ||
            submitting.current ||
            !config.recepcion_habilitada
        )
            return;

        const form = event.currentTarget;
        const formData = new FormData(form);
        const nombre = String(formData.get("nombre") ?? "").trim();
        const apellido = String(formData.get("apellido") ?? "").trim();
        const email = String(formData.get("email") ?? "").trim();
        const telefono = String(formData.get("telefono") ?? "").trim();
        const mensaje = String(formData.get("mensaje") ?? "").trim();
        const consentimiento = formData.get("consentimiento") === "on";

        setFeedback("");
        setSubmittedSuccessfully(false);
        setFieldErrors([]);

        if (config.campos.al_menos_un_contacto && !email && !telefono) {
            setFieldErrors([
                { campo: "email", mensaje: "Ingresá un email o un teléfono." },
            ]);
            return;
        }

        if (!consentimiento) {
            setFieldErrors([
                {
                    campo: "consentimiento",
                    mensaje: "Necesitamos tu consentimiento para continuar.",
                },
            ]);
            return;
        }

        const normalizedPartidoSearch = partidoSearch
            .trim()
            .toLocaleLowerCase("es");
        const matchingPartido = partidoOptions.find(
            (option) =>
                option.label.trim().toLocaleLowerCase("es") ===
                normalizedPartidoSearch,
        );
        if (partidoSearch && (!partidoEnabled || !matchingPartido)) {
            setFieldErrors([
                {
                    campo: "partido",
                    mensaje: "Seleccioná un municipio de la lista.",
                },
            ]);
            return;
        }

        const payload = {
            nombre,
            apellido,
            email,
            telefono,
            provincia: provinceOptions.some(
                (option) => option.value === selectedProvince,
            )
                ? selectedProvince
                : "",
            partido: partidoEnabled ? (matchingPartido?.value ?? "") : "",
            ...(mensaje ? { mensaje } : {}),
            consentimiento,
            aviso_version: config.aviso.version,
        };
        const serializedPayload = JSON.stringify(payload);
        const submission =
            pendingSubmission?.serializedPayload === serializedPayload
                ? pendingSubmission
                : { key: crypto.randomUUID(), serializedPayload };
        setPendingSubmission(submission);

        submitting.current = true;
        setSending(true);
        try {
            const response = await fetch(endpoint, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Idempotency-Key": submission.key,
                },
                body: serializedPayload,
            });
            const result = (await response.json()) as SubmitResult;

            if (!response.ok || !result.ok) {
                if (
                    response.status < 500 &&
                    response.status !== 429 &&
                    result.codigo !== "IDEMPOTENCY_CONFLICT"
                ) {
                    setPendingSubmission(null);
                }
                setFieldErrors(result.errores ?? []);
                if (result.codigo === "AVISO_DESACTUALIZADO") {
                    // Muestra el aviso nuevo y pide aceptarlo otra vez.
                    const checkbox = form.elements.namedItem("consentimiento");
                    if (checkbox instanceof HTMLInputElement)
                        checkbox.checked = false;
                    const { aviso } = await loadConfig(endpoint);
                    setConfig((current) => current && { ...current, aviso });
                }
                if (result.codigo === "RECEPCION_PAUSADA" && config) {
                    setConfig({ ...config, recepcion_habilitada: false });
                }
                setFeedback(
                    result.codigo === "RECEPCION_PAUSADA"
                        ? ""
                        : result.detail ||
                              "No se pudo enviar el formulario. Probá nuevamente más tarde.",
                );
                return;
            }

            form.reset();
            setSelectedProvince(
                getLocationValue(config.campos.provincia?.defecto),
            );
            setPartidoSearch("");
            setPendingSubmission(null);
            setFeedback(successMessage);
            setSubmittedSuccessfully(true);
        } catch {
            setFeedback(
                "No se pudo conectar. Revisá tu conexión e intentá nuevamente.",
            );
        } finally {
            submitting.current = false;
            setSending(false);
        }
    }

    if (configError) {
        return (
            <p className="HomeForm__feedback" role="status" aria-live="polite">
                No se pudo consultar la disponibilidad del formulario.
            </p>
        );
    }

    if (!config) {
        return (
            <p className="HomeForm__feedback" role="status" aria-live="polite">
                Cargando formulario...
            </p>
        );
    }

    if (!config.recepcion_habilitada) {
        return (
            <p className="HomeForm__feedback" role="status" aria-live="polite">
                El formulario no está recibiendo respuestas por el momento.
            </p>
        );
    }

    return (
        <form onSubmit={handleSubmit}>
            {messagePlaceholder && config.campos.mensaje?.incluido && (
                <div className="field field--message">
                    <textarea
                        name="mensaje"
                        placeholder={messagePlaceholder}
                        aria-label="Mensaje"
                        maxLength={1000}
                        required={config.campos.mensaje.requerido}
                        disabled={sending}
                    />
                </div>
            )}
            <div className="field">
                <input
                    name="nombre"
                    type="text"
                    placeholder="Nombre"
                    autoComplete="given-name"
                    maxLength={100}
                    required
                    disabled={sending}
                />
            </div>
            <div className="field">
                <input
                    name="apellido"
                    type="text"
                    placeholder="Apellido"
                    autoComplete="family-name"
                    maxLength={100}
                    required
                    disabled={sending}
                />
            </div>
            {config?.campos.email.incluido && (
                <div className="field">
                    <input
                        name="email"
                        type="email"
                        placeholder="Correo electrónico"
                        autoComplete="email"
                        maxLength={254}
                        required={config.campos.email.requerido}
                        disabled={sending}
                    />
                </div>
            )}
            {config?.campos.telefono.incluido && (
                <div className="field">
                    <input
                        name="telefono"
                        type="tel"
                        placeholder="Celular (+549...)"
                        autoComplete="tel"
                        inputMode="tel"
                        pattern="\+?[0-9 .\(\)\-]{6,20}"
                        maxLength={21}
                        required={config.campos.telefono.requerido}
                        disabled={sending}
                        title="Teléfono completo, con el código de área"
                    />
                </div>
            )}

            {provinceOptions.length > 0 && (
                <div className="field">
                    <select
                        name="provincia"
                        className={selectedProvince ? "is-selected" : ""}
                        value={selectedProvince}
                        onChange={(event) => {
                            setSelectedProvince(event.target.value);
                            setPartidoSearch("");
                        }}
                        disabled={sending}
                        aria-label="Provincia"
                    >
                        <option value="">Provincia</option>
                        {provinceOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>
            )}
            {partidoOptions.length > 0 && (
                <div className="field">
                    <input
                        name="partido_busqueda"
                        type="text"
                        list={partidosListId}
                        placeholder="Municipio"
                        autoComplete="off"
                        value={partidoSearch}
                        disabled={sending || !partidoEnabled}
                        onChange={(event) => {
                            setPartidoSearch(event.target.value);
                        }}
                    />
                    <datalist id={partidosListId}>
                        {partidoOptions.map((option) => (
                            <option key={option.value} value={option.label} />
                        ))}
                    </datalist>
                </div>
            )}

            {config && (
                <div className="HomeForm__consent">
                    <label>
                        <input
                            name="consentimiento"
                            type="checkbox"
                            required
                            disabled={sending}
                        />
                        <span>{config.aviso.texto_casilla}</span>
                    </label>
                    <a href={config.aviso.url} target="_blank" rel="noreferrer">
                        Ver aviso de privacidad
                    </a>
                </div>
            )}

            {fieldErrors.length > 0 && (
                <ul className="HomeForm__errors" role="alert">
                    {fieldErrors.map((error, index) => (
                        <li key={`${error.campo ?? "campo"}-${index}`}>
                            {error.mensaje}
                        </li>
                    ))}
                </ul>
            )}

            {feedback && (
                <p
                    className="HomeForm__feedback"
                    role="status"
                    aria-live="polite"
                >
                    {feedback}
                    {submittedSuccessfully && (
                        <>
                            {" "}
                            <br />
                            <a
                                href="https://whatsapp.com/channel/0029VaJ3dLRFcow3lLkE2r3H"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Seguinos en el canal de WhatsApp
                            </a>
                        </>
                    )}
                </p>
            )}
            <div className="submit">
                <button type="submit" disabled={sending}>
                    {sending ? "Enviando..." : submitLabel}
                </button>
            </div>
        </form>
    );
}
