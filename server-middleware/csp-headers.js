import { defineEventHandler, setResponseHeader } from 'h3'

export default defineEventHandler((event) => {
  const csp = `
    default-src 'self';
    script-src 'self' 'unsafe-inline';
    style-src 'self' 'unsafe-inline';
    img-src 'self' data:;
    connect-src 'self';
    report-uri /csp-report;
    report-to csp-endpoint;
  `.replace(/\s{2,}/g, ' ').trim()

  setResponseHeader(event, 'Content-Security-Policy-Report-Only', csp)
})
