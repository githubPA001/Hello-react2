import express, { response } from "express";
import prisma from "../prismaClient";
import { request } from "node:http";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const userRouter = express.Router();

userRouter.get("/users", async (request, response) => { 
    const users = await prisma.user.findMany({
        include: { posts: true, comments: true},
        orderBy: { id: "desc"},
        take: 15,
    });
    response.json(users);
});

userRouter.get("/users/:id", async(request, response)=> {
    const { id } = request.params;
    const userx = await prisma.user.findFirst({
        where: { id: Number(id), },
        include: { posts: true, comments: true},
    });
    response.json(userx);
});

userRouter.post("/users", async(request, response) => {
    const { name, username, bio, password } = request.body;
if(!name || !username || !password){
    return response.status(400).json({ message: "name, username, and password required!"});
}
   const hash = await bcrypt.hash(password, 10);
   const user = await prisma.user.create({
       data: { name, username, password:hash, bio,},
   });
       response.json(user);
});

userRouter.post("/users/login", async(request, response) => {
    const { username, password } = request.body;
    const user = await prisma.user.findUnique({
        where: { username },
    });
    if(!user){
        return response.status(401).json({ message: "Invalid username or password"});
    }

const isPasswordValid = await bcrypt.compare(password, user.password);
if(!isPasswordValid){
    return response.status(401).json({ message: "Invalid username or password"});
}
   const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: "1h"});
//const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: "1h"});
response.json({ token, user });
});


//module.exports = userRouter;
 
 export default userRouter;