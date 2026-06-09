import { notFound } from "next/navigation"
import { ROOMS_DATA } from "@/lib/rooms"
import RoomBookingClient from "./RoomBookingClient"

export async function generateStaticParams() {
  return ROOMS_DATA.map((room) => ({ slug: room.slug }))
}

export default function RoomPage({ params }: { params: { slug: string } }) {
  const room = ROOMS_DATA.find((r) => r.slug === params.slug)
  if (!room) notFound()
  return <RoomBookingClient room={room} />
}
