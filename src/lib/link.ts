// Every link inside the site goes through link(), so the site also works in a sub-folder
// (GitHub Pages serves a project site at https://<user>.github.io/<repo>/; BASE_PATH sets that folder).
const base = import.meta.env.BASE_URL.replace(/\/+$/, '')

export const link = (path: string): string => `${base}${path.startsWith('/') ? path : `/${path}`}`
