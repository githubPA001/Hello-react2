import { prisma } from "./lib/prisma";

async function read(){

//    const data = await prisma.user.findFirst({
//     where: { id: 1},
//     include: {
//         posts: true,
//     }
// });
const data = await prisma.user.findMany({
    include: {
        posts: true,
    }
});
//console.log(data);
console.log("All users:", JSON.stringify(data, null, 2));
}

read()
.then(async () => {
    console.log();
    await prisma.$disconnect();
})
.catch(async (e) => {
    console.log(e);
    await prisma.$disconnect();
    process.exit(1);
})