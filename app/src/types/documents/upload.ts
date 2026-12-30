// What Documents stores for an uploaded file (ux-v2 S6c privacy): images go through the shared cleaner
// (sdk/image-clean.ts – camera location, XMP, IPTC, MPF and trailers removed); PDFs and other documents are stored as
// they are. Throws CannotClean for an image that cannot be cleaned – it is never stored as it came. Editor-only.
import { isImageFile, withoutLocation } from '../../sdk/image-clean';
import { sameName } from './model';

export async function prepareForStaging(file: File): Promise<{ file: File; cleaned: boolean }> {
  if (!isImageFile(file)) return { file, cleaned: false };
  const r = await withoutLocation(file);
  return { file: r.file, cleaned: r.removed };
}

/** What the status bar says after an upload: the files added, and the ones whose content was already there. */
export function uploadMessage(added: string[], present: { name: string; entry: string }[], o: { cleaned?: boolean; warnings?: string[] } = {}): string {
  const out: string[] = [];
  if (added.length) out.push(`${added.length === 1 ? `“${added[0]}” uploaded` : `${added.length} files uploaded`}${o.cleaned ? ' (camera location removed from photos)' : ''}.`);
  const tail = added.length ? ' and was not changed.' : '. Nothing was changed.';
  for (const p of present) out.push(`“${p.name}” is already in Documents${sameName(p.name, p.entry) ? '' : ` as “${p.entry}”`}${tail}`);
  return [...out, ...(o.warnings ?? [])].join(' ');
}
