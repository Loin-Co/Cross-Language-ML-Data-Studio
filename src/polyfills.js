// Global polyfill for webpack bundles
(function() {
  if (typeof window !== 'undefined') {
    window.global = window;
  }
  if (typeof global === 'undefined') {
    global = window;
  }
})();
