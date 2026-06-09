import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { sendBookingNotification } from "@/lib/email"
import { generateEntryCode } from "@/lib/entryCode"
import { format } from "date-fns"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { roomSlug, checkIn, checkOut, guests, guestName, guestEmail, guestPhone, userId } = body

    // Find the room in DB
    let room = await prisma.room.findUnique({ where: { slug: roomSlug } })

    // If room doesn't exist in DB, seed it from static data
    if (!room) {
      const { ROOMS_DATA } = await import("@/lib/rooms")
      const staticRoom = ROOMS_DATA.find((r) => r.slug === roomSlug)
      if (!staticRoom) return NextResponse.json({ error: "Room not found" }, { status: 404 })

      room = await prisma.room.create({
        data: {
          id: staticRoom.id,
          name: staticRoom.name,
          slug: staticRoom.slug,
          description: staticRoom.description,
          maxGuests: staticRoom.maxGuests,
          pricePerNight: staticRoom.pricePerNight,
          bedType: staticRoom.bedType,
          images: staticRoom.images,
          amenities: staticRoom.amenities
        }
      })
    }

    // Validate guest count
    if (guests > room.maxGuests) {
      return NextResponse.json({ error: `Maximum ${room.maxGuests} guests allowed.` }, { status: 400 })
    }

    const checkInDate = new Date(checkIn)
    const checkOutDate = new Date(checkOut)

    // Check for conflicts
    const conflicts = await prisma.booking.findMany({
      where: {
        roomId: room.id,
        status: "confirmed",
        OR: [
          { checkIn: { lt: checkOutDate }, checkOut: { gt: checkInDate } }
        ]
      }
    })

    if (conflicts.length > 0) {
      return NextResponse.json({ error: "Selected dates are not available." }, { status: 400 })
    }

    const nights = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24))
    const totalCost = nights * room.pricePerNight
    const entryCode = await generateEntryCode()

    const booking = await prisma.booking.create({
      data: {
        entryCode,
        roomId: room.id,
        userId: userId || null,
        guestName,
        guestEmail,
        guestPhone,
        checkIn: checkInDate,
        checkOut: checkOutDate,
        guests,
        totalCost,
        status: "confirmed"
      }
    })

    // Send emails
    try {
      await sendBookingNotification({
        roomName: room.name,
        guestName,
        guestPhone,
        guestEmail,
        checkIn: format(checkInDate, "dd/MM/yyyy"),
        checkOut: format(checkOutDate, "dd/MM/yyyy"),
        totalCost,
        entryCode,
        guests
      })
    } catch (emailError) {
      console.error("Email failed:", emailError)
    }

    return NextResponse.json({ entryCode, totalCost, bookingId: booking.id })
  } catch (error) {
    console.error("Booking error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const userId = searchParams.get("userId")

    if (!userId) return NextResponse.json({ error: "userId required" }, { status: 400 })

    const bookings = await prisma.booking.findMany({
      where: { userId },
      include: { room: true },
      orderBy: { createdAt: "desc" }
    })

    return NextResponse.json(bookings)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch bookings" }, { status: 500 })
  }
}
