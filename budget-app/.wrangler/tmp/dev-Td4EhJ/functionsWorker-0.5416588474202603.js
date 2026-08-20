var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// .wrangler/tmp/pages-O5B0Rk/functionsWorker-0.5416588474202603.mjs
import { Writable } from "node:stream";
import { EventEmitter } from "node:events";
var __defProp2 = Object.defineProperty;
var __name2 = /* @__PURE__ */ __name((target, value) => __defProp2(target, "name", { value, configurable: true }), "__name");
// @__NO_SIDE_EFFECTS__
function createNotImplementedError(name) {
  return new Error(`[unenv] ${name} is not implemented yet!`);
}
__name(createNotImplementedError, "createNotImplementedError");
__name2(createNotImplementedError, "createNotImplementedError");
// @__NO_SIDE_EFFECTS__
function notImplemented(name) {
  const fn = /* @__PURE__ */ __name2(() => {
    throw /* @__PURE__ */ createNotImplementedError(name);
  }, "fn");
  return Object.assign(fn, { __unenv__: true });
}
__name(notImplemented, "notImplemented");
__name2(notImplemented, "notImplemented");
// @__NO_SIDE_EFFECTS__
function notImplementedClass(name) {
  return class {
    __unenv__ = true;
    constructor() {
      throw new Error(`[unenv] ${name} is not implemented yet!`);
    }
  };
}
__name(notImplementedClass, "notImplementedClass");
__name2(notImplementedClass, "notImplementedClass");
var _timeOrigin = globalThis.performance?.timeOrigin ?? Date.now();
var _performanceNow = globalThis.performance?.now ? globalThis.performance.now.bind(globalThis.performance) : () => Date.now() - _timeOrigin;
var nodeTiming = {
  name: "node",
  entryType: "node",
  startTime: 0,
  duration: 0,
  nodeStart: 0,
  v8Start: 0,
  bootstrapComplete: 0,
  environment: 0,
  loopStart: 0,
  loopExit: 0,
  idleTime: 0,
  uvMetricsInfo: {
    loopCount: 0,
    events: 0,
    eventsWaiting: 0
  },
  detail: void 0,
  toJSON() {
    return this;
  }
};
var PerformanceEntry = class {
  static {
    __name(this, "PerformanceEntry");
  }
  static {
    __name2(this, "PerformanceEntry");
  }
  __unenv__ = true;
  detail;
  entryType = "event";
  name;
  startTime;
  constructor(name, options) {
    this.name = name;
    this.startTime = options?.startTime || _performanceNow();
    this.detail = options?.detail;
  }
  get duration() {
    return _performanceNow() - this.startTime;
  }
  toJSON() {
    return {
      name: this.name,
      entryType: this.entryType,
      startTime: this.startTime,
      duration: this.duration,
      detail: this.detail
    };
  }
};
var PerformanceMark = class PerformanceMark2 extends PerformanceEntry {
  static {
    __name(this, "PerformanceMark2");
  }
  static {
    __name2(this, "PerformanceMark");
  }
  entryType = "mark";
  constructor() {
    super(...arguments);
  }
  get duration() {
    return 0;
  }
};
var PerformanceMeasure = class extends PerformanceEntry {
  static {
    __name(this, "PerformanceMeasure");
  }
  static {
    __name2(this, "PerformanceMeasure");
  }
  entryType = "measure";
};
var PerformanceResourceTiming = class extends PerformanceEntry {
  static {
    __name(this, "PerformanceResourceTiming");
  }
  static {
    __name2(this, "PerformanceResourceTiming");
  }
  entryType = "resource";
  serverTiming = [];
  connectEnd = 0;
  connectStart = 0;
  decodedBodySize = 0;
  domainLookupEnd = 0;
  domainLookupStart = 0;
  encodedBodySize = 0;
  fetchStart = 0;
  initiatorType = "";
  name = "";
  nextHopProtocol = "";
  redirectEnd = 0;
  redirectStart = 0;
  requestStart = 0;
  responseEnd = 0;
  responseStart = 0;
  secureConnectionStart = 0;
  startTime = 0;
  transferSize = 0;
  workerStart = 0;
  responseStatus = 0;
};
var PerformanceObserverEntryList = class {
  static {
    __name(this, "PerformanceObserverEntryList");
  }
  static {
    __name2(this, "PerformanceObserverEntryList");
  }
  __unenv__ = true;
  getEntries() {
    return [];
  }
  getEntriesByName(_name, _type) {
    return [];
  }
  getEntriesByType(type) {
    return [];
  }
};
var Performance = class {
  static {
    __name(this, "Performance");
  }
  static {
    __name2(this, "Performance");
  }
  __unenv__ = true;
  timeOrigin = _timeOrigin;
  eventCounts = /* @__PURE__ */ new Map();
  _entries = [];
  _resourceTimingBufferSize = 0;
  navigation = void 0;
  timing = void 0;
  timerify(_fn, _options) {
    throw /* @__PURE__ */ createNotImplementedError("Performance.timerify");
  }
  get nodeTiming() {
    return nodeTiming;
  }
  eventLoopUtilization() {
    return {};
  }
  markResourceTiming() {
    return new PerformanceResourceTiming("");
  }
  onresourcetimingbufferfull = null;
  now() {
    if (this.timeOrigin === _timeOrigin) {
      return _performanceNow();
    }
    return Date.now() - this.timeOrigin;
  }
  clearMarks(markName) {
    this._entries = markName ? this._entries.filter((e) => e.name !== markName) : this._entries.filter((e) => e.entryType !== "mark");
  }
  clearMeasures(measureName) {
    this._entries = measureName ? this._entries.filter((e) => e.name !== measureName) : this._entries.filter((e) => e.entryType !== "measure");
  }
  clearResourceTimings() {
    this._entries = this._entries.filter((e) => e.entryType !== "resource" || e.entryType !== "navigation");
  }
  getEntries() {
    return this._entries;
  }
  getEntriesByName(name, type) {
    return this._entries.filter((e) => e.name === name && (!type || e.entryType === type));
  }
  getEntriesByType(type) {
    return this._entries.filter((e) => e.entryType === type);
  }
  mark(name, options) {
    const entry = new PerformanceMark(name, options);
    this._entries.push(entry);
    return entry;
  }
  measure(measureName, startOrMeasureOptions, endMark) {
    let start;
    let end;
    if (typeof startOrMeasureOptions === "string") {
      start = this.getEntriesByName(startOrMeasureOptions, "mark")[0]?.startTime;
      end = this.getEntriesByName(endMark, "mark")[0]?.startTime;
    } else {
      start = Number.parseFloat(startOrMeasureOptions?.start) || this.now();
      end = Number.parseFloat(startOrMeasureOptions?.end) || this.now();
    }
    const entry = new PerformanceMeasure(measureName, {
      startTime: start,
      detail: {
        start,
        end
      }
    });
    this._entries.push(entry);
    return entry;
  }
  setResourceTimingBufferSize(maxSize) {
    this._resourceTimingBufferSize = maxSize;
  }
  addEventListener(type, listener, options) {
    throw /* @__PURE__ */ createNotImplementedError("Performance.addEventListener");
  }
  removeEventListener(type, listener, options) {
    throw /* @__PURE__ */ createNotImplementedError("Performance.removeEventListener");
  }
  dispatchEvent(event) {
    throw /* @__PURE__ */ createNotImplementedError("Performance.dispatchEvent");
  }
  toJSON() {
    return this;
  }
};
var PerformanceObserver = class {
  static {
    __name(this, "PerformanceObserver");
  }
  static {
    __name2(this, "PerformanceObserver");
  }
  __unenv__ = true;
  static supportedEntryTypes = [];
  _callback = null;
  constructor(callback) {
    this._callback = callback;
  }
  takeRecords() {
    return [];
  }
  disconnect() {
    throw /* @__PURE__ */ createNotImplementedError("PerformanceObserver.disconnect");
  }
  observe(options) {
    throw /* @__PURE__ */ createNotImplementedError("PerformanceObserver.observe");
  }
  bind(fn) {
    return fn;
  }
  runInAsyncScope(fn, thisArg, ...args) {
    return fn.call(thisArg, ...args);
  }
  asyncId() {
    return 0;
  }
  triggerAsyncId() {
    return 0;
  }
  emitDestroy() {
    return this;
  }
};
var performance = globalThis.performance && "addEventListener" in globalThis.performance ? globalThis.performance : new Performance();
if (!("__unenv__" in performance)) {
  const proto = Performance.prototype;
  for (const key of Object.getOwnPropertyNames(proto)) {
    if (key !== "constructor" && !(key in performance)) {
      const desc = Object.getOwnPropertyDescriptor(proto, key);
      if (desc) {
        Object.defineProperty(performance, key, desc);
      }
    }
  }
}
globalThis.performance = performance;
globalThis.Performance = Performance;
globalThis.PerformanceEntry = PerformanceEntry;
globalThis.PerformanceMark = PerformanceMark;
globalThis.PerformanceMeasure = PerformanceMeasure;
globalThis.PerformanceObserver = PerformanceObserver;
globalThis.PerformanceObserverEntryList = PerformanceObserverEntryList;
globalThis.PerformanceResourceTiming = PerformanceResourceTiming;
var noop_default = Object.assign(() => {
}, { __unenv__: true });
var _console = globalThis.console;
var _ignoreErrors = true;
var _stderr = new Writable();
var _stdout = new Writable();
var log = _console?.log ?? noop_default;
var info = _console?.info ?? log;
var trace = _console?.trace ?? info;
var debug = _console?.debug ?? log;
var table = _console?.table ?? log;
var error = _console?.error ?? log;
var warn = _console?.warn ?? error;
var createTask = _console?.createTask ?? /* @__PURE__ */ notImplemented("console.createTask");
var clear = _console?.clear ?? noop_default;
var count = _console?.count ?? noop_default;
var countReset = _console?.countReset ?? noop_default;
var dir = _console?.dir ?? noop_default;
var dirxml = _console?.dirxml ?? noop_default;
var group = _console?.group ?? noop_default;
var groupEnd = _console?.groupEnd ?? noop_default;
var groupCollapsed = _console?.groupCollapsed ?? noop_default;
var profile = _console?.profile ?? noop_default;
var profileEnd = _console?.profileEnd ?? noop_default;
var time = _console?.time ?? noop_default;
var timeEnd = _console?.timeEnd ?? noop_default;
var timeLog = _console?.timeLog ?? noop_default;
var timeStamp = _console?.timeStamp ?? noop_default;
var Console = _console?.Console ?? /* @__PURE__ */ notImplementedClass("console.Console");
var _times = /* @__PURE__ */ new Map();
var _stdoutErrorHandler = noop_default;
var _stderrErrorHandler = noop_default;
var workerdConsole = globalThis["console"];
var {
  assert,
  clear: clear2,
  // @ts-expect-error undocumented public API
  context,
  count: count2,
  countReset: countReset2,
  // @ts-expect-error undocumented public API
  createTask: createTask2,
  debug: debug2,
  dir: dir2,
  dirxml: dirxml2,
  error: error2,
  group: group2,
  groupCollapsed: groupCollapsed2,
  groupEnd: groupEnd2,
  info: info2,
  log: log2,
  profile: profile2,
  profileEnd: profileEnd2,
  table: table2,
  time: time2,
  timeEnd: timeEnd2,
  timeLog: timeLog2,
  timeStamp: timeStamp2,
  trace: trace2,
  warn: warn2
} = workerdConsole;
Object.assign(workerdConsole, {
  Console,
  _ignoreErrors,
  _stderr,
  _stderrErrorHandler,
  _stdout,
  _stdoutErrorHandler,
  _times
});
var console_default = workerdConsole;
globalThis.console = console_default;
var hrtime = /* @__PURE__ */ Object.assign(/* @__PURE__ */ __name2(/* @__PURE__ */ __name(function hrtime2(startTime) {
  const now = Date.now();
  const seconds = Math.trunc(now / 1e3);
  const nanos = now % 1e3 * 1e6;
  if (startTime) {
    let diffSeconds = seconds - startTime[0];
    let diffNanos = nanos - startTime[0];
    if (diffNanos < 0) {
      diffSeconds = diffSeconds - 1;
      diffNanos = 1e9 + diffNanos;
    }
    return [diffSeconds, diffNanos];
  }
  return [seconds, nanos];
}, "hrtime2"), "hrtime"), { bigint: /* @__PURE__ */ __name2(/* @__PURE__ */ __name(function bigint() {
  return BigInt(Date.now() * 1e6);
}, "bigint"), "bigint") });
var ReadStream = class {
  static {
    __name(this, "ReadStream");
  }
  static {
    __name2(this, "ReadStream");
  }
  fd;
  isRaw = false;
  isTTY = false;
  constructor(fd) {
    this.fd = fd;
  }
  setRawMode(mode) {
    this.isRaw = mode;
    return this;
  }
};
var WriteStream = class {
  static {
    __name(this, "WriteStream");
  }
  static {
    __name2(this, "WriteStream");
  }
  fd;
  columns = 80;
  rows = 24;
  isTTY = false;
  constructor(fd) {
    this.fd = fd;
  }
  clearLine(dir3, callback) {
    callback && callback();
    return false;
  }
  clearScreenDown(callback) {
    callback && callback();
    return false;
  }
  cursorTo(x, y, callback) {
    callback && typeof callback === "function" && callback();
    return false;
  }
  moveCursor(dx, dy, callback) {
    callback && callback();
    return false;
  }
  getColorDepth(env2) {
    return 1;
  }
  hasColors(count3, env2) {
    return false;
  }
  getWindowSize() {
    return [this.columns, this.rows];
  }
  write(str, encoding, cb) {
    if (str instanceof Uint8Array) {
      str = new TextDecoder().decode(str);
    }
    try {
      console.log(str);
    } catch {
    }
    cb && typeof cb === "function" && cb();
    return false;
  }
};
var NODE_VERSION = "22.14.0";
var Process = class _Process extends EventEmitter {
  static {
    __name(this, "_Process");
  }
  static {
    __name2(this, "Process");
  }
  env;
  hrtime;
  nextTick;
  constructor(impl) {
    super();
    this.env = impl.env;
    this.hrtime = impl.hrtime;
    this.nextTick = impl.nextTick;
    for (const prop of [...Object.getOwnPropertyNames(_Process.prototype), ...Object.getOwnPropertyNames(EventEmitter.prototype)]) {
      const value = this[prop];
      if (typeof value === "function") {
        this[prop] = value.bind(this);
      }
    }
  }
  // --- event emitter ---
  emitWarning(warning, type, code) {
    console.warn(`${code ? `[${code}] ` : ""}${type ? `${type}: ` : ""}${warning}`);
  }
  emit(...args) {
    return super.emit(...args);
  }
  listeners(eventName) {
    return super.listeners(eventName);
  }
  // --- stdio (lazy initializers) ---
  #stdin;
  #stdout;
  #stderr;
  get stdin() {
    return this.#stdin ??= new ReadStream(0);
  }
  get stdout() {
    return this.#stdout ??= new WriteStream(1);
  }
  get stderr() {
    return this.#stderr ??= new WriteStream(2);
  }
  // --- cwd ---
  #cwd = "/";
  chdir(cwd2) {
    this.#cwd = cwd2;
  }
  cwd() {
    return this.#cwd;
  }
  // --- dummy props and getters ---
  arch = "";
  platform = "";
  argv = [];
  argv0 = "";
  execArgv = [];
  execPath = "";
  title = "";
  pid = 200;
  ppid = 100;
  get version() {
    return `v${NODE_VERSION}`;
  }
  get versions() {
    return { node: NODE_VERSION };
  }
  get allowedNodeEnvironmentFlags() {
    return /* @__PURE__ */ new Set();
  }
  get sourceMapsEnabled() {
    return false;
  }
  get debugPort() {
    return 0;
  }
  get throwDeprecation() {
    return false;
  }
  get traceDeprecation() {
    return false;
  }
  get features() {
    return {};
  }
  get release() {
    return {};
  }
  get connected() {
    return false;
  }
  get config() {
    return {};
  }
  get moduleLoadList() {
    return [];
  }
  constrainedMemory() {
    return 0;
  }
  availableMemory() {
    return 0;
  }
  uptime() {
    return 0;
  }
  resourceUsage() {
    return {};
  }
  // --- noop methods ---
  ref() {
  }
  unref() {
  }
  // --- unimplemented methods ---
  umask() {
    throw /* @__PURE__ */ createNotImplementedError("process.umask");
  }
  getBuiltinModule() {
    return void 0;
  }
  getActiveResourcesInfo() {
    throw /* @__PURE__ */ createNotImplementedError("process.getActiveResourcesInfo");
  }
  exit() {
    throw /* @__PURE__ */ createNotImplementedError("process.exit");
  }
  reallyExit() {
    throw /* @__PURE__ */ createNotImplementedError("process.reallyExit");
  }
  kill() {
    throw /* @__PURE__ */ createNotImplementedError("process.kill");
  }
  abort() {
    throw /* @__PURE__ */ createNotImplementedError("process.abort");
  }
  dlopen() {
    throw /* @__PURE__ */ createNotImplementedError("process.dlopen");
  }
  setSourceMapsEnabled() {
    throw /* @__PURE__ */ createNotImplementedError("process.setSourceMapsEnabled");
  }
  loadEnvFile() {
    throw /* @__PURE__ */ createNotImplementedError("process.loadEnvFile");
  }
  disconnect() {
    throw /* @__PURE__ */ createNotImplementedError("process.disconnect");
  }
  cpuUsage() {
    throw /* @__PURE__ */ createNotImplementedError("process.cpuUsage");
  }
  setUncaughtExceptionCaptureCallback() {
    throw /* @__PURE__ */ createNotImplementedError("process.setUncaughtExceptionCaptureCallback");
  }
  hasUncaughtExceptionCaptureCallback() {
    throw /* @__PURE__ */ createNotImplementedError("process.hasUncaughtExceptionCaptureCallback");
  }
  initgroups() {
    throw /* @__PURE__ */ createNotImplementedError("process.initgroups");
  }
  openStdin() {
    throw /* @__PURE__ */ createNotImplementedError("process.openStdin");
  }
  assert() {
    throw /* @__PURE__ */ createNotImplementedError("process.assert");
  }
  binding() {
    throw /* @__PURE__ */ createNotImplementedError("process.binding");
  }
  // --- attached interfaces ---
  permission = { has: /* @__PURE__ */ notImplemented("process.permission.has") };
  report = {
    directory: "",
    filename: "",
    signal: "SIGUSR2",
    compact: false,
    reportOnFatalError: false,
    reportOnSignal: false,
    reportOnUncaughtException: false,
    getReport: /* @__PURE__ */ notImplemented("process.report.getReport"),
    writeReport: /* @__PURE__ */ notImplemented("process.report.writeReport")
  };
  finalization = {
    register: /* @__PURE__ */ notImplemented("process.finalization.register"),
    unregister: /* @__PURE__ */ notImplemented("process.finalization.unregister"),
    registerBeforeExit: /* @__PURE__ */ notImplemented("process.finalization.registerBeforeExit")
  };
  memoryUsage = Object.assign(() => ({
    arrayBuffers: 0,
    rss: 0,
    external: 0,
    heapTotal: 0,
    heapUsed: 0
  }), { rss: /* @__PURE__ */ __name2(() => 0, "rss") });
  // --- undefined props ---
  mainModule = void 0;
  domain = void 0;
  // optional
  send = void 0;
  exitCode = void 0;
  channel = void 0;
  getegid = void 0;
  geteuid = void 0;
  getgid = void 0;
  getgroups = void 0;
  getuid = void 0;
  setegid = void 0;
  seteuid = void 0;
  setgid = void 0;
  setgroups = void 0;
  setuid = void 0;
  // internals
  _events = void 0;
  _eventsCount = void 0;
  _exiting = void 0;
  _maxListeners = void 0;
  _debugEnd = void 0;
  _debugProcess = void 0;
  _fatalException = void 0;
  _getActiveHandles = void 0;
  _getActiveRequests = void 0;
  _kill = void 0;
  _preload_modules = void 0;
  _rawDebug = void 0;
  _startProfilerIdleNotifier = void 0;
  _stopProfilerIdleNotifier = void 0;
  _tickCallback = void 0;
  _disconnect = void 0;
  _handleQueue = void 0;
  _pendingMessage = void 0;
  _channel = void 0;
  _send = void 0;
  _linkedBinding = void 0;
};
var globalProcess = globalThis["process"];
var getBuiltinModule = globalProcess.getBuiltinModule;
var workerdProcess = getBuiltinModule("node:process");
var unenvProcess = new Process({
  env: globalProcess.env,
  hrtime,
  // `nextTick` is available from workerd process v1
  nextTick: workerdProcess.nextTick
});
var { exit, features, platform } = workerdProcess;
var {
  _channel,
  _debugEnd,
  _debugProcess,
  _disconnect,
  _events,
  _eventsCount,
  _exiting,
  _fatalException,
  _getActiveHandles,
  _getActiveRequests,
  _handleQueue,
  _kill,
  _linkedBinding,
  _maxListeners,
  _pendingMessage,
  _preload_modules,
  _rawDebug,
  _send,
  _startProfilerIdleNotifier,
  _stopProfilerIdleNotifier,
  _tickCallback,
  abort,
  addListener,
  allowedNodeEnvironmentFlags,
  arch,
  argv,
  argv0,
  assert: assert2,
  availableMemory,
  binding,
  channel,
  chdir,
  config,
  connected,
  constrainedMemory,
  cpuUsage,
  cwd,
  debugPort,
  disconnect,
  dlopen,
  domain,
  emit,
  emitWarning,
  env,
  eventNames,
  execArgv,
  execPath,
  exitCode,
  finalization,
  getActiveResourcesInfo,
  getegid,
  geteuid,
  getgid,
  getgroups,
  getMaxListeners,
  getuid,
  hasUncaughtExceptionCaptureCallback,
  hrtime: hrtime3,
  initgroups,
  kill,
  listenerCount,
  listeners,
  loadEnvFile,
  mainModule,
  memoryUsage,
  moduleLoadList,
  nextTick,
  off,
  on,
  once,
  openStdin,
  permission,
  pid,
  ppid,
  prependListener,
  prependOnceListener,
  rawListeners,
  reallyExit,
  ref,
  release,
  removeAllListeners,
  removeListener,
  report,
  resourceUsage,
  send,
  setegid,
  seteuid,
  setgid,
  setgroups,
  setMaxListeners,
  setSourceMapsEnabled,
  setuid,
  setUncaughtExceptionCaptureCallback,
  sourceMapsEnabled,
  stderr,
  stdin,
  stdout,
  throwDeprecation,
  title,
  traceDeprecation,
  umask,
  unref,
  uptime,
  version,
  versions
} = unenvProcess;
var _process = {
  abort,
  addListener,
  allowedNodeEnvironmentFlags,
  hasUncaughtExceptionCaptureCallback,
  setUncaughtExceptionCaptureCallback,
  loadEnvFile,
  sourceMapsEnabled,
  arch,
  argv,
  argv0,
  chdir,
  config,
  connected,
  constrainedMemory,
  availableMemory,
  cpuUsage,
  cwd,
  debugPort,
  dlopen,
  disconnect,
  emit,
  emitWarning,
  env,
  eventNames,
  execArgv,
  execPath,
  exit,
  finalization,
  features,
  getBuiltinModule,
  getActiveResourcesInfo,
  getMaxListeners,
  hrtime: hrtime3,
  kill,
  listeners,
  listenerCount,
  memoryUsage,
  nextTick,
  on,
  off,
  once,
  pid,
  platform,
  ppid,
  prependListener,
  prependOnceListener,
  rawListeners,
  release,
  removeAllListeners,
  removeListener,
  report,
  resourceUsage,
  setMaxListeners,
  setSourceMapsEnabled,
  stderr,
  stdin,
  stdout,
  title,
  throwDeprecation,
  traceDeprecation,
  umask,
  uptime,
  version,
  versions,
  // @ts-expect-error old API
  domain,
  initgroups,
  moduleLoadList,
  reallyExit,
  openStdin,
  assert: assert2,
  binding,
  send,
  exitCode,
  channel,
  getegid,
  geteuid,
  getgid,
  getgroups,
  getuid,
  setegid,
  seteuid,
  setgid,
  setgroups,
  setuid,
  permission,
  mainModule,
  _events,
  _eventsCount,
  _exiting,
  _maxListeners,
  _debugEnd,
  _debugProcess,
  _fatalException,
  _getActiveHandles,
  _getActiveRequests,
  _kill,
  _preload_modules,
  _rawDebug,
  _startProfilerIdleNotifier,
  _stopProfilerIdleNotifier,
  _tickCallback,
  _disconnect,
  _handleQueue,
  _pendingMessage,
  _channel,
  _send,
  _linkedBinding
};
var process_default = _process;
globalThis.process = process_default;
var COLLECTIONS = ["projects", "budgets", "investments", "items", "accounts", "bookings", "offers", "todos"];
var ROLES = /* @__PURE__ */ new Set(["admin", "editor", "viewer"]);
var MAX_UPLOAD_SIZE = 2e7;
var ALLOWED_UPLOAD_TYPES = {
  "application/pdf": ".pdf",
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "text/plain": ".txt",
  "application/msword": ".doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx"
};
var schemaReadyPromise;
async function onRequest(context2) {
  const { request, env: env2 } = context2;
  await ensureSchema(env2);
  await ensureBootstrapAdmin(env2);
  const url = new URL(request.url);
  const path = url.pathname;
  try {
    if (request.method === "GET" && path === "/api/auth/me") {
      const user = await requireAuth(request, env2);
      if (!user) return json({ error: "Anmeldung erforderlich" }, 401);
      return json({ user: publicUser(user) });
    }
    if (request.method === "POST" && path === "/api/auth/login") {
      return handleLogin(request, env2);
    }
    if (request.method === "POST" && path === "/api/auth/logout") {
      return handleLogout(request, env2);
    }
    if (request.method === "GET" && path === "/api/users") {
      const auth = await requireAuth(request, env2, /* @__PURE__ */ new Set(["admin"]));
      if (!auth) return json({ error: "Keine Berechtigung" }, 403);
      const users = await listUsers(env2);
      return json({ users: users.map(publicUser) });
    }
    if (request.method === "POST" && path === "/api/users") {
      const auth = await requireAuth(request, env2, /* @__PURE__ */ new Set(["admin"]));
      if (!auth) return json({ error: "Keine Berechtigung" }, 403);
      return handleCreateUser(request, env2);
    }
    if (request.method === "PUT" && path.startsWith("/api/users/")) {
      const auth = await requireAuth(request, env2, /* @__PURE__ */ new Set(["admin"]));
      if (!auth) return json({ error: "Keine Berechtigung" }, 403);
      const userId = path.replace("/api/users/", "");
      return handleUpdateUser(request, env2, userId, auth);
    }
    if (request.method === "GET" && path === "/api/user-options") {
      const auth = await requireAuth(request, env2);
      if (!auth) return json({ error: "Anmeldung erforderlich" }, 401);
      const users = await listUsers(env2);
      return json({ users: users.filter((entry) => entry.active).map(publicUser) });
    }
    if (request.method === "GET" && path === "/api/data") {
      const auth = await requireAuth(request, env2);
      if (!auth) return json({ error: "Anmeldung erforderlich" }, 401);
      const state = await readAppState(env2);
      return json({ data: filterData(state.data, auth), persisted: true, revision: state.revision });
    }
    if (request.method === "PUT" && path === "/api/data") {
      const auth = await requireAuth(request, env2, /* @__PURE__ */ new Set(["admin", "editor"]));
      if (!auth) return json({ error: "Keine Berechtigung" }, 403);
      return handleSaveData(request, env2, auth);
    }
    if (request.method === "POST" && path === "/api/uploads") {
      const auth = await requireAuth(request, env2, /* @__PURE__ */ new Set(["admin", "editor"]));
      if (!auth) return json({ error: "Keine Berechtigung" }, 403);
      return handleCreateUpload(request, env2, auth);
    }
    if (path.startsWith("/api/uploads/")) {
      const auth = await requireAuth(request, env2);
      if (!auth) return json({ error: "Anmeldung erforderlich" }, 401);
      const filename = path.replace("/api/uploads/", "");
      if (request.method === "GET") {
        return handleGetUpload(env2, auth, filename);
      }
      if (request.method === "DELETE") {
        if (!["admin", "editor"].includes(auth.role)) {
          return json({ error: "Keine Berechtigung" }, 403);
        }
        return handleDeleteUpload(env2, auth, filename);
      }
    }
    return new Response("Not Found", { status: 404 });
  } catch (error3) {
    return json({ error: String(error3?.message || error3) }, 400);
  }
}
__name(onRequest, "onRequest");
__name2(onRequest, "onRequest");
async function ensureSchema(env2) {
  if (!schemaReadyPromise) {
    schemaReadyPromise = (async () => {
      await env2.DB.prepare(`
        CREATE TABLE IF NOT EXISTS users (
          id TEXT PRIMARY KEY,
          username TEXT NOT NULL UNIQUE,
          display_name TEXT NOT NULL,
          role TEXT NOT NULL,
          project_ids_json TEXT NOT NULL DEFAULT '[]',
          active INTEGER NOT NULL DEFAULT 1,
          salt TEXT NOT NULL,
          password_hash TEXT NOT NULL,
          must_change_password INTEGER NOT NULL DEFAULT 1,
          created_at TEXT NOT NULL
        )
      `).run();
      await env2.DB.prepare(`
        CREATE TABLE IF NOT EXISTS sessions (
          token TEXT PRIMARY KEY,
          user_id TEXT NOT NULL,
          expires_at TEXT NOT NULL
        )
      `).run();
      await env2.DB.prepare(`
        CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at)
      `).run();
      await env2.DB.prepare(`
        CREATE TABLE IF NOT EXISTS app_state (
          id INTEGER PRIMARY KEY CHECK (id = 1),
          data_json TEXT NOT NULL,
          updated_at TEXT NOT NULL
        )
      `).run();
      await env2.DB.prepare(`
        CREATE TABLE IF NOT EXISTS upload_meta (
          filename TEXT PRIMARY KEY,
          owner_user_id TEXT NOT NULL,
          content_type TEXT NOT NULL,
          original_name TEXT NOT NULL,
          size INTEGER NOT NULL,
          created_at TEXT NOT NULL
        )
      `).run();
    })();
  }
  await schemaReadyPromise;
}
__name(ensureSchema, "ensureSchema");
__name2(ensureSchema, "ensureSchema");
async function ensureBootstrapAdmin(env2) {
  const row = await env2.DB.prepare("SELECT COUNT(*) AS count FROM users").first();
  if (Number(row?.count || 0) > 0) return;
  const username = (env2.INITIAL_ADMIN_USERNAME || "admin").trim();
  const password = (env2.INITIAL_ADMIN_PASSWORD || "ChangeMe123!").trim();
  const { saltHex, digestHex } = await passwordHash(password);
  await env2.DB.prepare(`
    INSERT INTO users (id, username, display_name, role, project_ids_json, active, salt, password_hash, must_change_password, created_at)
    VALUES (?1, ?2, ?3, 'admin', '[]', 1, ?4, ?5, 1, ?6)
  `).bind(`user-${crypto.randomUUID().replaceAll("-", "")}`, username, "Administrator", saltHex, digestHex, (/* @__PURE__ */ new Date()).toISOString()).run();
  console.log("Bootstrap admin created. Set INITIAL_ADMIN_PASSWORD secret for production.");
}
__name(ensureBootstrapAdmin, "ensureBootstrapAdmin");
__name2(ensureBootstrapAdmin, "ensureBootstrapAdmin");
async function handleLogin(request, env2) {
  const payload = await readJsonBody(request);
  const username = String(payload.username || "").trim().toLowerCase();
  const password = String(payload.password || "");
  const row = await env2.DB.prepare(`
    SELECT id, username, display_name, role, project_ids_json, active, salt, password_hash, must_change_password
    FROM users
    WHERE lower(username) = ?1
    LIMIT 1
  `).bind(username).first();
  const user = rowToUser(row);
  if (!user || !user.active) {
    return json({ error: "Benutzername oder Passwort ist falsch" }, 401);
  }
  const ok = await verifyPassword(password, user);
  if (!ok) {
    return json({ error: "Benutzername oder Passwort ist falsch" }, 401);
  }
  const token = randomToken(32);
  const expiresAt = new Date(Date.now() + 12 * 60 * 60 * 1e3).toISOString();
  await env2.DB.prepare("INSERT INTO sessions (token, user_id, expires_at) VALUES (?1, ?2, ?3)").bind(token, user.id, expiresAt).run();
  const cookieSecure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return json(
    { user: publicUser(user) },
    200,
    {
      "Set-Cookie": `kontur_session=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=43200${cookieSecure}`
    }
  );
}
__name(handleLogin, "handleLogin");
__name2(handleLogin, "handleLogin");
async function handleLogout(request, env2) {
  const token = sessionToken(request);
  if (token) {
    await env2.DB.prepare("DELETE FROM sessions WHERE token = ?1").bind(token).run();
  }
  const cookieSecure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return json(
    { loggedOut: true },
    200,
    { "Set-Cookie": `kontur_session=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0${cookieSecure}` }
  );
}
__name(handleLogout, "handleLogout");
__name2(handleLogout, "handleLogout");
async function listUsers(env2) {
  const result = await env2.DB.prepare(`
    SELECT id, username, display_name, role, project_ids_json, active, salt, password_hash, must_change_password
    FROM users
    ORDER BY username
  `).all();
  return (result.results || []).map(rowToUser);
}
__name(listUsers, "listUsers");
__name2(listUsers, "listUsers");
async function handleCreateUser(request, env2) {
  const payload = await readJsonBody(request);
  const username = String(payload.username || "").trim();
  if (username.length < 3) throw new Error("Benutzername ist ungueltig oder bereits vergeben");
  const exists = await env2.DB.prepare("SELECT 1 FROM users WHERE lower(username) = ?1 LIMIT 1").bind(username.toLowerCase()).first();
  if (exists) throw new Error("Benutzername ist ungueltig oder bereits vergeben");
  const password = String(payload.password || "");
  if (password.length < 8) throw new Error("Das Passwort muss mindestens 8 Zeichen lang sein");
  const role = String(payload.role || "viewer");
  if (!ROLES.has(role)) throw new Error("Ungueltige Rolle");
  const { saltHex, digestHex } = await passwordHash(password);
  const user = {
    id: `user-${crypto.randomUUID().replaceAll("-", "")}`,
    username,
    displayName: String(payload.displayName || username).trim() || username,
    role,
    projectIds: sanitizeProjectIds(payload.projectIds),
    active: true,
    salt: saltHex,
    passwordHash: digestHex,
    mustChangePassword: false
  };
  await env2.DB.prepare(`
    INSERT INTO users (id, username, display_name, role, project_ids_json, active, salt, password_hash, must_change_password, created_at)
    VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10)
  `).bind(
    user.id,
    user.username,
    user.displayName,
    user.role,
    JSON.stringify(user.projectIds),
    user.active ? 1 : 0,
    user.salt,
    user.passwordHash,
    user.mustChangePassword ? 1 : 0,
    (/* @__PURE__ */ new Date()).toISOString()
  ).run();
  return json({ user: publicUser(user) }, 201);
}
__name(handleCreateUser, "handleCreateUser");
__name2(handleCreateUser, "handleCreateUser");
async function handleUpdateUser(request, env2, userId, actingUser) {
  const payload = await readJsonBody(request);
  const existingRow = await env2.DB.prepare(`
    SELECT id, username, display_name, role, project_ids_json, active, salt, password_hash, must_change_password
    FROM users
    WHERE id = ?1
  `).bind(userId).first();
  if (!existingRow) return new Response("Not Found", { status: 404 });
  const user = rowToUser(existingRow);
  const role = payload.role ? String(payload.role) : user.role;
  if (!ROLES.has(role)) throw new Error("Ungueltige Rolle");
  const active = typeof payload.active === "boolean" ? payload.active : user.active;
  if (user.id === actingUser.id && (role !== "admin" || !active)) {
    throw new Error("Die eigene Administratorrolle kann nicht deaktiviert werden");
  }
  const displayName = String(payload.displayName || user.displayName).trim() || user.displayName;
  const projectIds = payload.projectIds ? sanitizeProjectIds(payload.projectIds) : user.projectIds;
  let salt = user.salt;
  let passwordHash2 = user.passwordHash;
  let mustChangePassword = user.mustChangePassword;
  const password = String(payload.password || "");
  if (password) {
    if (password.length < 8) throw new Error("Das Passwort muss mindestens 8 Zeichen lang sein");
    const hashed = await passwordHashFn(password);
    salt = hashed.saltHex;
    passwordHash2 = hashed.digestHex;
    mustChangePassword = false;
  }
  await env2.DB.prepare(`
    UPDATE users
    SET display_name = ?2,
        role = ?3,
        project_ids_json = ?4,
        active = ?5,
        salt = ?6,
        password_hash = ?7,
        must_change_password = ?8
    WHERE id = ?1
  `).bind(
    user.id,
    displayName,
    role,
    JSON.stringify(projectIds),
    active ? 1 : 0,
    salt,
    passwordHash2,
    mustChangePassword ? 1 : 0
  ).run();
  return json({
    user: {
      id: user.id,
      username: user.username,
      displayName,
      role,
      projectIds,
      active,
      mustChangePassword
    }
  });
}
__name(handleUpdateUser, "handleUpdateUser");
__name2(handleUpdateUser, "handleUpdateUser");
async function handleSaveData(request, env2, user) {
  const clientRevision = request.headers.get("If-Match-Revision") || "";
  const current = await readAppState(env2);
  if (clientRevision && clientRevision !== current.revision) {
    return json({
      saved: false,
      error: "SYNC_CONFLICT",
      data: filterData(current.data, user),
      revision: current.revision
    }, 409);
  }
  const incoming = await readJsonBody(request);
  validateData(incoming);
  const existing = current.data;
  const merged = mergeData(existing, incoming, user);
  materializeRecurringBookings(merged);
  const revision = await saveAppData(env2, merged);
  return json({ saved: true, revision });
}
__name(handleSaveData, "handleSaveData");
__name2(handleSaveData, "handleSaveData");
async function handleCreateUpload(request, env2, user) {
  if (!env2.UPLOADS) throw new Error("UPLOADS binding fehlt (R2)");
  const contentType = String(request.headers.get("Content-Type") || "").split(";", 1)[0].toLowerCase();
  const extension = ALLOWED_UPLOAD_TYPES[contentType];
  if (!extension) throw new Error("Dieser Dateityp wird nicht unterstuetzt");
  const originalName = decodeURIComponent(request.headers.get("X-File-Name") || "document").slice(0, 255);
  const bytes = await request.arrayBuffer();
  if (bytes.byteLength <= 0 || bytes.byteLength > MAX_UPLOAD_SIZE) {
    throw new Error("Die Datei ist leer oder groesser als 20 MB");
  }
  const maxStorageBytes = Number(env2.R2_MAX_STORAGE_BYTES || 10 * 1024 * 1024 * 1024);
  const usageRow = await env2.DB.prepare("SELECT COALESCE(SUM(size), 0) AS total_size FROM upload_meta").first();
  const currentStorage = Number(usageRow?.total_size || 0);
  if (currentStorage + bytes.byteLength > maxStorageBytes) {
    const maxGb = (maxStorageBytes / (1024 * 1024 * 1024)).toFixed(1);
    throw new Error(`Upload-Limit erreicht (${maxGb} GB). Bitte alte Dateien entfernen.`);
  }
  const uploadId = crypto.randomUUID().replaceAll("-", "");
  const filename = `${uploadId}${extension}`;
  const createdAt = (/* @__PURE__ */ new Date()).toISOString();
  await env2.UPLOADS.put(filename, bytes, {
    httpMetadata: { contentType },
    customMetadata: {
      originalName,
      ownerUserId: user.id,
      createdAt
    }
  });
  await env2.DB.prepare(`
    INSERT INTO upload_meta (filename, owner_user_id, content_type, original_name, size, created_at)
    VALUES (?1, ?2, ?3, ?4, ?5, ?6)
  `).bind(filename, user.id, contentType, originalName, bytes.byteLength, createdAt).run();
  return json(
    {
      id: uploadId,
      filename,
      name: originalName,
      type: contentType,
      size: bytes.byteLength,
      url: `/api/uploads/${filename}`
    },
    201
  );
}
__name(handleCreateUpload, "handleCreateUpload");
__name2(handleCreateUpload, "handleCreateUpload");
async function handleGetUpload(env2, user, filename) {
  if (!isSafeFilename(filename)) return new Response("Not Found", { status: 404 });
  if (!env2.UPLOADS) throw new Error("UPLOADS binding fehlt (R2)");
  const allowed = await canAccessUpload(env2, filename, user, true);
  if (!allowed) return json({ error: "Kein Zugriff auf diese Datei" }, 403);
  const object = await env2.UPLOADS.get(filename);
  if (!object) return new Response("Not Found", { status: 404 });
  const meta = await env2.DB.prepare("SELECT content_type FROM upload_meta WHERE filename = ?1").bind(filename).first();
  const contentType = meta?.content_type || object.httpMetadata?.contentType || "application/octet-stream";
  return new Response(object.body, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Content-Disposition": `inline; filename="${filename}"`,
      "Cache-Control": "private, max-age=3600"
    }
  });
}
__name(handleGetUpload, "handleGetUpload");
__name2(handleGetUpload, "handleGetUpload");
async function handleDeleteUpload(env2, user, filename) {
  if (!isSafeFilename(filename)) return new Response("Not Found", { status: 404 });
  if (!env2.UPLOADS) throw new Error("UPLOADS binding fehlt (R2)");
  const allowed = await canAccessUpload(env2, filename, user, true);
  if (!allowed) return json({ error: "Kein Zugriff auf diese Datei" }, 403);
  await env2.UPLOADS.delete(filename);
  await env2.DB.prepare("DELETE FROM upload_meta WHERE filename = ?1").bind(filename).run();
  return json({ deleted: true });
}
__name(handleDeleteUpload, "handleDeleteUpload");
__name2(handleDeleteUpload, "handleDeleteUpload");
async function canAccessUpload(env2, filename, user, allowPending) {
  if (user.role === "admin") return true;
  if (allowPending) {
    const owner = await env2.DB.prepare("SELECT owner_user_id FROM upload_meta WHERE filename = ?1").bind(filename).first();
    if (owner?.owner_user_id === user.id) return true;
  }
  const visible = filterData(await appData(env2), user);
  const url = `/api/uploads/${filename}`;
  const itemUrls = (visible.items || []).flatMap((item) => [
    ...(item.files || []).map((file) => file?.url),
    ...(item.documents || []).flatMap((document) => (document.files || []).map((file) => file?.url))
  ]);
  const invoiceUrls = (visible.investments || []).flatMap(
    (investment) => (investment.documents || []).flatMap((document) => (document.files || []).map((file) => file?.url))
  );
  const offerUrls = (visible.offers || []).flatMap((offer) => (offer.files || []).map((file) => file?.url));
  return [...itemUrls, ...invoiceUrls, ...offerUrls].includes(url);
}
__name(canAccessUpload, "canAccessUpload");
__name2(canAccessUpload, "canAccessUpload");
async function requireAuth(request, env2, roles = null) {
  const token = sessionToken(request);
  if (!token) return null;
  const now = (/* @__PURE__ */ new Date()).toISOString();
  await env2.DB.prepare("DELETE FROM sessions WHERE expires_at < ?1").bind(now).run();
  const row = await env2.DB.prepare(`
    SELECT u.id, u.username, u.display_name, u.role, u.project_ids_json, u.active, u.salt, u.password_hash, u.must_change_password
    FROM sessions s
    JOIN users u ON u.id = s.user_id
    WHERE s.token = ?1 AND s.expires_at >= ?2
    LIMIT 1
  `).bind(token, now).first();
  const user = rowToUser(row);
  if (!user || !user.active) return null;
  if (roles && !roles.has(user.role)) return null;
  return user;
}
__name(requireAuth, "requireAuth");
__name2(requireAuth, "requireAuth");
function sessionToken(request) {
  const raw = request.headers.get("Cookie") || "";
  for (const part of raw.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === "kontur_session") return rest.join("=");
  }
  return null;
}
__name(sessionToken, "sessionToken");
__name2(sessionToken, "sessionToken");
function publicUser(user) {
  return {
    id: user.id,
    username: user.username,
    displayName: user.displayName,
    role: user.role,
    projectIds: user.projectIds,
    active: user.active,
    mustChangePassword: user.mustChangePassword
  };
}
__name(publicUser, "publicUser");
__name2(publicUser, "publicUser");
function rowToUser(row) {
  if (!row) return null;
  return {
    id: row.id,
    username: row.username,
    displayName: row.display_name,
    role: row.role,
    projectIds: parseProjectIds(row.project_ids_json),
    active: Boolean(row.active),
    salt: row.salt,
    passwordHash: row.password_hash,
    mustChangePassword: Boolean(row.must_change_password)
  };
}
__name(rowToUser, "rowToUser");
__name2(rowToUser, "rowToUser");
function parseProjectIds(raw) {
  try {
    const parsed = JSON.parse(raw || "[]");
    return Array.isArray(parsed) ? parsed.filter((entry) => typeof entry === "string") : [];
  } catch {
    return [];
  }
}
__name(parseProjectIds, "parseProjectIds");
__name2(parseProjectIds, "parseProjectIds");
function sanitizeProjectIds(value) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((entry) => typeof entry === "string" && entry.trim()).map((entry) => entry.trim()))];
}
__name(sanitizeProjectIds, "sanitizeProjectIds");
__name2(sanitizeProjectIds, "sanitizeProjectIds");
async function appData(env2) {
  return (await readAppState(env2)).data;
}
__name(appData, "appData");
__name2(appData, "appData");
async function readAppState(env2) {
  const row = await env2.DB.prepare("SELECT data_json, updated_at FROM app_state WHERE id = 1").first();
  if (!row) {
    const empty = {
      projects: [],
      budgets: [],
      investments: [],
      items: [],
      accounts: [],
      bookings: [],
      offers: [],
      todos: []
    };
    const revision2 = await saveAppData(env2, empty);
    return { data: empty, revision: revision2 };
  }
  const data = JSON.parse(row.data_json);
  let revision = String(row.updated_at || "");
  const changed = normalizeData(data) || materializeRecurringBookings(data);
  if (changed) {
    revision = await saveAppData(env2, data);
  }
  return { data, revision };
}
__name(readAppState, "readAppState");
__name2(readAppState, "readAppState");
async function saveAppData(env2, data) {
  const revision = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;
  await env2.DB.prepare(`
    INSERT INTO app_state (id, data_json, updated_at)
    VALUES (1, ?1, ?2)
    ON CONFLICT(id) DO UPDATE SET data_json = excluded.data_json, updated_at = excluded.updated_at
  `).bind(JSON.stringify(data), revision).run();
  return revision;
}
__name(saveAppData, "saveAppData");
__name2(saveAppData, "saveAppData");
function normalizeData(data) {
  let changed = false;
  for (const collection of COLLECTIONS) {
    if (!Array.isArray(data[collection])) {
      data[collection] = [];
      changed = true;
    }
  }
  return changed;
}
__name(normalizeData, "normalizeData");
__name2(normalizeData, "normalizeData");
function allowedProjectIds(user, data) {
  if (user.role === "admin") {
    return new Set((data.projects || []).map((project) => project.id));
  }
  return new Set(user.projectIds || []);
}
__name(allowedProjectIds, "allowedProjectIds");
__name2(allowedProjectIds, "allowedProjectIds");
function filterData(data, user) {
  const allowed = allowedProjectIds(user, data);
  const result = {};
  for (const [key, value] of Object.entries(data)) {
    if (!COLLECTIONS.includes(key)) result[key] = value;
  }
  result.projects = (data.projects || []).filter((entry) => allowed.has(entry.id));
  for (const collection of COLLECTIONS.slice(1)) {
    result[collection] = (data[collection] || []).filter((entry) => allowed.has(entry.projectId));
  }
  return result;
}
__name(filterData, "filterData");
__name2(filterData, "filterData");
function mergeData(existing, incoming, user) {
  if (user.role === "admin") return incoming;
  const allowed = allowedProjectIds(user, existing);
  const merged = { ...existing };
  merged.projects = (existing.projects || []).filter((entry) => !allowed.has(entry.id));
  merged.projects.push(...(incoming.projects || []).filter((entry) => allowed.has(entry.id)));
  for (const collection of COLLECTIONS.slice(1)) {
    merged[collection] = (existing[collection] || []).filter((entry) => !allowed.has(entry.projectId));
    merged[collection].push(...(incoming[collection] || []).filter((entry) => allowed.has(entry.projectId)));
  }
  return merged;
}
__name(mergeData, "mergeData");
__name2(mergeData, "mergeData");
function validateData(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Der App-Zustand muss ein JSON-Objekt sein");
  }
  for (const key of COLLECTIONS) {
    if (!Array.isArray(data[key])) {
      throw new Error(`'${key}' muss eine Liste sein`);
    }
  }
}
__name(validateData, "validateData");
__name2(validateData, "validateData");
function materializeRecurringBookings(data) {
  const existingIds = new Set((data.bookings || []).map((booking) => booking?.id));
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  let changed = false;
  for (const account of data.accounts || []) {
    for (const rule of account.recurringRules || []) {
      if (!rule?.active && rule?.active !== void 0) continue;
      if (!rule?.startDate || !rule?.amount) continue;
      const interval = { monthly: 1, quarterly: 3, yearly: 12 }[rule.frequency] || 1;
      let occurrence = rule.startDate;
      let generated = 0;
      while (occurrence <= today && (!rule.endDate || occurrence <= rule.endDate) && generated < 1e3) {
        const bookingId = `recurring-${rule.id}-${occurrence}`;
        if (!existingIds.has(bookingId)) {
          data.bookings.push({
            id: bookingId,
            projectId: account.projectId,
            accountId: account.id,
            type: rule.type || "deposit",
            amount: Number(rule.amount),
            date: occurrence,
            description: rule.description || "",
            invoiceId: null,
            recurringRuleId: rule.id,
            createdAt: `${occurrence}T00:00:00.000Z`
          });
          existingIds.add(bookingId);
          changed = true;
        }
        occurrence = addMonths(occurrence, interval);
        generated += 1;
      }
    }
  }
  return changed;
}
__name(materializeRecurringBookings, "materializeRecurringBookings");
__name2(materializeRecurringBookings, "materializeRecurringBookings");
function addMonths(dateValue, months) {
  const [yearRaw, monthRaw, dayRaw] = String(dateValue).split("-").map(Number);
  const monthIndex = monthRaw - 1 + months;
  const targetYear = yearRaw + Math.floor(monthIndex / 12);
  const targetMonth = (monthIndex % 12 + 12) % 12;
  const lastDay = new Date(Date.UTC(targetYear, targetMonth + 1, 0)).getUTCDate();
  const day = Math.min(dayRaw, lastDay);
  const monthOut = String(targetMonth + 1).padStart(2, "0");
  const dayOut = String(day).padStart(2, "0");
  return `${targetYear}-${monthOut}-${dayOut}`;
}
__name(addMonths, "addMonths");
__name2(addMonths, "addMonths");
async function readJsonBody(request) {
  const payload = await request.json();
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw new Error("JSON-Objekt erwartet");
  }
  return payload;
}
__name(readJsonBody, "readJsonBody");
__name2(readJsonBody, "readJsonBody");
function isSafeFilename(filename) {
  if (!filename || filename.includes("/") || filename.includes("\\")) return false;
  return /^[a-zA-Z0-9._-]+$/.test(filename);
}
__name(isSafeFilename, "isSafeFilename");
__name2(isSafeFilename, "isSafeFilename");
function randomToken(bytesLength) {
  const bytes = new Uint8Array(bytesLength);
  crypto.getRandomValues(bytes);
  return toBase64Url(bytes);
}
__name(randomToken, "randomToken");
__name2(randomToken, "randomToken");
function toBase64Url(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
__name(toBase64Url, "toBase64Url");
__name2(toBase64Url, "toBase64Url");
async function verifyPassword(password, user) {
  const hashed = await passwordHashFn(password, user.salt);
  return timingSafeEqual(hashed.digestHex, user.passwordHash);
}
__name(verifyPassword, "verifyPassword");
__name2(verifyPassword, "verifyPassword");
async function passwordHashFn(password, saltHex = null) {
  return passwordHash(password, saltHex);
}
__name(passwordHashFn, "passwordHashFn");
__name2(passwordHashFn, "passwordHashFn");
async function passwordHash(password, saltHex = null) {
  const salt = saltHex ? hexToBytes(saltHex) : randomBytes(16);
  const keyMaterial = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt,
      iterations: 3e5,
      hash: "SHA-256"
    },
    keyMaterial,
    256
  );
  return {
    saltHex: bytesToHex(new Uint8Array(salt)),
    digestHex: bytesToHex(new Uint8Array(bits))
  };
}
__name(passwordHash, "passwordHash");
__name2(passwordHash, "passwordHash");
function timingSafeEqual(a, b) {
  const aBytes = new TextEncoder().encode(String(a));
  const bBytes = new TextEncoder().encode(String(b));
  if (aBytes.length !== bBytes.length) return false;
  let out = 0;
  for (let i = 0; i < aBytes.length; i += 1) out |= aBytes[i] ^ bBytes[i];
  return out === 0;
}
__name(timingSafeEqual, "timingSafeEqual");
__name2(timingSafeEqual, "timingSafeEqual");
function randomBytes(length) {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return bytes;
}
__name(randomBytes, "randomBytes");
__name2(randomBytes, "randomBytes");
function bytesToHex(bytes) {
  return [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}
__name(bytesToHex, "bytesToHex");
__name2(bytesToHex, "bytesToHex");
function hexToBytes(hex) {
  const clean = String(hex || "").trim();
  if (clean.length % 2 !== 0) throw new Error("Ungueltiger Salt-Wert");
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < clean.length; i += 2) {
    out[i / 2] = Number.parseInt(clean.slice(i, i + 2), 16);
  }
  return out;
}
__name(hexToBytes, "hexToBytes");
__name2(hexToBytes, "hexToBytes");
function json(payload, status = 200, headers = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...headers
    }
  });
}
__name(json, "json");
__name2(json, "json");
function onRequest2() {
  return new Response("Not Found", { status: 404 });
}
__name(onRequest2, "onRequest2");
__name2(onRequest2, "onRequest");
function onRequest3() {
  return new Response("Not Found", { status: 404 });
}
__name(onRequest3, "onRequest3");
__name2(onRequest3, "onRequest");
var routes = [
  {
    routePath: "/api/:route*",
    mountPath: "/api",
    method: "",
    middlewares: [],
    modules: [onRequest]
  },
  {
    routePath: "/data/:path*",
    mountPath: "/data",
    method: "",
    middlewares: [],
    modules: [onRequest2]
  },
  {
    routePath: "/data",
    mountPath: "/data",
    method: "",
    middlewares: [],
    modules: [onRequest3]
  }
];
function lexer(str) {
  var tokens = [];
  var i = 0;
  while (i < str.length) {
    var char = str[i];
    if (char === "*" || char === "+" || char === "?") {
      tokens.push({ type: "MODIFIER", index: i, value: str[i++] });
      continue;
    }
    if (char === "\\") {
      tokens.push({ type: "ESCAPED_CHAR", index: i++, value: str[i++] });
      continue;
    }
    if (char === "{") {
      tokens.push({ type: "OPEN", index: i, value: str[i++] });
      continue;
    }
    if (char === "}") {
      tokens.push({ type: "CLOSE", index: i, value: str[i++] });
      continue;
    }
    if (char === ":") {
      var name = "";
      var j = i + 1;
      while (j < str.length) {
        var code = str.charCodeAt(j);
        if (
          // `0-9`
          code >= 48 && code <= 57 || // `A-Z`
          code >= 65 && code <= 90 || // `a-z`
          code >= 97 && code <= 122 || // `_`
          code === 95
        ) {
          name += str[j++];
          continue;
        }
        break;
      }
      if (!name)
        throw new TypeError("Missing parameter name at ".concat(i));
      tokens.push({ type: "NAME", index: i, value: name });
      i = j;
      continue;
    }
    if (char === "(") {
      var count3 = 1;
      var pattern = "";
      var j = i + 1;
      if (str[j] === "?") {
        throw new TypeError('Pattern cannot start with "?" at '.concat(j));
      }
      while (j < str.length) {
        if (str[j] === "\\") {
          pattern += str[j++] + str[j++];
          continue;
        }
        if (str[j] === ")") {
          count3--;
          if (count3 === 0) {
            j++;
            break;
          }
        } else if (str[j] === "(") {
          count3++;
          if (str[j + 1] !== "?") {
            throw new TypeError("Capturing groups are not allowed at ".concat(j));
          }
        }
        pattern += str[j++];
      }
      if (count3)
        throw new TypeError("Unbalanced pattern at ".concat(i));
      if (!pattern)
        throw new TypeError("Missing pattern at ".concat(i));
      tokens.push({ type: "PATTERN", index: i, value: pattern });
      i = j;
      continue;
    }
    tokens.push({ type: "CHAR", index: i, value: str[i++] });
  }
  tokens.push({ type: "END", index: i, value: "" });
  return tokens;
}
__name(lexer, "lexer");
__name2(lexer, "lexer");
function parse(str, options) {
  if (options === void 0) {
    options = {};
  }
  var tokens = lexer(str);
  var _a = options.prefixes, prefixes = _a === void 0 ? "./" : _a, _b = options.delimiter, delimiter = _b === void 0 ? "/#?" : _b;
  var result = [];
  var key = 0;
  var i = 0;
  var path = "";
  var tryConsume = /* @__PURE__ */ __name2(function(type) {
    if (i < tokens.length && tokens[i].type === type)
      return tokens[i++].value;
  }, "tryConsume");
  var mustConsume = /* @__PURE__ */ __name2(function(type) {
    var value2 = tryConsume(type);
    if (value2 !== void 0)
      return value2;
    var _a2 = tokens[i], nextType = _a2.type, index = _a2.index;
    throw new TypeError("Unexpected ".concat(nextType, " at ").concat(index, ", expected ").concat(type));
  }, "mustConsume");
  var consumeText = /* @__PURE__ */ __name2(function() {
    var result2 = "";
    var value2;
    while (value2 = tryConsume("CHAR") || tryConsume("ESCAPED_CHAR")) {
      result2 += value2;
    }
    return result2;
  }, "consumeText");
  var isSafe = /* @__PURE__ */ __name2(function(value2) {
    for (var _i = 0, delimiter_1 = delimiter; _i < delimiter_1.length; _i++) {
      var char2 = delimiter_1[_i];
      if (value2.indexOf(char2) > -1)
        return true;
    }
    return false;
  }, "isSafe");
  var safePattern = /* @__PURE__ */ __name2(function(prefix2) {
    var prev = result[result.length - 1];
    var prevText = prefix2 || (prev && typeof prev === "string" ? prev : "");
    if (prev && !prevText) {
      throw new TypeError('Must have text between two parameters, missing text after "'.concat(prev.name, '"'));
    }
    if (!prevText || isSafe(prevText))
      return "[^".concat(escapeString(delimiter), "]+?");
    return "(?:(?!".concat(escapeString(prevText), ")[^").concat(escapeString(delimiter), "])+?");
  }, "safePattern");
  while (i < tokens.length) {
    var char = tryConsume("CHAR");
    var name = tryConsume("NAME");
    var pattern = tryConsume("PATTERN");
    if (name || pattern) {
      var prefix = char || "";
      if (prefixes.indexOf(prefix) === -1) {
        path += prefix;
        prefix = "";
      }
      if (path) {
        result.push(path);
        path = "";
      }
      result.push({
        name: name || key++,
        prefix,
        suffix: "",
        pattern: pattern || safePattern(prefix),
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    var value = char || tryConsume("ESCAPED_CHAR");
    if (value) {
      path += value;
      continue;
    }
    if (path) {
      result.push(path);
      path = "";
    }
    var open = tryConsume("OPEN");
    if (open) {
      var prefix = consumeText();
      var name_1 = tryConsume("NAME") || "";
      var pattern_1 = tryConsume("PATTERN") || "";
      var suffix = consumeText();
      mustConsume("CLOSE");
      result.push({
        name: name_1 || (pattern_1 ? key++ : ""),
        pattern: name_1 && !pattern_1 ? safePattern(prefix) : pattern_1,
        prefix,
        suffix,
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    mustConsume("END");
  }
  return result;
}
__name(parse, "parse");
__name2(parse, "parse");
function match(str, options) {
  var keys = [];
  var re = pathToRegexp(str, keys, options);
  return regexpToFunction(re, keys, options);
}
__name(match, "match");
__name2(match, "match");
function regexpToFunction(re, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.decode, decode = _a === void 0 ? function(x) {
    return x;
  } : _a;
  return function(pathname) {
    var m = re.exec(pathname);
    if (!m)
      return false;
    var path = m[0], index = m.index;
    var params = /* @__PURE__ */ Object.create(null);
    var _loop_1 = /* @__PURE__ */ __name2(function(i2) {
      if (m[i2] === void 0)
        return "continue";
      var key = keys[i2 - 1];
      if (key.modifier === "*" || key.modifier === "+") {
        params[key.name] = m[i2].split(key.prefix + key.suffix).map(function(value) {
          return decode(value, key);
        });
      } else {
        params[key.name] = decode(m[i2], key);
      }
    }, "_loop_1");
    for (var i = 1; i < m.length; i++) {
      _loop_1(i);
    }
    return { path, index, params };
  };
}
__name(regexpToFunction, "regexpToFunction");
__name2(regexpToFunction, "regexpToFunction");
function escapeString(str) {
  return str.replace(/([.+*?=^!:${}()[\]|/\\])/g, "\\$1");
}
__name(escapeString, "escapeString");
__name2(escapeString, "escapeString");
function flags(options) {
  return options && options.sensitive ? "" : "i";
}
__name(flags, "flags");
__name2(flags, "flags");
function regexpToRegexp(path, keys) {
  if (!keys)
    return path;
  var groupsRegex = /\((?:\?<(.*?)>)?(?!\?)/g;
  var index = 0;
  var execResult = groupsRegex.exec(path.source);
  while (execResult) {
    keys.push({
      // Use parenthesized substring match if available, index otherwise
      name: execResult[1] || index++,
      prefix: "",
      suffix: "",
      modifier: "",
      pattern: ""
    });
    execResult = groupsRegex.exec(path.source);
  }
  return path;
}
__name(regexpToRegexp, "regexpToRegexp");
__name2(regexpToRegexp, "regexpToRegexp");
function arrayToRegexp(paths, keys, options) {
  var parts = paths.map(function(path) {
    return pathToRegexp(path, keys, options).source;
  });
  return new RegExp("(?:".concat(parts.join("|"), ")"), flags(options));
}
__name(arrayToRegexp, "arrayToRegexp");
__name2(arrayToRegexp, "arrayToRegexp");
function stringToRegexp(path, keys, options) {
  return tokensToRegexp(parse(path, options), keys, options);
}
__name(stringToRegexp, "stringToRegexp");
__name2(stringToRegexp, "stringToRegexp");
function tokensToRegexp(tokens, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.strict, strict = _a === void 0 ? false : _a, _b = options.start, start = _b === void 0 ? true : _b, _c = options.end, end = _c === void 0 ? true : _c, _d = options.encode, encode = _d === void 0 ? function(x) {
    return x;
  } : _d, _e = options.delimiter, delimiter = _e === void 0 ? "/#?" : _e, _f = options.endsWith, endsWith = _f === void 0 ? "" : _f;
  var endsWithRe = "[".concat(escapeString(endsWith), "]|$");
  var delimiterRe = "[".concat(escapeString(delimiter), "]");
  var route = start ? "^" : "";
  for (var _i = 0, tokens_1 = tokens; _i < tokens_1.length; _i++) {
    var token = tokens_1[_i];
    if (typeof token === "string") {
      route += escapeString(encode(token));
    } else {
      var prefix = escapeString(encode(token.prefix));
      var suffix = escapeString(encode(token.suffix));
      if (token.pattern) {
        if (keys)
          keys.push(token);
        if (prefix || suffix) {
          if (token.modifier === "+" || token.modifier === "*") {
            var mod = token.modifier === "*" ? "?" : "";
            route += "(?:".concat(prefix, "((?:").concat(token.pattern, ")(?:").concat(suffix).concat(prefix, "(?:").concat(token.pattern, "))*)").concat(suffix, ")").concat(mod);
          } else {
            route += "(?:".concat(prefix, "(").concat(token.pattern, ")").concat(suffix, ")").concat(token.modifier);
          }
        } else {
          if (token.modifier === "+" || token.modifier === "*") {
            throw new TypeError('Can not repeat "'.concat(token.name, '" without a prefix and suffix'));
          }
          route += "(".concat(token.pattern, ")").concat(token.modifier);
        }
      } else {
        route += "(?:".concat(prefix).concat(suffix, ")").concat(token.modifier);
      }
    }
  }
  if (end) {
    if (!strict)
      route += "".concat(delimiterRe, "?");
    route += !options.endsWith ? "$" : "(?=".concat(endsWithRe, ")");
  } else {
    var endToken = tokens[tokens.length - 1];
    var isEndDelimited = typeof endToken === "string" ? delimiterRe.indexOf(endToken[endToken.length - 1]) > -1 : endToken === void 0;
    if (!strict) {
      route += "(?:".concat(delimiterRe, "(?=").concat(endsWithRe, "))?");
    }
    if (!isEndDelimited) {
      route += "(?=".concat(delimiterRe, "|").concat(endsWithRe, ")");
    }
  }
  return new RegExp(route, flags(options));
}
__name(tokensToRegexp, "tokensToRegexp");
__name2(tokensToRegexp, "tokensToRegexp");
function pathToRegexp(path, keys, options) {
  if (path instanceof RegExp)
    return regexpToRegexp(path, keys);
  if (Array.isArray(path))
    return arrayToRegexp(path, keys, options);
  return stringToRegexp(path, keys, options);
}
__name(pathToRegexp, "pathToRegexp");
__name2(pathToRegexp, "pathToRegexp");
var escapeRegex = /[.+?^${}()|[\]\\]/g;
function* executeRequest(request) {
  const requestPath = new URL(request.url).pathname;
  for (const route of [...routes].reverse()) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath);
    const mountMatchResult = mountMatcher(requestPath);
    if (matchResult && mountMatchResult) {
      for (const handler of route.middlewares.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path: mountMatchResult.path
        };
      }
    }
  }
  for (const route of routes) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: true
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath);
    const mountMatchResult = mountMatcher(requestPath);
    if (matchResult && mountMatchResult && route.modules.length) {
      for (const handler of route.modules.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path: matchResult.path
        };
      }
      break;
    }
  }
}
__name(executeRequest, "executeRequest");
__name2(executeRequest, "executeRequest");
var pages_template_worker_default = {
  async fetch(originalRequest, env2, workerContext) {
    let request = originalRequest;
    const handlerIterator = executeRequest(request);
    let data = {};
    let isFailOpen = false;
    const next = /* @__PURE__ */ __name2(async (input, init) => {
      if (input !== void 0) {
        let url = input;
        if (typeof input === "string") {
          url = new URL(input, request.url).toString();
        }
        request = new Request(url, init);
      }
      const result = handlerIterator.next();
      if (result.done === false) {
        const { handler, params, path } = result.value;
        const context2 = {
          request: new Request(request.clone()),
          functionPath: path,
          next,
          params,
          get data() {
            return data;
          },
          set data(value) {
            if (typeof value !== "object" || value === null) {
              throw new Error("context.data must be an object");
            }
            data = value;
          },
          env: env2,
          waitUntil: workerContext.waitUntil.bind(workerContext),
          passThroughOnException: /* @__PURE__ */ __name2(() => {
            isFailOpen = true;
          }, "passThroughOnException")
        };
        const response = await handler(context2);
        if (!(response instanceof Response)) {
          throw new Error("Your Pages function should return a Response");
        }
        return cloneResponse(response);
      } else if ("ASSETS") {
        const response = await env2["ASSETS"].fetch(request);
        return cloneResponse(response);
      } else {
        const response = await fetch(request);
        return cloneResponse(response);
      }
    }, "next");
    try {
      return await next();
    } catch (error3) {
      if (isFailOpen) {
        const response = await env2["ASSETS"].fetch(request);
        return cloneResponse(response);
      }
      throw error3;
    }
  }
};
var cloneResponse = /* @__PURE__ */ __name2((response) => (
  // https://fetch.spec.whatwg.org/#null-body-status
  new Response(
    [101, 204, 205, 304].includes(response.status) ? null : response.body,
    response
  )
), "cloneResponse");
var drainBody = /* @__PURE__ */ __name2(async (request, env2, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env2);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
__name2(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name2(async (request, env2, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env2);
  } catch (e) {
    const error3 = reduceError(e);
    const body = JSON.stringify(error3);
    const headers = {
      "Content-Type": "application/json",
      "MF-Experimental-Error-Stack": "true"
    };
    const encoded = encodeURIComponent(body);
    if (encoded.length <= 8192) {
      headers["MF-Experimental-Error-Stack-Payload"] = encoded;
    }
    return new Response(body, { status: 500, headers });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = pages_template_worker_default;
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
__name2(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env2, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env2, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
__name2(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env2, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env2, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");
__name2(__facade_invoke__, "__facade_invoke__");
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  static {
    __name(this, "___Facade_ScheduledController__");
  }
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name2(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name2(function(request, env2, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env2, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env2, ctx) {
      const dispatcher = /* @__PURE__ */ __name2(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env2, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env2, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
__name2(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name2((request, env2, ctx) => {
      this.env = env2;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name2((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
__name2(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;

// node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
var drainBody2 = /* @__PURE__ */ __name(async (request, env2, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env2);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default2 = drainBody2;

// node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
function reduceError2(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError2(e.cause)
  };
}
__name(reduceError2, "reduceError");
var jsonError2 = /* @__PURE__ */ __name(async (request, env2, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env2);
  } catch (e) {
    const error3 = reduceError2(e);
    const body = JSON.stringify(error3);
    const headers = {
      "Content-Type": "application/json",
      "MF-Experimental-Error-Stack": "true"
    };
    const encoded = encodeURIComponent(body);
    if (encoded.length <= 8192) {
      headers["MF-Experimental-Error-Stack-Payload"] = encoded;
    }
    return new Response(body, { status: 500, headers });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default2 = jsonError2;

// .wrangler/tmp/bundle-O8EeMI/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__2 = [
  middleware_ensure_req_body_drained_default2,
  middleware_miniflare3_json_error_default2
];
var middleware_insertion_facade_default2 = middleware_loader_entry_default;

// node_modules/wrangler/templates/middleware/common.ts
var __facade_middleware__2 = [];
function __facade_register__2(...args) {
  __facade_middleware__2.push(...args.flat());
}
__name(__facade_register__2, "__facade_register__");
function __facade_invokeChain__2(request, env2, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__2(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env2, ctx, middlewareCtx);
}
__name(__facade_invokeChain__2, "__facade_invokeChain__");
function __facade_invoke__2(request, env2, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__2(request, env2, ctx, dispatch, [
    ...__facade_middleware__2,
    finalMiddleware
  ]);
}
__name(__facade_invoke__2, "__facade_invoke__");

// .wrangler/tmp/bundle-O8EeMI/middleware-loader.entry.ts
var __Facade_ScheduledController__2 = class ___Facade_ScheduledController__2 {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__2)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler2(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__2 === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__2.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__2) {
    __facade_register__2(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env2, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env2, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env2, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__2(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env2, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__2(request, env2, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler2, "wrapExportedHandler");
function wrapWorkerEntrypoint2(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__2 === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__2.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__2) {
    __facade_register__2(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env2, ctx) => {
      this.env = env2;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__2(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__2(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint2, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY2;
if (typeof middleware_insertion_facade_default2 === "object") {
  WRAPPED_ENTRY2 = wrapExportedHandler2(middleware_insertion_facade_default2);
} else if (typeof middleware_insertion_facade_default2 === "function") {
  WRAPPED_ENTRY2 = wrapWorkerEntrypoint2(middleware_insertion_facade_default2);
}
var middleware_loader_entry_default2 = WRAPPED_ENTRY2;
export {
  __INTERNAL_WRANGLER_MIDDLEWARE__2 as __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default2 as default
};
//# sourceMappingURL=functionsWorker-0.5416588474202603.js.map
