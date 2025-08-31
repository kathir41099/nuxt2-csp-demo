import { defineEventHandler, readBody } from 'h3'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  console.log('🚨 CSP Violation Report:', body)
  return { status: 'ok' }
})
