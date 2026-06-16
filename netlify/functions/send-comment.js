const RESEND_API_KEY = process.env.RESEND_API_KEY
const FROM_EMAIL = process.env.FROM_EMAIL || 'onboarding@resend.dev'
const TO_EMAIL = process.env.TO_EMAIL || 'juicynsmoothie@example.com'

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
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

  try {
    const { name, email, message, rating } = JSON.parse(event.body)

    if (!name || !email || !message) {
      return { statusCode: 400, headers, body: JSON.stringify({ error: 'Name, email, and message are required' }) }
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { statusCode: 400, headers, body: JSON.stringify({ error: 'Invalid email address' }) }
    }

    const stars = rating ? '⭐'.repeat(rating) : 'Not rated'
    const now = new Date().toLocaleString('en-BD', { timeZone: 'Asia/Dhaka' })

    const html = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #74a892;">New Comment from Juicy n Smoothie</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px; font-weight: bold; color: #2d4a3e;">Name</td><td style="padding: 8px;">${name}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold; color: #2d4a3e;">Email</td><td style="padding: 8px;">${email}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold; color: #2d4a3e;">Rating</td><td style="padding: 8px;">${stars}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold; color: #2d4a3e;">Date</td><td style="padding: 8px;">${now}</td></tr>
        </table>
        <div style="margin-top: 16px; padding: 16px; background: #f5f5f5; border-radius: 8px;">
          <p style="font-weight: bold; color: #2d4a3e;">Message:</p>
          <p style="white-space: pre-wrap;">${message}</p>
        </div>
      </div>
    `

    const text = `New Comment from Juicy n Smoothie\n\nName: ${name}\nEmail: ${email}\nRating: ${stars}\nDate: ${now}\n\nMessage:\n${message}`

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: TO_EMAIL,
        subject: `New comment from ${name} - Juicy n Smoothie`,
        html,
        text,
        reply_to: email,
      }),
    })

    const data = await res.json()

    if (!res.ok) {
      return { statusCode: 500, headers, body: JSON.stringify({ error: data.message || 'Failed to send email' }) }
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
