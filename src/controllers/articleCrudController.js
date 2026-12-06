import {
    createArticle,
    createManyArticles,
} from "../services/articleCrudService.js";

// POST /database/api/articles
export async function createDatabaseArticle(req, res, next) {
    try {
        const article = await createArticle(req.body);

        return res
            .status(201)
            .location(`/database/api/articles/${article.id}`)
            .json({
                success: true,
                message: "Article created successfully.",
                article,
            });
    } catch (error) {
        return next(error);
    }
}

// POST /database/api/articles/bulk
export async function createDatabaseArticles(req, res, next) {
    try {
        const articles = await createManyArticles(req.body);

        return res.status(201).json({
            success: true,
            message: "Articles created successfully.",
            insertedCount: articles.length,
            articles,
        });
    } catch (error) {
        return next(error);
    }
}
