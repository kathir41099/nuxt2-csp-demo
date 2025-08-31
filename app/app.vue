<template>
  <div>
    <h1>Nuxt 2 CSP Demo</h1>
    <p>Open DevTools → Network and Console. Any CSP violations will be reported to <code>/api/csp-report</code>.</p>
    <button @click="triggerViolation">Trigger Violation</button>
  </div>
</template>

<script>
export default {
  methods: {
    triggerViolation() {
      // Intentionally try to load an image from a domain not allowed by img-src
      const img = new Image();
      img.src = 'https://example.invalid/blocked.png';
      document.body.appendChild(img);
    }
  }
}
</script>
