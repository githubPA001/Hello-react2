import express from "express";
import cors from "cors";
import prisma from "./prismaClient";
// const prisma = require("./prismaClient");

//const express = require('express');
//const { contentRouter } = require("./routers/content");
import router from "./routers/content";
import userRouter from "./routers/user";

const app = express();
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true}));

app.use("/content", router);
app.use("/", userRouter);
const port = 8000;

app.get("/info",  (req: any, res: any) => {
    res.json({ message: "hello from first API call!!"});
    //const users = await prisma.user.findMany();
    //res.json(users);
});

 const server = app.listen(port , ()=> {
    console.log("API is listening at port 8000");
});

// const gracefulShutdown = async () => {
//     await prisma.$disconnect();
//     server.close(() => {
//         console.log("API closed");
//         process.exit(0);
//     });
// }

//process.on("SIGTERM", gracefu`lShutdown);
//process.on("SIGINT", gracefulShutdown);

