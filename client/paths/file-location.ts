const HASH_LINES = /#L(\d+)(?:C\d+)?(?:-L?(\d+)(?:C\d+)?)?$/i;
const COLON_LINES = /:(\d+)(?::\d+)?(?:-(\d+))?$/;

interface FileLocation {
  path: string;
  lines?: { lineStart: number; lineEnd?: number };
}

/** Paseo locates lines, not columns. An invalid range can still preview the whole file. */
export function fileLocation(target: string, keepValidStart = false): FileLocation {
  const match = HASH_LINES.exec(target) ?? COLON_LINES.exec(target);
  if (!match) return { path: target };
  const path = target.slice(0, match.index);
  const lineStart = Number(match[1]);
  const lineEnd = match[2] === undefined ? undefined : Number(match[2]);
  if (!Number.isSafeInteger(lineStart) || lineStart < 1) return { path };
  if (lineEnd !== undefined && (!Number.isSafeInteger(lineEnd) || lineEnd < lineStart)) {
    return keepValidStart ? { path, lines: { lineStart } } : { path };
  }
  return { path, lines: { lineStart, lineEnd } };
}

export function splitFileLocation(target: string): { path: string; lineStart?: number; lineEnd?: number } {
  const { path, lines } = fileLocation(target, true);
  return path ? { path, ...lines } : { path: target };
}
