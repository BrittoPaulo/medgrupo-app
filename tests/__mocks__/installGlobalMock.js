// Mock for expo/src/winter/installGlobal
// Exports a no-op installGlobal function to prevent "is not a function" errors
function installGlobal() {}

module.exports = {
  installGlobal,
  __esModule: true,
  default: { installGlobal },
};
