import { type NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore"
import { initializeApp } from "firebase/app"

let db: any = null

function getDb() {
  if (!db) {
    const firebaseConfig = {
      apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
      authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
      appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    }
    const app = initializeApp(firebaseConfig)
    db = getFirestore(app)
  }
  return db
}

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    if (!data.firstName || !data.lastName || !data.phone || !data.address || !data.email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    let orderId = null
    try {
      const db = getDb()
      const ordersCollection = collection(db, "orders")
      const docRef = await addDoc(ordersCollection, {
        firstName: data.firstName,
        lastName: data.lastName,
        address: data.address,
        email: data.email,
        phone: data.phone,
        quantity: data.quantity,
        delivery: data.delivery,
        createdAt: serverTimestamp(),
        status: "pending",
      })
      orderId = docRef.id
    } catch (firebaseError) {
      console.error("Firebase error:", firebaseError)
      // Continue with email even if Firebase fails
    }

    const confirmationEmail = await resend.emails.send({
      from: "noreply@resend.dev",
      to: data.email,
      subject: "Order Confirmation - Smart Sweeper",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #0f766e;">Order Confirmed!</h2>
          <p>Hi ${data.firstName},</p>
          <p>Thank you for ordering the Smart Sweeper! We're excited to get it to you.</p>
          
          <div style="background-color: #f0f9f8; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #0f766e;">Order Details</h3>
            <p><strong>Order ID:</strong> ${orderId || "Processing"}</p>
            <p><strong>Name:</strong> ${data.firstName} ${data.lastName}</p>
            <p><strong>Delivery Address:</strong> ${data.address}</p>
            <p><strong>Quantity:</strong> ${data.quantity}</p>
            <p><strong>Delivery:</strong> ${data.delivery}</p>
          </div>
          
          <p>We'll contact you at <strong>${data.phone}</strong> to confirm the delivery details.</p>
          <p>Expected delivery: Within ${data.delivery === "24hrs" ? "24" : "48"} hours</p>
          
          <p style="color: #666; font-size: 14px; margin-top: 30px;">
            Questions? Reply to this email and we'll help you out.
          </p>
          
          <p style="color: #666; font-size: 12px;">
            Best regards,<br/>
            The Sweep AI Team
          </p>
        </div>
      `,
    })

    if (confirmationEmail.error) {
      console.error("Email error:", confirmationEmail.error)
      return NextResponse.json({ error: "Failed to send confirmation email" }, { status: 500 })
    }

    return NextResponse.json({ success: true, orderId }, { status: 200 })
  } catch (error) {
    console.error("Error processing order:", error)
    return NextResponse.json({ error: "Failed to process order" }, { status: 500 })
  }
}
