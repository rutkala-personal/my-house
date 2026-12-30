// "Import file" keeps the imported file in Documents as evidence.
import { describe, expect, it } from 'vitest';
import { applyCommand } from '../../sdk';
import documents from '../../types/documents';
import { evidenceCommands } from './ImportDialog';

describe('the imported file in Documents', () => {
  it('"Import file" keeps its source file in Documents without touching an entry that is already there (FI1)', async () => {
    const c = (await documents.fixtures!()).cases[0].component, f = (c.parts['files.yaml'] as { files: { path: string; sha256: string; size: number }[] }).files[0];
    const ctx = { getSnapshot: () => ({ current: { workspace: { id: c.component.workspace }, components: { [c.component.id]: c } } }), stageFile: async () => ({ path: f.path, sha256: f.sha256, size: f.size }) };
    const cmds = await evidenceCommands(ctx as never, { get: () => documents } as never, new File(['x'], 'other-name.pdf', { type: 'application/pdf' }));
    expect(cmds.map(x => x.type)).toEqual(['documents.addFiles']);
    expect(applyCommand(documents, c, 'documents.addFiles', cmds[0].payload)).toEqual(c.parts);
  });
});
