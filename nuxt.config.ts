export default defineNuxtConfig({
  nitro: {
    preset: 'node-server',
    // routeRules: {
    //   '/**': {
    //     headers: {
    //       'Content-Security-Policy-Report-Only':
    //         "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; report-uri /api/csp-report; report-to csp-endpoint"
    //     }
    //   }
    // }
    // routeRules: {
    //   '/**': {
    //     headers: {
    //       // 1. Reporting API endpoint definition
    //       'Report-To': JSON.stringify({
    //         group: "csp-endpoint",
    //         max_age: 10886400, // ~125 days
    //         endpoints: [{ url: "/api/csp-report" }],
    //         include_subdomains: true
    //       }),

    //       // 2. CSP with report-to
    //       'Content-Security-Policy-Report-Only':
    //         "default-src 'self'; " +
    //         "script-src 'self' 'unsafe-inline'; " +
    //         "style-src 'self' 'unsafe-inline'; " +
    //         "img-src 'self' data:; " +
    //         "connect-src 'self'; " +
    //         "report-to csp-endpoint"
    //     }
    //   }
    // }
    routeRules: {
      '/**': {
        headers: {
          // CSP policy with report-to
          'Content-Security-Policy':
            "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; report-to csp-endpoint",

          // Define the actual reporting group
          'Report-To': JSON.stringify({
            group: "csp-endpoint",
            max_age: 10886400,
            endpoints: [
              { url: "https://9823511fe2de.ngrok-free.app/api/csp-report" }
            ]
          })
        }
      }
    }
  },
  vite: {
    server: {
      allowedHosts: ['*'] // let ngrok tunnel through
    }
  },
  devServer: {
    host: '0.0.0.0', // listen on all interfaces
    port: 3000
  }
})
