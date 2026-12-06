import Article from "../models/Article.js";

import {
    validateCreateArticle,
    validateCreateManyArticles,
} from "../utils/articleValidation.js";

// Create a single article.
export async function createArticle(data) {
    const article = validateCreateArticle(data);

    const createdArticle = await Article.insertOne(article);

    return createdArticle.toObject();
}

// Create multiple articles.
export async function createManyArticles(data) {
    const articles = validateCreateManyArticles(data);

    const createdArticles = await Article.insertMany(articles, {
        ordered: true,
    });

    return createdArticles.map((article) => article.toObject());
}
