import Article from "../models/Article.js";

import { ApiError } from "../utils/ApiError.js";

import {
    validateArticleId,
    validateCreateArticle,
    validateCreateManyArticles,
    validateUpdateArticle,
    validateUpdateManyArticles,
} from "../utils/articleValidation.js";

// CREATE ONE
export async function createArticle(data) {
    const article = validateCreateArticle(data);

    const createdArticle = await Article.insertOne(article);

    return createdArticle.toObject();
}

// CREATE MANY
export async function createManyArticles(data) {
    const articles = validateCreateManyArticles(data);

    const createdArticles = await Article.insertMany(articles, {
        ordered: true,
    });

    return createdArticles.map((article) => article.toObject());
}

// UPDATE ONE
export async function updateArticle(id, data) {
    const articleId = validateArticleId(id);

    const updates = validateUpdateArticle(data);

    const result = await Article.updateOne(
        {
            id: articleId,
        },
        {
            $set: updates,
        },
        {
            runValidators: true,
            upsert: false,
        },
    ).exec();

    if (result.matchedCount === 0) {
        throw ApiError.notFound("Article not found.");
    }

    return {
        acknowledged: result.acknowledged,
        matchedCount: result.matchedCount,
        modifiedCount: result.modifiedCount,
    };
}

// UPDATE MANY
export async function updateManyArticles(data) {
    const { ids, updates } = validateUpdateManyArticles(data);

    const result = await Article.updateMany(
        {
            id: {
                $in: ids,
            },
        },
        {
            $set: updates,
        },
        {
            runValidators: true,
            upsert: false,
        },
    ).exec();

    if (result.matchedCount === 0) {
        throw ApiError.notFound("No matching articles found.");
    }

    return {
        acknowledged: result.acknowledged,
        requestedCount: ids.length,
        matchedCount: result.matchedCount,
        modifiedCount: result.modifiedCount,
        unmatchedCount: ids.length - result.matchedCount,
    };
}
