import { Router } from "express";

import {
    renderDatabaseArticles,
    renderDatabaseArticleById,
    getDatabaseArticles,
    getDatabaseArticleById,
} from "../controllers/databaseController.js";

import {
    createDatabaseArticle,
    createDatabaseArticles,
} from "../controllers/articleCrudController.js";

import {
    requireDatabaseAuth,
    requireDatabaseAdmin,
    requireDatabaseJson,
} from "../middleware/databaseAuth.js";

import { databaseErrorHandler } from "../middleware/databaseErrorHandler.js";

const router = Router();

// Redirect to database articles.
router.get("/", (req, res) => {
    res.redirect("/database/articles");
});

// HTML routes.
router.get("/articles", renderDatabaseArticles);

router.get("/articles/:id", renderDatabaseArticleById);

// Read API routes.
router.get("/api/articles", getDatabaseArticles);

router.get("/api/articles/:id", getDatabaseArticleById);

// Create multiple articles.
router.post(
    "/api/articles/bulk",
    requireDatabaseAuth,
    requireDatabaseAdmin,
    requireDatabaseJson,
    createDatabaseArticles,
);

// Create a single article.
router.post(
    "/api/articles",
    requireDatabaseAuth,
    requireDatabaseAdmin,
    requireDatabaseJson,
    createDatabaseArticle,
);

// Database error handling.
router.use(databaseErrorHandler);

export default router;
