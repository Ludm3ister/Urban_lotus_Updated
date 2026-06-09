import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { ROOMS_DATA } from "@/lib/rooms"
import { eachDayOfInterval } from "date-fns"

export async function GET(req: NextRequest, { params }: { params: { slug: string } }) {
  try {
    const staticRoom = ROOMS_DATA.find((r) => r.slug === params.slug)
    if (!staticRoom) return NextResponse.json({ error: "Room not found" }, { status: 404 })

    // Try to get DB price override
    let price = staticRoom.pricePerNight
    try {
      const dbRoom = await prisma.room.findUnique({ where: { slug: params.slug } })
      if (dbRoom) price = dbRoom.pricePerNight
    } catch {}

    // Get booked dates
    let bookedDates: string[] = []
    try {
      const bookings = await prisma.booking.findMany({
        where: {
          room: { slug: params.slug },
          status: "confirmed",
          checkOut: { gte: new Date() }
        }
      })

      const allDates = bookings.flatMap((b) =>
        eachDayOfInterval({ start: b.checkIn, end: b.checkOut }).map((d) => d.toISOString())
      )
      bookedDates = [...new Set(allDates)]
    } catch {}

    return NextResponse.json({ price, bookedDates })
  } catch (error) {
    return NextResponse.json({ error: "Failed" }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { slug: string } }) {
  try {
    const body = await req.json()
    const { price, images } = body

    let room = await prisma.room.findUnique({ where: { slug: params.slug } })

    if (!room) {
      const staticRoom = ROOMS_DATA.find((r) => r.slug === params.slug)
      if (!staticRoom) return NextResponse.json({ error: "Room not found" }, { status: 404 })
      room = await prisma.room.create({
        data: {
          id: staticRoom.id,
          name: staticRoom.name,
          slug: staticRoom.slug,
          description: staticRoom.description,
          maxGuests: staticRoom.maxGuests,
          pricePerNight: price ?? staticRoom.pricePerNight,
          bedType: staticRoom.bedType,
          images: images ?? staticRoom.images,
          amenities: staticRoom.amenities
        }
      })
    } else {
      room = await prisma.room.update({
        where: { slug: params.slug },
        data: {
          ...(price !== undefined && { pricePerNight: price }),
          ...(images !== undefined && { images })
        }
      })
    }

    return NextResponse.json(room)
  } catch (error) {
    console.error("Room update error:", error)
    return NextResponse.json({ error: "Failed to update room" }, { status: 500 })
  }
}
