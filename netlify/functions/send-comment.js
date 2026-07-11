import { getStore } from '@netlify/blobs'

const RESEND_API_KEY = process.env.RESEND_API_KEY
const FROM_EMAIL = process.env.FROM_EMAIL || 'onboarding@resend.dev'
const TO_EMAIL = process.env.TO_EMAIL || 'juicynsmoothie@example.com'
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || 'https://juicynsmoothie.netlify.app'

// Hard cap on the raw request body before it's even parsed, so an
// oversized payload can't burn compute time in JSON.parse or string ops.
const MAX_BODY_BYTES = 8 * 1024 // 8KB is generous for a name/email/message triple
const MAX_NAME_LEN = 100
const MAX_EMAIL_LEN = 254
const MAX_MESSAGE_LEN = 2000

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000 // 10 minutes
const RATE_LIMIT_MAX = 5 // 5 submissions per IP per window

const escapeHtml = (str) =>
  String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[c]))

const getClientIp = (event) => {
  // x-nf-client-connection-ip is set by Netlify's edge and can't be spoofed
  // by the caller (unlike x-forwarded-for, which is attacker-controlled).
  return event.headers['x-nf-client-connection-ip'] || event.headers['client-ip'] || 'unknown'
}

const checkRateLimit = async (ip) => {
  if (ip === 'unknown') return { limited: false } // fail-open only when we truly can't identify the caller

  try {
    const store = getStore('rate-limits')
    const key = `send-comment:${ip}`
    const now = Date.now()

    let record = await store.get(key, { type: 'json' })
    if (!record || now > record.resetAt) {
      record = { count: 0, resetAt: now + RATE_LIMIT_WINDOW_MS }
    }

    if (record.count >= RATE_LIMIT_MAX) {
      return { limited: true, retryAfterSec: Math.ceil((record.resetAt - now) / 1000) }
    }

    record.count += 1
    await store.setJSON(key, record)
    return { limited: false }
  } catch {
    return { limited: false } // store unavailable — don't block legitimate traffic on our own infra failure
  }
}

export const handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json',
  }

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' }
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method not allowed' }) }
  }

  if (!RESEND_API_KEY) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: 'Resend API key not configured' }) }
  }

  const bodyBytes = event.isBase64Encoded
    ? Buffer.byteLength(event.body || '', 'base64')
    : Buffer.byteLength(event.body || '', 'utf8')
  if (bodyBytes > MAX_BODY_BYTES) {
    return { statusCode: 413, headers, body: JSON.stringify({ error: 'Payload too large' }) }
  }

  const ip = getClientIp(event)
  const { limited, retryAfterSec } = await checkRateLimit(ip)
  if (limited) {
    return {
      statusCode: 429,
      headers: { ...headers, 'Retry-After': String(retryAfterSec) },
      body: JSON.stringify({ error: 'Too many requests. Please try again later.' }),
    }
  }

  try {
    const { name, email, message, rating, website } = JSON.parse(event.body)

    // Honeypot: a field real users never see or fill in. Bots that
    // autofill every input trip it. Report fake success so scripts don't
    // learn to look for the field and adapt.
    if (website) {
      return { statusCode: 200, headers, body: JSON.stringify({ success: true }) }
    }

    if (!name || !email || !message) {
      return { statusCode: 400, headers, body: JSON.stringify({ error: 'Name, email, and message are required' }) }
    }

    if (name.length > MAX_NAME_LEN || email.length > MAX_EMAIL_LEN || message.length > MAX_MESSAGE_LEN) {
      return { statusCode: 400, headers, body: JSON.stringify({ error: 'One or more fields exceed the maximum length' }) }
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { statusCode: 400, headers, body: JSON.stringify({ error: 'Invalid email address' }) }
    }

    const safeRating = Number.isInteger(rating) && rating >= 0 && rating <= 5 ? rating : 0
    const stars = safeRating ? '⭐'.repeat(safeRating) : 'Not rated'
    const now = new Date().toLocaleString('en-BD', { timeZone: 'Asia/Dhaka' })

    // Strip control characters (including newlines) so a crafted name
    // can't manipulate the email subject line.
    const cleanName = String(name).replace(/[\r\n\t\x00-\x1f]/g, ' ').trim()
    const safeName = escapeHtml(cleanName)
    const safeEmail = escapeHtml(email)
    const safeMessage = escapeHtml(message)

    const html = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #74a892;">New Comment from Juicy n Smoothie</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px; font-weight: bold; color: #2d4a3e;">Name</td><td style="padding: 8px;">${safeName}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold; color: #2d4a3e;">Email</td><td style="padding: 8px;">${safeEmail}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold; color: #2d4a3e;">Rating</td><td style="padding: 8px;">${stars}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold; color: #2d4a3e;">Date</td><td style="padding: 8px;">${now}</td></tr>
        </table>
        <div style="margin-top: 16px; padding: 16px; background: #f5f5f5; border-radius: 8px;">
          <p style="font-weight: bold; color: #2d4a3e;">Message:</p>
          <p style="white-space: pre-wrap;">${safeMessage}</p>
        </div>
      </div>
    `

    const text = `New Comment from Juicy n Smoothie\n\nName: ${cleanName}\nEmail: ${email}\nRating: ${stars}\nDate: ${now}\n\nMessage:\n${message}`

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: TO_EMAIL,
        subject: `New comment from ${cleanName} - Juicy n Smoothie`,
        html,
        text,
        reply_to: email,
      }),
    })

    const data = await res.json()

    if (!res.ok) {
      // Don't forward Resend's raw error text to the caller — it can leak
      // integration details (e.g. domain verification state).
      return { statusCode: 502, headers, body: JSON.stringify({ error: 'Failed to send email' }) }
    }

    // Best-effort confirmation email back to the customer. This is secondary
    // to the restaurant notification above, so a failure here doesn't fail
    // the whole request, the customer's comment was already delivered.
    try {
      const confirmationHtml = `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #74a892;">Thanks for your feedback, ${safeName}</h2>
          <p>We received your message and will get back to you soon.</p>
          <div style="margin-top: 16px; padding: 16px; background: #f5f5f5; border-radius: 8px;">
            <p style="font-weight: bold; color: #2d4a3e;">Your message:</p>
            <p style="white-space: pre-wrap;">${safeMessage}</p>
          </div>
          <p style="margin-top: 16px; color: #6b7280; font-size: 14px;">Juicy n Smoothie</p>
        </div>
      `
      const confirmationText = `Thanks for your feedback, ${cleanName}\n\nWe received your message and will get back to you soon.\n\nYour message:\n${message}\n\nJuicy n Smoothie`

      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: FROM_EMAIL,
          to: email,
          subject: 'We got your message - Juicy n Smoothie',
          html: confirmationHtml,
          text: confirmationText,
        }),
      })
    } catch (confirmationErr) {
      // Swallow: the customer's comment already reached the restaurant.
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ success: true, id: data.id }),
    }
  } catch (err) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: 'Internal server error' }) }
  }
}
