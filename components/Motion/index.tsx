"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/** Entran al llegar con el scroll. Los que están juntos entran en cadena. */
const REVEAL = [
    ".sectionTag",
    ".loQueCreo__top",
    ".loQueCreo__carousel",
    ".SobreMi__top",
    ".SobreMi__content > *",
    ".SobreMi__slider",
    ".EnTodosLados h2",
    ".EnTodosLados__item",
    ".EnTodosLados__videos",
    ".EnTodosLados__tweets",
    ".HomeForm .container > *",
    ".EsquinasForm .container > *",
    ".EsquinasCifras h2",
    ".EsquinasCifras .Slider",
    ".EsquinasFranja .container > *",
    ".EsquinasVideo .videoCover",
    ".EsquinasTestimonios .Slider",
    ".EsquinasCitas__hr",
    ".EsquinasCitas .Slider",
    ".EsquinasGaleria__mosaic",
    ".EsquinasSumate .container > :not(.sectionTag)",
].join();

/** Fotos de portada: bajan más lento que la página. */
const PARALLAX_HERO = ".HomeHero__bg img, .EsquinasHero__bg img";

/** Fotos y videos que se deslizan dentro de su marco, que los recorta. */
const PARALLAX_FRAME =
    ".HomeForm__bg video, .SobreMi__content figure img, .EsquinasVideo .videoCover :is(img, video)";
const FRAME_SCALE = 1.16;

function smoothScroll(native: boolean) {
    const lenis = native
        ? null
        : new Lenis({
              autoRaf: true,
              allowNestedScroll: true,
              // Con un popup abierto la página de atrás queda quieta.
              virtualScroll: () => document.body.style.overflow !== "hidden",
          });

    // Links a una sección de esta misma página: desliza en vez de saltar.
    const handleClick = (event: MouseEvent) => {
        if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
        )
            return;
        const link = (event.target as Element).closest?.("a");
        if (!link?.hash || link.target === "_blank") return;
        if (
            link.host !== window.location.host ||
            link.pathname !== window.location.pathname
        )
            return;
        const target = document.getElementById(
            decodeURIComponent(link.hash.slice(1)),
        );
        if (!target) return;

        event.preventDefault();
        window.history.pushState(null, "", link.hash);
        document.body.classList.remove("menu-open");
        if (lenis) lenis.scrollTo(target);
        else target.scrollIntoView({ behavior: "smooth" });
    };
    document.addEventListener("click", handleClick);

    return () => {
        document.removeEventListener("click", handleClick);
        lenis?.destroy();
    };
}

function reveal() {
    // Solo se ocultan los que todavía no se ven: nada parpadea al cargar.
    const pending = [
        ...document.querySelectorAll<HTMLElement>(REVEAL),
    ].filter(
        (element) => element.getBoundingClientRect().top > window.innerHeight,
    );
    pending.forEach((element) => (element.dataset.motion = "pending"));

    const observer = new IntersectionObserver(
        (entries) => {
            entries
                .filter((entry) => entry.isIntersecting)
                .forEach(({ target }, index) => {
                    observer.unobserve(target);
                    delete (target as HTMLElement).dataset.motion;
                    target.animate(
                        [
                            { opacity: 0, translate: "0 48px" },
                            { opacity: 1, translate: "0 0" },
                        ],
                        {
                            duration: 1000,
                            delay: Math.min(index, 6) * 90,
                            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
                            fill: "backwards",
                        },
                    );
                });
        },
        // Hacia arriba no tiene límite: si alguien scrollea muy rápido, lo que
        // quedó atrás también aparece.
        { rootMargin: "1000000px 0px -8% 0px" },
    );
    pending.forEach((element) => observer.observe(element));

    return () => {
        observer.disconnect();
        pending.forEach((element) => delete element.dataset.motion);
    };
}

function parallax() {
    const heroes = [...document.querySelectorAll<HTMLElement>(PARALLAX_HERO)];
    const framed = [...document.querySelectorAll<HTMLElement>(PARALLAX_FRAME)];
    let frame = 0;

    const update = () => {
        frame = 0;
        const height = window.innerHeight;

        heroes.forEach((image) => {
            const scrolled = Math.min(window.scrollY, height * 1.5);
            image.style.transform = `translate3d(0, ${scrolled * 0.25}px, 0)`;
        });
        framed.forEach((media) => {
            const box = media.parentElement?.getBoundingClientRect();
            if (!box || box.bottom < -100 || box.top > height + 100) return;

            // De 1 (entra por abajo) a -1 (sale por arriba).
            const progress =
                (box.top + box.height / 2 - height / 2) /
                ((height + box.height) / 2);
            const shift = -progress * ((FRAME_SCALE - 1) / 2) * box.height;
            media.style.transform = `translate3d(0, ${shift}px, 0) scale(${FRAME_SCALE})`;
        });
    };
    const requestUpdate = () => {
        if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
        window.cancelAnimationFrame(frame);
        window.removeEventListener("scroll", requestUpdate);
        window.removeEventListener("resize", requestUpdate);
        [...heroes, ...framed].forEach((media) => (media.style.transform = ""));
    };
}

/** Scroll suave, entradas y parallax de todo el sitio. */
export function Motion() {
    const pathname = usePathname();

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return;

        const touch = !window.matchMedia("(hover: hover)").matches;
        // Lenis escucha cada movimiento del dedo y traba el scroll del celular.
        const native =
            touch && pathname.toLowerCase().startsWith("/lasesquinasdekato");
        const cleanups = [smoothScroll(native), reveal()];
        // En pantallas táctiles el parallax se traba con el scroll nativo.
        if (!touch) cleanups.push(parallax());

        return () => cleanups.forEach((cleanup) => cleanup());
    }, [pathname]);

    return null;
}
