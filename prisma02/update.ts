import { prisma } from "./lib/prisma";

async function update(){

//    const data = await prisma.user.findFirst({
//     where: { id: 1},
//     include: {
//         posts: true,
//     }
// });
const data = await prisma.user.upsert({
    where: { id: 1},
    update: { name: "Bomie"},
    create: { name: "bobby", bio: "bobby bio"}   ,
    
});
//console.log(data);
console.log(data);
}

update()
.then(async () => {
    console.log();
    await prisma.$disconnect();
})
.catch(async (e) => {
    console.log(e);
    await prisma.$disconnect();
    process.exit(1);
})