import { PrismaClient } from "@prisma/client"
import { ROOMS_DATA } from "../lib/rooms"

const prisma = new PrismaClient()

async function main() {
  console.log("Seeding database...")

  for (const room of ROOMS_DATA) {
    await prisma.room.upsert({
      where: { slug: room.slug },
      update: {},
      create: {
        id: room.id,
        name: room.name,
        slug: room.slug,
        description: room.description,
        maxGuests: room.maxGuests,
        pricePerNight: room.pricePerNight,
        bedType: room.bedType,
        images: room.images,
        amenities: room.amenities
      }
    })
    console.log(`✓ Upserted room: ${room.name}`)
  }

  console.log("✅ Seed complete!")
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())
