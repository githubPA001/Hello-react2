//const { PrismaClient } = require("@prisma/client");

// import { PrismaClient } from "./generated/prisma/client";

//  const prisma =  PrismaClient();

import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
    prisma.user.create({
      data: {
        name: "Bob",
        bio: "Bobie profile",
        posts: {
            create: [
                { content: "first post from bob"},
                { content: "content 02"},
            ],
        }
      }
        
  })
  
}

main()
// .then(async () => {
//     console.log("Inserted user bob with 2 posts");
//   })
//   .catch(e => {
//     console.error(e);
//     await prisma.$disconnect();
//     process.exit(1);
//   })
//   .finally(() =>{
//     await prisma.$disconnect();
//   });
  