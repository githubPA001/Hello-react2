import { prisma } from "../../lib/prisma";
import { faker } from "@faker-js/faker";

async function PostSeeder(){
    const users = await prisma.user.findMany({ select: { id: true } });
    if (users.length === 0) {
        throw new Error("PostSeeder requires at least one user. Run UserSeeder first.");
    }

    const data = [];

    for(let i=0; i<20; i++){
        const content = faker.lorem.paragraph();
        const user = faker.helpers.arrayElement(users);

        data.push({ content, userId: user.id });
    }
    console.log("PostSeeder started");

    await prisma.post.createMany({ data });
    console.log("post seeding done");
}

export { PostSeeder };