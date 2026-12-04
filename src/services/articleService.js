import Article from "../models/Article.js";

import { parseArticleQuery } from "../utils/articleQuery.js";

// Get all articles without pagination.
export async function getAllArticles() {
    return Article.find().sort({ id: 1 }).lean().exec();
}

// Get an article by numeric ID.
export async function getArticleById(id) {
    return Article.findOne({ id }).lean().exec();
}

// Count all articles.
export async function countArticles() {
    return Article.countDocuments().exec();
}

// Get available categories.
export async function getArticleCategories() {
    const categories = await Article.distinct("category").exec();

    return categories.sort((a, b) => a.localeCompare(b));
}

// Get available authors.
export async function getArticleAuthors() {
    const authors = await Article.distinct("author").exec();

    return authors.sort((a, b) => a.localeCompare(b));
}

// Get filtered and paginated articles.
export async function getFilteredArticles(query = {}) {
    const options = parseArticleQuery(query);

    const [totalArticles, filteredTotal, categories, authors] =
        await Promise.all([
            countArticles(),

            Article.countDocuments(options.filter).exec(),

            getArticleCategories(),

            getArticleAuthors(),
        ]);

    const totalPages = Math.max(1, Math.ceil(filteredTotal / options.limit));

    const page = Math.min(options.page, totalPages);

    const skip = (page - 1) * options.limit;

    const articles = await Article.find(options.filter)
        .sort(options.sortOptions)
        .skip(skip)
        .limit(options.limit)
        .lean()
        .exec();

    return {
        articles,

        categories,

        authors,

        filters: {
            search: options.search,
            category: options.category,
            author: options.author,
            sort: options.sort,
            limit: options.limit,
        },

        pagination: {
            page,
            limit: options.limit,
            totalArticles,
            filteredTotal,
            totalPages,

            hasPreviousPage: page > 1,

            hasNextPage: page < totalPages,

            startIndex: filteredTotal === 0 ? 0 : skip + 1,

            endIndex: Math.min(skip + articles.length, filteredTotal),
        },
    };
}
