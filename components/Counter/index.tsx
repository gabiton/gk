"use client";

import { useEffect, useRef, useState } from "react";

/**
 * El contador de la home ("En todos lados"): los dígitos giran en cadena hasta
 * el número cada vez que entra en pantalla. Signos, puntos y % quedan fijos.
 */
export function Counter({ value }: { value: string }) {
    const ref = useRef<HTMLSpanElement | null>(null);
    const [started, setStarted] = useState(false);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        let frame = 0;
        const observer = new IntersectionObserver(
            ([entry]) => {
                window.cancelAnimationFrame(frame);
                setVisible(false);
                setStarted(entry.isIntersecting);
                if (!entry.isIntersecting) return;

                // Pinta la posición inicial antes de volver a girar.
                frame = window.requestAnimationFrame(() => {
                    frame = window.requestAnimationFrame(() =>
                        setVisible(true),
                    );
                });
            },
            { threshold: 0.35 },
        );
        observer.observe(element);

        return () => {
            observer.disconnect();
            window.cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <span className="Counter" ref={ref}>
            <span className="Counter__srOnly">{value}</span>
            <span aria-hidden="true">
                {value.split("").map((character, index) =>
                    /\d/.test(character) ? (
                        <span className="Counter__digit" key={index}>
                            {/* El número final le da el ancho al rodillo. */}
                            <span className="Counter__size">{character}</span>
                            <span
                                className="Counter__strip"
                                style={{
                                    transform: `translateY(-${visible ? Number(character) * 10 : 0}%)`,
                                    transitionDelay: started
                                        ? `${index * 100}ms`
                                        : "0ms",
                                }}
                            >
                                {Array.from({ length: 10 }, (_, digit) => (
                                    <span key={digit}>{digit}</span>
                                ))}
                            </span>
                        </span>
                    ) : (
                        <span className="Counter__symbol" key={index}>
                            {character}
                        </span>
                    ),
                )}
            </span>
        </span>
    );
}
