export type Tile = "big" | "quarter" | "third" | "half" | "full";

/** Filas de tres fotos; si sobra una, las últimas cuatro van de a dos. */
function rows(count: number): Tile[] {
    if (count === 1) return ["full"];
    const halves = count % 3 === 1 ? 4 : count % 3;
    return [
        ...Array<Tile>(count - halves).fill("third"),
        ...Array<Tile>(halves).fill("half"),
    ];
}

/**
 * Reparte las fotos en escritorio sin dejar huecos, sea cual sea la cantidad:
 * una grande con cuatro chicas al lado y el resto en filas.
 */
export function mosaic(count: number): Tile[] {
    if (count < 5 || count === 6) return rows(count);
    const opening: Tile[] = [
        "big",
        "quarter",
        "quarter",
        "quarter",
        "quarter",
    ];
    return count === 5 ? opening : [...opening, ...rows(count - 5)];
}
