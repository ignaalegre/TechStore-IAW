import { db } from "@/lib/db"; // o '../lib/db' según la ubicación del archivo
import bcrypt from 'bcrypt';

async function main() {
    const email = "admin@admin.com";
    const plainPassword = "admin";
    const name = "admin";
    const surname = "admin";

    const existingUser = await db.user.findUnique({
        where: { email },
    });

    if (existingUser) {
        console.log("⚠️ Ya existe un usuario con email 'admin'.");
        return;
    }

    const hashedPassword = await bcrypt.hash(plainPassword, 10);

    const admin = await db.user.create({
        data: {
            email,
            password: hashedPassword,
            name,
            surname,
            role: "ADMIN",
            cart: {
                create: {},
            },
        },
        include: {
            cart: true,
        },
    });

    console.log("✅ Usuario admin creado exitosamente:", admin);
}

main()
    .catch((e) => {
        console.error("❌ Error al crear admin:", e);
        process.exit(1);
    })
    .finally(async () => {
        await db.$disconnect();
    });