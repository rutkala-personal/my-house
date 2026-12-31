// Agreed names of app/src/store/copyBeside.ts (31 December 2026, a decision of Claude).
//
// export type Named = { id: string; name: string };
// export function copyBeside(
//   bundle: ProjectBundle,            // from './types'; only bundle.files is read, every other field is passed on
//   here: readonly Named[],           // the workspaces already there: their ids and names are taken
//   taken: readonly string[],         // ids of workspaces of the bundle that need a new one
//   prints?: (was: ProjectState, now: ProjectState) => Promise<Map<string, string>>,  // old text → new text
// ): Promise<ProjectBundle>;
// export function newIds(here: readonly Named[], all: readonly string[], taken: readonly string[]): Map<string, string>;
//   // old id → the new id copyBeside gives; `all` are the ids of the workspaces in the bundle.
// export function renamer(files: Record<string, string>, renamed: ReadonlyMap<string, string>): (value: unknown) => unknown;
//   // `files` hold the old workspaces, `renamed` is old id → new id. The answer rewrites every address in a value
//   // (strings, arrays, objects and their keys) as copyBeside does, and also a `workspace` field equal to an old id.
//
// The new id is "<id>-2", or the next free number. A taken name gets " (2)", or the next free number.
export {};
