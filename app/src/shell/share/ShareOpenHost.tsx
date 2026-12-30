// Opening a shared link (feature 9): import the shared workspace as a copy once the runtime has loaded. A workspace
// with the same id already here is never replaced without asking (the same question as for a file). Lazy.
import { useEffect } from 'react';
import { notify } from '../notify/notify';
import { useShell } from '../context';
import { R } from '../router';
import type { ProjectRuntime } from '../../core/runtime';
import { onShareLink, takeShareLink } from './link';
import { readSharedBundle } from './share';
import { useBundleImport } from './ImportChoice';

const real = (rt: ProjectRuntime) => 'ready' in rt;

export function ShareOpenHost() {
  const { t, snap, runtime, navigate } = useShell();
  const failed = (e: unknown) => notify({ kind: 'error', text: t('slink.failed'), details: (e as Error).message });
  const { start, dialog } = useBundleImport(ids => { notify({ kind: 'result', text: t('slink.opened') }); if (ids[0]) navigate(R.ws(ids[0])); }, failed);
  useEffect(() => {
    if (snap.loading || !real(runtime)) return;
    const run = async () => {
      const payload = takeShareLink(); if (!payload) return;
      try { await start(new File([(await readSharedBundle(payload)).text], 'shared.myhouse.json', { type: 'application/json' })); }
      catch (e) { failed(e); }
    };
    void run();
    return onShareLink(() => void run());
  }, [snap.loading]); // eslint-disable-line react-hooks/exhaustive-deps
  return dialog;
}
