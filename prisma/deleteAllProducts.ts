import { db } from "@/lib/db";

async function main() {
  const deleted = await db.product.deleteMany({});
  console.log(`🗑️ Se eliminaron ${deleted.count} productos.`);
}

main()
  .catch((e) => {
    console.error('❌ Error eliminando productos:', e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });