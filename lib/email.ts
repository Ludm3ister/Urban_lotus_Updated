import nodemailer from "nodemailer"

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_SERVER_HOST || "smtp.gmail.com",
  port: parseInt(process.env.EMAIL_SERVER_PORT || "587"),
  auth: {
    user: process.env.EMAIL_SERVER_USER,
    pass: process.env.EMAIL_SERVER_PASSWORD
  }
})

export interface BookingEmailData {
  roomName: string
  guestName: string
  guestPhone: string
  guestEmail: string
  checkIn: string
  checkOut: string
  totalCost: number
  entryCode: string
  guests: number
}

export async function sendBookingNotification(data: BookingEmailData) {
  const hotelEmail = process.env.HOTEL_EMAIL || "albinbiba1234@gmail.com"

  const adminMailOptions = {
    from: process.env.EMAIL_FROM,
    to: hotelEmail,
    subject: `New Reservation - ${data.roomName}`,
    html: `
      <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
        <h2 style="color: #8B7355; border-bottom: 2px solid #8B7355; padding-bottom: 10px;">Hello!</h2>
        <p style="font-size: 16px;">You have a new reservation on your <strong>${data.roomName}</strong>!</p>
        
        <div style="background: #f9f6f0; border-left: 4px solid #8B7355; padding: 20px; margin: 20px 0; border-radius: 4px;">
          <p><strong>Name of the guest:</strong> ${data.guestName}</p>
          <p><strong>Phone number of the guest:</strong> ${data.guestPhone}</p>
          <p><strong>Email:</strong> ${data.guestEmail}</p>
          <p><strong>Number of guests:</strong> ${data.guests}</p>
          <p><strong>Staying time:</strong> ${data.checkIn} - ${data.checkOut}</p>
          <p><strong>Total Cost:</strong> €${data.totalCost.toFixed(2)}</p>
          <p><strong>Entry Code:</strong> <span style="font-size: 18px; font-weight: bold; color: #8B7355;">${data.entryCode}</span></p>
        </div>
        
        <p style="color: #888; font-size: 13px; margin-top: 30px;">Urban Lotus Apartments — Booking System</p>
      </div>
    `
  }

  const guestMailOptions = {
    from: process.env.EMAIL_FROM,
    to: data.guestEmail,
    subject: `Your Booking Confirmation — Urban Lotus Apartments`,
    html: `
      <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #8B7355; font-size: 28px; margin: 0;">Urban Lotus Apartments</h1>
          <p style="color: #999; font-style: italic;">Your home away from home</p>
        </div>
        
        <h2 style="color: #333;">Booking Confirmed!</h2>
        <p>Dear <strong>${data.guestName}</strong>, your reservation has been confirmed.</p>
        
        <div style="background: #f9f6f0; border-left: 4px solid #8B7355; padding: 20px; margin: 20px 0; border-radius: 4px;">
          <h3 style="margin-top: 0; color: #8B7355;">${data.roomName}</h3>
          <p><strong>Check-in:</strong> ${data.checkIn}</p>
          <p><strong>Check-out:</strong> ${data.checkOut}</p>
          <p><strong>Guests:</strong> ${data.guests}</p>
          <p><strong>Total Cost:</strong> €${data.totalCost.toFixed(2)}</p>
          <p><strong>Payment:</strong> Pay at the property</p>
        </div>
        
        <div style="background: #8B7355; color: white; text-align: center; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p style="margin: 0; font-size: 13px; text-transform: uppercase; letter-spacing: 2px;">Your Entry Code</p>
          <p style="margin: 10px 0 0; font-size: 32px; font-weight: bold; letter-spacing: 4px;">${data.entryCode}</p>
          <p style="margin: 10px 0 0; font-size: 12px; opacity: 0.8;">Present this code at reception to receive your room key</p>
        </div>
        
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; color: #888; font-size: 13px;">
          <p>For any inquiries, contact us:</p>
          <p>📞 ${process.env.HOTEL_PHONE || "0693262246"}</p>
          <p>✉️ ${hotelEmail}</p>
        </div>
      </div>
    `
  }

  await Promise.all([
    transporter.sendMail(adminMailOptions),
    transporter.sendMail(guestMailOptions)
  ])
}
