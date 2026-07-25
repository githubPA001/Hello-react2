import { prisma } from "./lib/prisma";

// async function update(){

//    const data = await prisma.user.findFirst({
//     where: { id: 1},
//     include: {
//         posts: true,
//     }
// });
// const data = await prisma.user.delete({
//     where: { id: 1},
    
// });
//console.log(data);
 prisma.post.deleteMany({
    where: { userId: 1}
 }).then(() =>{
    prisma.user.delete({ 
        where: { id: 1},
    })
 }).then(()=>{
console.log("delete user1");
}).finally(()=>{
prisma.$disconnect()
});

// }

// update()
// .then(async () => {
//     console.log("del:");
//     await prisma.$disconnect();
// })
// .catch(async (e) => {
//     console.log(e);
//     await prisma.$disconnect();
//     process.exit(1);
// })