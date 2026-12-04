import { Router } from "express";

import {
    renderDatabaseArticles,
    renderDatabaseArticleById,
    getDatabaseArticles,
    getDatabaseArticleById,
} from "../controllers/databaseController.js";

const router = Router();

// HTML routes.
router.get("/", (req, res) => {
    res.redirect("/database/articles");
});

router.get("/articles", renderDatabaseArticles);

router.get("/articles/:id", renderDatabaseArticleById);

// JSON API routes.
router.get("/api/articles", getDatabaseArticles);

router.get("/api/articles/:id", getDatabaseArticleById);

export default router;
