import { type NextRequest, NextResponse } from "next/server"

// Example: You can integrate with your email service (SendGrid, Brevo, etc.)
// Or send to your CRM webhook using environment variables
const WEBHOOK_URL = process.env.DEMO_REQUEST_WEBHOOK_URL
const EMAIL_SERVICE_API_KEY = process.env.EMAIL_SERVICE_API_KEY

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    if (!body.fullName || !body.workEmail || !body.phone || !body.company) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // If you have a webhook URL configured, send the data
    if (WEBHOOK_URL) {
      const response = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...body,
          submittedAt: new Date().toISOString(),
        }),
      })

      if (!response.ok) {
        console.error("Webhook error:", response.statusText)
      }
    }

    // Log the demo request (you can store in database or send email)
    console.log("Demo request received:", body)

    return NextResponse.json({ success: true, message: "Demo request submitted successfully" }, { status: 200 })
  } catch (error) {
    console.error("Error processing demo request:", error)
    return NextResponse.json({ error: "Failed to process demo request" }, { status: 500 })
  }
}
