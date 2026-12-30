// #857: a .myhouse.json with several workspaces (a full backup) asks which to import – one of them, or all – and
// never imports or opens the others on its own. A file with one workspace imports straight away.
// A workspace that is already here is never replaced without a question: keep both (first), replace, or cancel. Two
// different houses often have the same internal name, because every "New house from scratch" starts with it.
import { useState } from 'react';
import { Button, Dialog, Select } from '../../sdk/ui/kit';
import { useShell } from '../context';
import { bundleWorkspaces, parseBundle } from '../../store/bundle';
import { parseYaml } from '../../store/yaml';

const ALL = '*';

export function useBundleImport(onDone: (workspaces: string[]) => void, onError: (e: unknown) => void) {
  const { t, runtime } = useShell();
  const [ask, setAsk] = useState<{ file: File; list: { id: string; name: string }[] } | null>(null);
  const [same, setSame] = useState<{ file: File; workspaces?: string[]; names: string[] } | null>(null);
  const [pick, setPick] = useState('');
  const [busy, setBusy] = useState<'copy' | 'replace' | 'ask' | null>(null);
  const run = async (file: File, workspaces?: string[], existing: 'copy' | 'replace' | 'ask' = 'ask') => {
    setBusy(existing);
    try {
      const r = await runtime.importBundle(file, { ...(workspaces ? { workspaces } : {}), existing });
      setAsk(null);
      if (r.existing?.length) { setSame({ file, ...(workspaces ? { workspaces } : {}), names: r.existing.map(w => w.name) }); return; }
      setSame(null); onDone(r.workspaces);
    } catch (e) { setSame(null); onError(e); }
    finally { setBusy(null); }
  };
  const start = async (file: File) => {
    let list: { id: string; name: string }[];
    try {
      const b = parseBundle(await file.text());
      list = bundleWorkspaces(b).map(id => ({ id, name: String((parseYaml(b.files[`workspaces/${id}/workspace.yaml`] ?? '') as { name?: string } | null)?.name ?? id) }));
    } catch (e) { onError(e); return; }
    if (list.length <= 1) { await run(file); return; }
    setPick(list[0].id); setAsk({ file, list });
  };
  const close = () => { if (!busy) setSame(null); };
  const dialog = same ? (
    <Dialog open onClose={close} title={same.names.length > 1 ? t('same.titleMany', { n: same.names.length }) : t('same.title', { name: same.names[0] })} closeLabel={t('c.close')}
      footer={<><Button variant="primary" loading={busy === 'copy'} disabled={!!busy} data-testid="same-keep" onClick={() => void run(same.file, same.workspaces, 'copy')}>{t('same.keep')}</Button>
        <Button variant="danger" loading={busy === 'replace'} disabled={!!busy} data-testid="same-replace" onClick={() => void run(same.file, same.workspaces, 'replace')}>{t('same.replace')}</Button>
        <Button disabled={!!busy} data-testid="same-cancel" onClick={close}>{t('c.cancel')}</Button></>}>
      {same.names.length > 1 && <p style={{ margin: 0 }}>{same.names.join(', ')}</p>}
      {[t('same.lead'), t('same.keepWhat'), t('same.replaceWhat')].map(x => <p key={x} style={{ margin: 0 }}>{x}</p>)}
    </Dialog>
  ) : ask && (
    <Dialog open onClose={() => setAsk(null)} title={t('imp2.title', { n: ask.list.length })} closeLabel={t('c.close')}
      footer={<><span className="ds-grow" /><Button onClick={() => setAsk(null)}>{t('c.cancel')}</Button>
        <Button variant="primary" loading={!!busy} data-testid="import-pick" onClick={() => void run(ask.file, pick === ALL ? undefined : [pick])}>{t('imp2.import')}</Button></>}>
      <p className="ds-hint">{t('imp2.lead')}</p>
      <Select label={t('imp2.which')} value={pick} onChange={setPick}
        options={[...ask.list.map(w => ({ value: w.id, label: w.name })), { value: ALL, label: t('imp2.all', { n: ask.list.length }) }]} />
    </Dialog>
  );
  return { start, dialog };
}
