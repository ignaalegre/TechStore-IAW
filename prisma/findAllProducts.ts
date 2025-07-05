import { db } from "@/lib/db";

async function main() {
    const products = await db.product.findMany({});
    console.log(products);
}

main()
    .catch((e) => {
        console.error('❌ Error eliminando productos:', e);
        process.exit(1);
    })
    .finally(async () => {
        await db.$disconnect();
    });