import { prisma } from "../../lib/prisma";

import { UserSeeder } from "./UserSeeder";
import { PostSeeder } from "./PostSeeder";
import { CommentSeeder } from "./CommentSeeder";

async function main() {
  await UserSeeder();
  await PostSeeder();
  await CommentSeeder();
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
