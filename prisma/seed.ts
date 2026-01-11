// import { PrismaClient } from '@prisma/client'

// const prisma = new PrismaClient()

async function main() {
    // Mock seed
    console.log("Seeding skipped due to mock mode.");
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
