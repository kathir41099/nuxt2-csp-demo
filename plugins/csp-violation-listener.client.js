export default defineNuxtPlugin(() => {
  if (process.client) {
    document.addEventListener("securitypolicyviolation", (e) => {
      console.warn("CSP Violation:", e);
    });
  }
});
