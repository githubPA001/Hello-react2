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
  const postId = Number(req.params.id);

  if (Number.isNaN(postId)) {
    return res.status(400).json({ error: "Invalid post id" });
  }

  try {
    const post = await prisma.post.findUnique({
      where: { id: postId },
    });

    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    await prisma.comment.deleteMany({
      where: { postId },
    });

    await prisma.post.delete({
      where: { id: postId },
    });

    res.sendStatus(204);
  } catch (e) {
    res.status(500).json({
      error: e instanceof Error ? e.message : String(e),
    });
  }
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
