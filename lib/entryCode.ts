import { prisma } from "./prisma"

export async function generateEntryCode(): Promise<string> {
  const bookingCount = await prisma.booking.count()
  const nextNum = bookingCount + 1
  const padded = String(nextNum).padStart(5, "0")
  return `AL${padded}1`
}
