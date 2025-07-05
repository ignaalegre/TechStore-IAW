import { db } from '@/lib/db';

async function main() {
  const users = await db.user.findMany();
  console.log(users);
}

main()
  .catch(e => {
    console.error(e);
  })
  .finally(async () => {
    await db.$disconnect();
  });