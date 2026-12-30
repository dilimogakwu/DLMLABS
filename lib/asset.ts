/** Prefix a public file with the base path and escape it for use in URLs. */
export const asset = (p: string) => (process.env.NEXT_PUBLIC_BASE || "") + encodeURI(p);
/** Short, small, silent loop for cards. The full file is `project.src`. */
export const preview = (file: string) => asset(`/previews/${file}.mp4`);
export const poster = (file: string) => asset(`/posters/${file}.webp`);
