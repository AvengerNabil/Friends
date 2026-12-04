/**
 * Generates candidate image URLs across common extensions so users can drop
 * .jpg, .jpeg, .png, or .webp files into public/memories/ without renaming extensions.
 */
const SUPPORTED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.JPG', '.JPEG', '.PNG'];

export function buildImageCandidates(primarySrc: string): string[] {
  const trimmed = primarySrc.trim();
  if (!trimmed) return [];

  const extMatch = trimmed.match(/\.[a-zA-Z0-9]+$/);
  if (!extMatch) {
    return [trimmed, ...SUPPORTED_EXTENSIONS.map((ext) => `${trimmed}${ext}`)];
  }

  const base = trimmed.slice(0, -extMatch[0].length);
  const candidates = [trimmed];

  for (const ext of SUPPORTED_EXTENSIONS) {
    const next = `${base}${ext}`;
    if (!candidates.includes(next)) {
      candidates.push(next);
    }
  }

  return candidates;
}
