import express, { Router } from "express";
import prisma from "../prismaClient";

const router = express.Router();

router.get("/posts", async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      include: {
        user: true,
        comments: true,
      },
      orderBy: { id: "desc" },
      take: 20,
    });
    res.json(posts);
  } catch (e) {
    res.status(500).json({ error: e });
  }
});

router.get("/posts/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const postx = await prisma.post.findFirst({
      where: { id: Number(id) },
      include: {
        user: true,
        comments: {
          include: { user: true },
        },
      },
    });
    res.json(postx);
  } catch (e) {
    //res.status(500).json({ error: e });
    res.status(500).json({
      error: e instanceof Error ? e.message : String(e),
  });
  }
});

router.delete("/posts/:id", async (req, res) => {
     const { id } = req.params;
     await prisma.comment.deleteMany({
      where: { postId: Number(id)},
     });

     await prisma.post.delete({
      where: {id: Number(id)},
     });
     res.sendStatus(204);
});

router.delete("/comments/:id", async (req, res)=>{
    const { id } = req.params;
    await prisma.comment.delete({
      where: { id: Number(id)},
    });
    res.sendStatus(204);
});


export default router;

//module.exports = { postRouter: router};
