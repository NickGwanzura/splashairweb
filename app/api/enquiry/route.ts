import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { type, product, name, email, phone, message, companyName, businessType, monthlySpend, subject } = body

    // Log the enquiry (replace with Resend or email service in production)
    console.log('[Enquiry]', { type, product, name, email, phone, companyName, businessType, monthlySpend, subject, message })

    // Optional: send via Resend if API key is configured
    if (process.env.RESEND_API_KEY && process.env.EMAIL_TO) {
      try {
        const { Resend } = await import('resend')
        const resend = new Resend(process.env.RESEND_API_KEY)

        const emailSubject = type === 'wholesale'
          ? `New Wholesale Application — ${companyName}`
          : type === 'contact'
          ? `New Contact Enquiry — ${subject}`
          : `New Product Enquiry — ${product}`

        const emailBody = [
          type === 'wholesale' && `Company: ${companyName}`,
          type === 'wholesale' && `Business Type: ${businessType}`,
          type === 'wholesale' && `Monthly Spend: ${monthlySpend}`,
          `Name: ${name || companyName}`,
          `Email: ${email}`,
          `Phone: ${phone}`,
          product && `Product: ${product}`,
          subject && `Subject: ${subject}`,
          message && `Message: ${message}`,
        ].filter(Boolean).join('\n')

        await resend.emails.send({
          from: 'enquiries@splashair.co.zw',
          to: process.env.EMAIL_TO,
          subject: emailSubject,
          text: emailBody,
        })
      } catch (emailError) {
        console.error('[Email Error]', emailError)
        // Don't fail the request if email fails
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[Enquiry Error]', error)
    return NextResponse.json({ success: false, error: 'Failed to process enquiry' }, { status: 500 })
  }
}
