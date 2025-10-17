import express from "express";
const router = express.Router();

router.get("/:slug", (req, res) => {
  const { slug } = req.params;
  const pages = ["index", "about", "contact"];

  if (!pages.includes(slug)) return res.status(404).send("Page not found");

  res.render(slug, { title: slug });
});

export default router;
