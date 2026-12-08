// Shared state for the full-screen painting view, so any page can open it.
// Holds the index (in artworks.ts) of the open painting, or null when closed.
export const useLightbox = () => useState<number | null>('lightbox', () => null)
