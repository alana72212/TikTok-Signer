var fs = require('fs');
var vm = require('vm');
var path = require('path');

function boot(userAgent) {
  var noop = function () {};
  var el = function () {
    return {
      style: {},
      setAttribute: noop,
      getAttribute: function () {
        return null;
      },
      appendChild: noop,
      removeChild: noop,
      remove: noop,
      addEventListener: noop,
      removeEventListener: noop,
      getContext: function () {
        return null;
      },
      querySelector: function () {
        return null;
      },
      querySelectorAll: function () {
        return [];
      },
      contains: function () {
        return false;
      },
      cloneNode: el,
      attributes: [],
      childNodes: [],
      children: [],
    };
  };
  var canvas = function () {
    var ctx = new Proxy(
      {},
      {
        get: function () {
          return noop;
        },
      },
    );
    return {
      width: 0,
      height: 0,
      style: {},
      getContext: function () {
        return ctx;
      },
      toDataURL: function () {
        return 'data:image/png;base64,STUB' + this.width + 'x' + this.height;
      },
    };
  };
  var store = function () {
    var m = {};
    return {
      getItem: function (k) {
        return k in m ? m[k] : null;
      },
      setItem: function (k, v) {
        m[k] = String(v);
      },
      removeItem: function (k) {
        delete m[k];
      },
      clear: function () {
        m = {};
      },
      key: function () {
        return null;
      },
      get length() {
        return 0;
      },
    };
  };
  var nav = {
    userAgent: userAgent,
    language: 'en-US',
    languages: ['en-US', 'en'],
    platform: 'Win32',
    vendor: 'Google Inc.',
    hardwareConcurrency: 8,
    deviceMemory: 8,
    maxTouchPoints: 0,
    webdriver: false,
    plugins: { length: 0 },
    mimeTypes: { length: 0 },
    cookieEnabled: true,
    product: 'Gecko',
    appName: 'Netscape',
    appVersion: '5.0',
    sendBeacon: function () {
      return true;
    },
    toString: function () {
      return '[object Navigator]';
    },
  };
  var loc = {
    href: 'https://www.tiktok.com/',
    protocol: 'https:',
    host: 'www.tiktok.com',
    hostname: 'www.tiktok.com',
    port: '',
    pathname: '/',
    search: '',
    hash: '',
    origin: 'https://www.tiktok.com',
    assign: noop,
    replace: noop,
    reload: noop,
    toString: function () {
      return this.href;
    },
  };
  var doc = {
    cookie: '',
    readyState: 'complete',
    referrer: '',
    title: '',
    characterSet: 'UTF-8',
    documentElement: el(),
    head: el(),
    body: el(),
    location: loc,
    createElement: function (t) {
      return String(t).toLowerCase() === 'canvas' ? canvas() : el();
    },
    createElementNS: el,
    getElementById: function () {
      return null;
    },
    getElementsByTagName: function () {
      return [];
    },
    getElementsByClassName: function () {
      return [];
    },
    querySelector: function () {
      return null;
    },
    querySelectorAll: function () {
      return [];
    },
    addEventListener: noop,
    removeEventListener: noop,
    createEvent: function () {
      return { initEvent: noop };
    },
    dispatchEvent: function () {
      return true;
    },
  };
  var start = 1700000000000;
  var win = {
    navigator: nav,
    document: doc,
    location: loc,
    screen: {
      width: 1920,
      height: 1080,
      availWidth: 1920,
      availHeight: 1040,
      colorDepth: 24,
      pixelDepth: 24,
    },
    history: { length: 1, pushState: noop, replaceState: noop },
    localStorage: store(),
    sessionStorage: store(),
    performance: {
      now: function () {
        return Date.now() - start;
      },
      timing: {},
      getEntriesByType: function () {
        return [];
      },
      mark: noop,
      measure: noop,
    },
    innerWidth: 1920,
    innerHeight: 1080,
    outerWidth: 1920,
    outerHeight: 1080,
    devicePixelRatio: 1,
    addEventListener: noop,
    removeEventListener: noop,
    dispatchEvent: function () {
      return true;
    },
    setTimeout: function () {
      return 0;
    },
    clearTimeout: noop,
    setInterval: function () {
      return 0;
    },
    clearInterval: noop,
    requestAnimationFrame: function () {
      return 0;
    },
    cancelAnimationFrame: noop,
    requestIdleCallback: function () {
      return 0;
    },
    atob: function (s) {
      return Buffer.from(s, 'base64').toString('binary');
    },
    btoa: function (s) {
      return Buffer.from(s, 'binary').toString('base64');
    },
    matchMedia: function () {
      return { matches: false, addListener: noop, removeListener: noop };
    },
    getComputedStyle: function () {
      return {
        getPropertyValue: function () {
          return '';
        },
      };
    },
    crypto: {
      getRandomValues: function (a) {
        for (var i = 0; i < a.length; i++) a[i] = Math.floor(Math.random() * 256);
        return a;
      },
    },
    TextEncoder: TextEncoder,
    TextDecoder: TextDecoder,
    Uint8Array: Uint8Array,
    Uint32Array: Uint32Array,
    Int32Array: Int32Array,
    Float64Array: Float64Array,
    ArrayBuffer: ArrayBuffer,
    DataView: DataView,
    Map: Map,
    Set: Set,
    WeakMap: WeakMap,
    WeakSet: WeakSet,
    Promise: Promise,
    Symbol: Symbol,
    Proxy: Proxy,
    Reflect: Reflect,
    JSON: JSON,
    Math: Math,
    Date: Date,
    RegExp: RegExp,
    Error: Error,
    TypeError: TypeError,
    String: String,
    Number: Number,
    Boolean: Boolean,
    Object: Object,
    Array: Array,
    Function: Function,
    isNaN: isNaN,
    isFinite: isFinite,
    parseInt: parseInt,
    parseFloat: parseFloat,
    encodeURIComponent: encodeURIComponent,
    decodeURIComponent: decodeURIComponent,
    encodeURI: encodeURI,
    decodeURI: decodeURI,
    console: console,
    XMLHttpRequest: function () {
      return {
        open: noop,
        send: noop,
        setRequestHeader: noop,
        addEventListener: noop,
        getAllResponseHeaders: function () {
          return '';
        },
        readyState: 0,
        status: 0,
        responseText: '',
      };
    },
    fetch: function () {
      return Promise.resolve({
        ok: true,
        status: 200,
        text: function () {
          return Promise.resolve('');
        },
        json: function () {
          return Promise.resolve({});
        },
        headers: {
          get: function () {
            return null;
          },
        },
      });
    },
    Request: function (i, init) {
      this.url = String(i);
      this.method = (init && init.method) || 'GET';
      this.headers = (init && init.headers) || {};
      this.body = init && init.body;
    },
    Response: function (b, init) {
      this.body = b;
      this.status = (init && init.status) || 200;
      this.ok = true;
      this.headers = {
        get: function () {
          return null;
        },
      };
    },
    Headers: function () {
      var m = {};
      this.get = function (k) {
        return m[String(k).toLowerCase()] || null;
      };
      this.set = function (k, v) {
        m[String(k).toLowerCase()] = v;
      };
      this.append = this.set;
      this.has = function (k) {
        return String(k).toLowerCase() in m;
      };
    },
    URL: URL,
    URLSearchParams: URLSearchParams,
    Blob: noop,
    FormData: noop,
    Event: function (t) {
      this.type = t;
    },
    CustomEvent: function (t, o) {
      this.type = t;
      this.detail = o && o.detail;
    },
    MutationObserver: function () {
      return { observe: noop, disconnect: noop };
    },
    queueMicrotask: function (f) {
      Promise.resolve().then(f);
    },
  };
  win.window = win;
  win.self = win;
  win.globalThis = win;
  win.top = win;
  win.parent = win;
  win.frames = win;

  vm.createContext(win);
  vm.runInContext(fs.readFileSync('./src/sdk.js', 'utf8'), win, { filename: 'sandbox.js' });
  return win;
}

