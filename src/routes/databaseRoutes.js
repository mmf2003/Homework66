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
    updateDatabaseArticle,
    updateDatabaseArticles,
    replaceDatabaseArticle,
    deleteDatabaseArticle,
    deleteDatabaseArticles,
} from "../controllers/articleCrudController.js";

import {
    requireDatabaseAuth,
    requireDatabaseAdmin,
    requireDatabaseJson,
} from "../middleware/databaseAuth.js";

import { databaseErrorHandler } from "../middleware/databaseErrorHandler.js";

const router = Router();

// REDIRECT
router.get("/", (req, res) => {
    res.redirect("/database/articles");
});

// HTML ROUTES
router.get("/articles", renderDatabaseArticles);

router.get("/articles/:id", renderDatabaseArticleById);

// READ API
router.get("/api/articles", getDatabaseArticles);

router.get("/api/articles/:id", getDatabaseArticleById);

// CREATE MANY
router.post(
    "/api/articles/bulk",
    requireDatabaseAuth,
    requireDatabaseAdmin,
    requireDatabaseJson,
    createDatabaseArticles,
);

// CREATE ONE
router.post(
    "/api/articles",
    requireDatabaseAuth,
    requireDatabaseAdmin,
    requireDatabaseJson,
    createDatabaseArticle,
);

// UPDATE MANY
router.patch(
    "/api/articles/bulk",
    requireDatabaseAuth,
    requireDatabaseAdmin,
    requireDatabaseJson,
    updateDatabaseArticles,
);

// UPDATE ONE
router.patch(
    "/api/articles/:id",
    requireDatabaseAuth,
    requireDatabaseAdmin,
    requireDatabaseJson,
    updateDatabaseArticle,
);

// REPLACE ONE
router.put(
    "/api/articles/:id",
    requireDatabaseAuth,
    requireDatabaseAdmin,
    requireDatabaseJson,
    replaceDatabaseArticle,
);

// DELETE MANY
router.delete(
    "/api/articles/bulk",
    requireDatabaseAuth,
    requireDatabaseAdmin,
    requireDatabaseJson,
    deleteDatabaseArticles,
);

// DELETE ONE
router.delete(
    "/api/articles/:id",
    requireDatabaseAuth,
    requireDatabaseAdmin,
    requireDatabaseJson,
    deleteDatabaseArticle,
);

// ERROR HANDLER
router.use(databaseErrorHandler);

export default router;
