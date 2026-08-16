import express from "express";
import cors from "cors";
import prisma from "./prismaClient";
// const prisma = require("./prismaClient");

//const express = require('express');

const app = express();
app.use(cors());
const port = 8001;

app.get("/info", (req: any, res: any) => {
    res.json({ message: "hello from first API call//"});
    //const users = await prisma.user.findMany();
    //res.json(users);
});

 const server = app.listen(3001 , ()=> {
    console.log("API is listening at port 3S001");
});

const gracefulShutdown = async () => {
    await prisma.$disconnect();
    server.close(() => {
        console.log("API closed");
        process.exit(0);
    });
}

//process.on("SIGTERM", gracefulShutdown);
//process.on("SIGINT", gracefulShutdown);

