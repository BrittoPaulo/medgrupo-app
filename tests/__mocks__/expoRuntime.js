// Mock for expo/src/winter/* modules.
// Uses a Proxy so any property access returns a no-op function,
// preventing "X is not a function" errors when expo winter internals are loaded.
const noop = () => {};
const handler = {
  get: (_, key) => {
    if (key === "__esModule") return true;
    if (key === "default") return {};
    return noop;
  },
  set: () => true,
  apply: () => undefined,
};

module.exports = new Proxy(noop, handler);
