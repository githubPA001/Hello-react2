import { prisma } from "../../lib/prisma";

import { faker } from "@faker-js/faker";
// import bcrypt from "bcrypt";

async function CommentSeeder() {
    const users = await prisma.user.findMany({ select: { id: true } });
    const posts = await prisma.post.findMany({ select: { id: true } });

    if (users.length === 0 || posts.length === 0) {
        throw new Error("CommentSeeder requires users and posts. Run UserSeeder and PostSeeder first.");
    }

    const data = [];
    for(let i=0; i<40; i++){
        const content = faker.lorem.paragraph();
        const user = faker.helpers.arrayElement(users);
        const post = faker.helpers.arrayElement(posts);

        data.push({ content, userId: user.id, postId: post.id });
    }

    console.log("comment seeding started");

    await prisma.comment.createMany({ data });
    console.log("comment seeding done");
    
}
//  module.exports = { CommentSeeder};
export { CommentSeeder };