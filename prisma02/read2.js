import { prisma } from "./lib/prisma";

async function read2(){

   const data = await prisma.user.findFirst({
    where: { id: 1},
    include: {
        posts: true,
    }
});
  console.log(data);
}

read2()
.then(async () => {
    console.log();
    await prisma.$disconnect();
})
.catch(async (e) => {
    console.log(e);
    await prisma.$disconnect();
    process.exit(1);
})