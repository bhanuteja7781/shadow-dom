export const ShadowLayer = (() => {
  const originalAttachShadow = Element.prototype.attachShadow;
  let enabled = false;

  function attachShadowWrapper(init) {
    const options = {
      ...init,
      mode: 'open'
    };

    console.log("[ShadowLayer] intercepted:", this.tagName);
    return originalAttachShadow.call(this, options);
  }

  return {
    enable() {
      if (enabled) return;

      Element.prototype.attachShadow = attachShadowWrapper;
      enabled = true;

      console.log("ShadowLayer enabled");
    },

    disable() {
      if (!enabled) return;

      Element.prototype.attachShadow = originalAttachShadow;
      enabled = false;

      console.log("ShadowLayer disabled");
    }
  };
})();
