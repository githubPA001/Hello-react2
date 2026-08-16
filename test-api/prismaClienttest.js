// Re-export the shared Prisma client (Prisma v7 + SQLite adapter).
// export { prisma } from "./lib/prisma.ts";

// import { PrismaClient } from "@prisma/client";
//const { PrismaClient } = require('@prisma/client');
//import { PrismaClient } from "@prisma/client";
//import { PrismaClient } from "../generated/prisma/client";

//const prisma = new PrismaClient();

//export { prisma };
//module.exports = prisma;

// export default prisma;
import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "./generated/prisma/client";

const connectionString = `${process.env.DATABASE_URL}`;

const adapter = new PrismaBetterSqlite3({ url: connectionString });
const prisma = new PrismaClient({ adapter });

export default { prisma };