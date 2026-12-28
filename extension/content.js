// Content script: DOM perception only. Never reads sensitive field values.
(() => {
  function pageSnapshot() {
    const text = (document.body?.innerText || "").replace(/\s+/g, " ").slice(0, 6000);
    const fields = [...document.querySelectorAll("input,textarea,select")].map((el) => ({
      type: el.type || el.tagName.toLowerCase(),
      name: el.name || el.id || el.placeholder || "",
      filled: el.type === "password" ? false : Boolean(el.value),
    }));
    const formUnsubmitted = fields.some((f) => f.filled) &&
      document.querySelectorAll("form").length > 0;
    return { title: document.title, url: location.href, text, fields, formUnsubmitted };
  }
  chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (msg?.type === "snapshot") sendResponse(pageSnapshot());
    if (msg?.type === "fill") {
      // Harness safety: sensitive fields are hard-blocked by the MoonBit core
      // before this message is ever sent; double-check here too.
      const blocked = /password|otp|captcha|card|cvv|身份证|验证码|银行卡/i;
      let filled = 0;
      for (const [name, value] of Object.entries(msg.values || {})) {
        if (blocked.test(name)) continue;
        const el = document.querySelector(`[name="${CSS.escape(name)}"]`);
        if (el && el.type !== "password") { el.value = value; el.dispatchEvent(new Event("input", { bubbles: true })); filled++; }
      }
      sendResponse({ filled, submitted: false }); // never auto-submit
    }
    return true;
  });
})();
