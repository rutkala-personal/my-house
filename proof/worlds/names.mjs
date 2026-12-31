/*
Runs in a page of the new version and compares what it sees with what the browser really holds, seen through a frame of the
present version (/old.html): the two storages, caches, locks and channels. For the check of PLAT-050, which has the answers.
*/
export async function lookAtNames() {
  const frame = document.createElement('iframe'); frame.src = '/old.html'; document.body.append(frame);
  await new Promise((r) => { frame.onload = r; });
  const real = frame.contentWindow, out = {}, all = (s) => Object.keys(s).sort();
  for (const s of ['localStorage', 'sessionStorage']) {
    const own = window[s], old = real[s];
    old.setItem('myhouse.x', 'present'); own.setItem('myhouse.x', 'next'); own.setItem('y', '1');
    const names = all(old), read = [own.getItem('myhouse.x'), old.getItem('myhouse.x'), own.length, [own.key(0), own.key(1)].sort(), own.key(2), own.getItem('mhn.y')];
    own.removeItem('y'); const less = all(old); own.clear();
    out[s] = [names, read, less, all(old)];
  }
  await (await real.caches.open('tiles')).put('/b', new Response('present')); await (await caches.open('tiles')).put('/a', new Response('next'));
  out.caches = [(await real.caches.keys()).sort(), await caches.keys(), await caches.has('tiles'), await (await caches.match('/a')).text(), (await caches.match('/b')) ?? null, await caches.delete('tiles'), await real.caches.keys()];
  const held = (l) => l.query().then((q) => q.held.map((x) => x.name).sort());
  real.navigator.locks.request('present-tab', () => new Promise(() => {}));
  out.locks = await navigator.locks.request('tab', () => navigator.locks.request('tab', { ifAvailable: true }, async (second) => [second, await held(navigator.locks), await held(real.navigator.locks)]));
  const [here, there, twin] = [new BroadcastChannel('c'), new real.BroadcastChannel('c'), new BroadcastChannel('c')], heard = [];
  there.onmessage = () => heard.push('present'); const got = new Promise((r) => { twin.onmessage = (e) => r(e.data); });
  here.postMessage('hello'); heard.push(await got); await new Promise((r) => setTimeout(r, 50));
  out.channel = [heard, here.name];
  return out;
}