var registers = {
  config: 936, // { envcode, msToken, coreTiming, fetchSignTime, XHRSignTime, ... }
  ubcode: 1082, // { ubcode }
  encoder: 1083, // md5 encoder for envcode/ubcode/params/ua
  perf: 985, // sdk state, .perf (cfp)
  seed: 1097, // the seed (encTimestamp)
  signer: 1132, // (url, body, body, perf) signed url
  encrypt: 1060, // (data, mode, alphabet, compress) token
};

function appFrame(g) {
  var frames = g.__frames || [];
  var best = null;
  for (var i = 0; i < frames.length; i++) {
    if (!best || frames[i].u.length > best.u.length) best = frames[i];
  }
  if (!best || best.u.length < 500) {
    throw new Error('Hook not found');
  }
  return best;
}

function sign(opts) {
  opts = opts || {};
  if (!opts.url) {
    throw new Error('URL is required to sign');
  }
  var g = boot(opts.userAgent);
  var f = appFrame(g);
  var enc = f.u[registers.encoder].v;
  f.u[registers.config].v.envcode = opts.envcode >>> 0;
  f.u[registers.config].v.encodedEnvcode = enc(String(opts.envcode >>> 0));
  f.u[registers.ubcode].v.ubcode = opts.ubcode >>> 0;
  f.u[registers.ubcode].v.encodedUbcode = enc(String(opts.ubcode >>> 0));
  f.u[registers.config].v.msToken = opts.msToken == null ? '' : String(opts.msToken);
  return f.u[registers.signer].v(
    opts.url,
    opts.body == null ? '' : opts.body,
    opts.body == null ? '' : opts.body,
    opts.perf || { txr: 0, tfr: 0, ixr: 0, ifr: 0 },
  );
}

module.exports = sign;
module.exports.boot = boot;
module.exports.appFrame = appFrame;
module.exports.registers = registers;
