import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { z } from 'zod'
import { checkRateLimit } from '@/utils/rateLimit'

const ContactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email address'),
  phone: z
    .string()
    .regex(/^[0-9+\-\s()]{8,20}$/, 'Invalid phone number')
    .optional()
    .or(z.literal('')),
  message: z.string().min(10, 'Message must be at least 10 characters').max(2000),
  consent: z.literal(true, { errorMap: () => ({ message: 'Consent is required' }) }),
  honeypot: z.string().max(0, 'Bot detected').optional(),
})

function getIp(req: NextRequest): string {
  return (
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    req.headers.get('x-real-ip') ??
    'unknown'
  )
}

export async function POST(req: NextRequest) {
  // Rate limiting
  const ip = getIp(req)
  const { allowed } = checkRateLimit(ip)
  if (!allowed) {
    return NextResponse.json(
      {
        success: false,
        error: {
          en: 'Too many requests. Please try again in an hour.',
          th: 'คำขอมากเกินไป กรุณาลองใหม่ในอีก 1 ชั่วโมง',
        },
      },
      { status: 429 }
    )
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid JSON' }, { status: 400 })
  }

  // Validate
  const parsed = ContactSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, errors: parsed.error.flatten().fieldErrors },
      { status: 422 }
    )
  }

  // Honeypot check
  if (parsed.data.honeypot && parsed.data.honeypot.length > 0) {
    // Silently accept to not tip off bots
    return NextResponse.json({ success: true })
  }

  const { name, email, phone, message } = parsed.data

  // Send email
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT ?? '587', 10),
      secure: process.env.SMTP_PORT === '465',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    await transporter.sendMail({
      from: `"${process.env.CONTACT_FROM_NAME ?? 'SodaPop Website'}" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO_EMAIL,
      replyTo: email,
      subject: `New enquiry from ${name} — SodaPop`,
      text: `
Name: ${name}
Email: ${email}
Phone: ${phone || 'Not provided'}

Message:
${message}

---
Sent from SodaPop website contact form
IP: ${ip}
      `.trim(),
      html: `
<h2 style="color:#f97316;">New Contact Form Submission</h2>
<table style="border-collapse:collapse;width:100%">
  <tr><td style="padding:8px;font-weight:bold;background:#f1f5f9;">Name</td><td style="padding:8px;">${name}</td></tr>
  <tr><td style="padding:8px;font-weight:bold;background:#f1f5f9;">Email</td><td style="padding:8px;"><a href="mailto:${email}">${email}</a></td></tr>
  <tr><td style="padding:8px;font-weight:bold;background:#f1f5f9;">Phone</td><td style="padding:8px;">${phone || 'Not provided'}</td></tr>
  <tr><td style="padding:8px;font-weight:bold;background:#f1f5f9;vertical-align:top;">Message</td><td style="padding:8px;">${message.replace(/\n/g, '<br>')}</td></tr>
</table>
<p style="color:#94a3b8;font-size:12px;">IP: ${ip} | SodaPop Contact Form</p>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Email send error:', err)
    return NextResponse.json(
      {
        success: false,
        error: {
          en: 'Failed to send your message. Please try Line OA or WhatsApp.',
          th: 'ส่งข้อความไม่สำเร็จ กรุณาลองผ่าน Line OA หรือ WhatsApp',
        },
      },
      { status: 500 }
    )
  }
}
