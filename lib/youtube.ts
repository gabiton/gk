/**
 * Lee un link de YouTube (watch, youtu.be, shorts, embed o live). Devuelve null
 * si no es un video válido, para no romper la página por un link mal cargado.
 */
export function getYouTubeVideo(videoUrl: string) {
    try {
        const url = new URL(videoUrl);
        const host = url.hostname.toLowerCase().replace(/^(www|m)\./, "");
        if (!["youtube.com", "youtu.be", "youtube-nocookie.com"].includes(host))
            return null;

        const path = url.pathname.split("/").filter(Boolean);
        const id = url.searchParams.get("v") || path.at(-1) || "";
        if (!/^[\w-]{11}$/.test(id)) return null;

        return { id, vertical: path[0] === "shorts" };
    } catch {
        return null;
    }
}
