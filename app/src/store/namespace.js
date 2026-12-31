// The names of the new version (plain script, no import or export). It stands first in the head of the pages of the new
// version and runs before anything else. What the page sees keeps its old name; what the browser stores gets "mhn." in front.
// Agreed names: .assembly/agreed/app/src/store/namespace.js
(function () {
  'use strict';

  var PRE = 'mhn.';
  var STORE_OLD = 'myhouse-store';
  var STORE_NEW = 'myhouse-next';

  // Names the page uses -> names the browser stores.
  function real(name) {
    name = String(name);
    return name === STORE_OLD ? STORE_NEW : PRE + name;
  }

  // Names the browser stores -> names the page uses; null for a name that is not of the new version.
  function shown(name) {
    if (name === STORE_NEW) return STORE_OLD;
    return name.indexOf(PRE) === 0 ? name.slice(PRE.length) : null;
  }

  function shownCache(name) {
    return name.indexOf(PRE) === 0 ? name.slice(PRE.length) : null;
  }

  // Storage: the page sees only its own entries, without the prefix.
  if (typeof Storage !== 'undefined') {
    var SP = Storage.prototype;
    var rawGet = SP.getItem, rawSet = SP.setItem, rawRemove = SP.removeItem, rawKey = SP.key;
    var rawLength = Object.getOwnPropertyDescriptor(SP, 'length').get;

    var ownKeys = function (store) {
      var out = [];
      var n = rawLength.call(store);
      for (var i = 0; i < n; i++) {
        var k = rawKey.call(store, i);
        if (k.indexOf(PRE) === 0) out.push(k);
      }
      return out;
    };

    SP.getItem = function (key) { return rawGet.call(this, PRE + key); };
    SP.setItem = function (key, value) { return rawSet.call(this, PRE + key, value); };
    SP.removeItem = function (key) { return rawRemove.call(this, PRE + key); };
    SP.key = function (index) {
      var k = ownKeys(this)[index >>> 0];
      return k === undefined ? null : k.slice(PRE.length);
    };
    Object.defineProperty(SP, 'length', {
      configurable: true,
      enumerable: true,
      get: function () { return ownKeys(this).length; }
    });
    SP.clear = function () {
      var store = this;
      ownKeys(store).forEach(function (k) { rawRemove.call(store, k); });
    };
  }

  // IndexedDB: the page's names are mapped; databases() lists only the new version's databases.
  var nativeOpen = typeof IDBFactory !== 'undefined' ? IDBFactory.prototype.open : null;

  if (typeof IDBFactory !== 'undefined') {
    var IP = IDBFactory.prototype;
    var rawDelete = IP.deleteDatabase, rawDatabases = IP.databases;

    IP.open = function (name) {
      var args = Array.prototype.slice.call(arguments);
      args[0] = real(name);
      return nativeOpen.apply(this, args);
    };
    IP.deleteDatabase = function (name) {
      var args = Array.prototype.slice.call(arguments);
      args[0] = real(name);
      return rawDelete.apply(this, args);
    };
    if (rawDatabases) {
      IP.databases = function () {
        return rawDatabases.call(this).then(function (list) {
          return list
            .map(function (d) {
              var n = shown(d.name);
              return n === null ? null : Object.assign({}, d, { name: n });
            })
            .filter(function (d) { return d !== null; });
        });
      };
    }
  }

  // Caches: the same mapping; match looks only into caches of the new version.
  if (typeof caches !== 'undefined') {
    var C = caches;
    var cOpen = C.open.bind(C), cHas = C.has.bind(C), cDelete = C.delete.bind(C);
    var cKeys = C.keys.bind(C), cMatch = C.match.bind(C);

    C.open = function (name) { return cOpen(real(name)); };
    C.has = function (name) { return cHas(real(name)); };
    C.delete = function (name) { return cDelete(real(name)); };
    C.keys = function () {
      return cKeys().then(function (names) {
        return names.map(shownCache).filter(function (n) { return n !== null; });
      });
    };
    C.match = function (request, options) {
      var o = Object.assign({}, options || {});
      if (o.cacheName !== undefined) {
        o.cacheName = real(o.cacheName);
        return cMatch(request, o);
      }
      return cKeys().then(function (names) {
        var own = names.filter(function (n) { return n.indexOf(PRE) === 0; });
        return own.reduce(function (p, n) {
          return p.then(function (hit) {
            return hit || cMatch(request, Object.assign({}, o, { cacheName: n }));
          });
        }, Promise.resolve(undefined));
      });
    };
  }

  // Web Locks: held and pending list only the names of the new version, without the prefix.
  if (typeof LockManager !== 'undefined' && LockManager.prototype) {
    var LP = LockManager.prototype;
    var lRequest = LP.request, lQuery = LP.query;

    LP.request = function (name) {
      var args = Array.prototype.slice.call(arguments);
      args[0] = PRE + String(name);
      return lRequest.apply(this, args);
    };
    LP.query = function () {
      return lQuery.apply(this, arguments).then(function (snap) {
        var mine = function (list) {
          return (list || [])
            .filter(function (l) { return l.name.indexOf(PRE) === 0; })
            .map(function (l) { return Object.assign({}, l, { name: l.name.slice(PRE.length) }); });
        };
        return Object.assign({}, snap, { held: mine(snap.held), pending: mine(snap.pending) });
      });
    };
  }

  // Broadcast channels: the name the page gave comes back from "name".
  if (typeof BroadcastChannel !== 'undefined') {
    var NativeChannel = BroadcastChannel;
    window.BroadcastChannel = class BroadcastChannel extends NativeChannel {
      constructor(name) { super(PRE + String(name)); }
      get name() { return super.name.slice(PRE.length); }
    };
  }

  // The notice: does the old database hold a project while the new one holds none?
  // A project is marked by a path under workspaces/ in its records. A missing database is never created.
  function mentions(v) {
    try {
      var s = typeof v === 'string' ? v : JSON.stringify(v);
      return typeof s === 'string' && s.indexOf('workspaces/') !== -1;
    } catch (e) {
      return false;
    }
  }

  function holds(name) {
    return new Promise(function (resolve) {
      if (!nativeOpen) { resolve(false); return; }
      var req;
      try { req = nativeOpen.call(indexedDB, name); } catch (e) { resolve(false); return; }
      req.onupgradeneeded = function () { req.transaction.abort(); };
      req.onerror = function () { resolve(false); };
      req.onsuccess = function () {
        var db = req.result;
        var names = Array.prototype.slice.call(db.objectStoreNames);
        if (!names.length) { db.close(); resolve(false); return; }
        var tx = db.transaction(names, 'readonly');
        var reads = names.reduce(function (all, n) {
          var s = tx.objectStore(n);
          return all.concat([s.getAll(), s.getAllKeys()]);
        }, []);
        tx.oncomplete = function () {
          db.close();
          resolve(reads.some(function (r) { return r.result.some(mentions); }));
        };
        tx.onerror = function () { db.close(); resolve(false); };
        tx.onabort = function () { db.close(); resolve(false); };
      };
    });
  }

  function link(href, text) {
    var a = document.createElement('a');
    a.href = href;
    a.textContent = text;
    return a;
  }

  function notice() {
    var p = document.createElement('p');
    p.setAttribute('data-testid', 'bring-notice');
    p.append(
      'Masz projekty w poprzedniej wersji (You have projects in the previous version): ',
      link('bring.html', 'przenieś je tutaj / bring them here'),
      ' · ',
      link('../', 'poprzednia wersja / previous version')
    );
    return p;
  }

  Promise.all([holds(STORE_OLD), holds(STORE_NEW)])
    .then(function (r) { return r[0] && !r[1]; })
    .catch(function () { return false; })
    .then(function (show) {
      var finish = function () {
        if (show) document.body.prepend(notice());
        document.documentElement.dataset.mhn = 'ready';
      };
      if (document.body) finish();
      else document.addEventListener('DOMContentLoaded', finish);
    });
})();
