# Homework65 — Express.js, Passport.js & MongoDB Atlas

## Project Overview

A full-stack Node.js application built with Express.js, Passport.js, Mongoose, and MongoDB Atlas.

This project extends Homework64 by integrating a cloud MongoDB database, implementing database-driven article pages, and providing advanced search, filtering, sorting, and pagination.

## Features

### Authentication and Authorization

- User registration and login
- Passport.js Local Strategy
- Session-based authentication
- Password hashing with bcryptjs
- Role-based access control
- Protected routes
- Administrator privileges
- Personal user profile
- Logout functionality

### MongoDB Integration

- MongoDB Atlas cloud database
- Mongoose ODM
- Environment-based database configuration
- Article schema with validation
- Database indexes
- Automatic timestamps
- Idempotent database seeding
- Graceful database disconnection

### Article Management

- Retrieve articles from MongoDB
- Display articles using EJS templates
- Individual article details
- Case-insensitive search
- Category and author filtering
- Sorting by ID, title, and creation date
- Server-side pagination
- JSON API
- Empty states and error handling

### User Interface

- Responsive design
- EJS and Pug template engines
- Light and dark themes
- Database statistics
- Article cards
- Search and filter controls
- Pagination controls

## Technologies

| Technology      | Purpose               |
| --------------- | --------------------- |
| Node.js         | JavaScript runtime    |
| Express.js      | Web framework         |
| MongoDB Atlas   | Cloud database        |
| Mongoose        | Object Data Modeling  |
| Passport.js     | Authentication        |
| express-session | Session management    |
| bcryptjs        | Password hashing      |
| EJS             | HTML templates        |
| Pug             | HTML templates        |
| dotenv          | Environment variables |
| node:test       | Automated testing     |
| Supertest       | HTTP testing          |

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/mmf2003/Homework65.git
cd Homework65
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file using `.env.example` as a template.

```env
PORT=3000
NODE_ENV=development

SESSION_SECRET=your_secure_session_secret
SESSION_MAX_AGE=604800000

ADMIN_NAME=Administrator
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_secure_admin_password

MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/homework65?retryWrites=true&w=majority&authSource=admin
```

Replace the MongoDB credentials with your own MongoDB Atlas configuration.

Never commit the `.env` file or expose database credentials.

### 4. Configure MongoDB Atlas

1. Create a MongoDB Atlas cluster.
2. Create a database user.
3. Configure Network Access.
4. Create the `homework65` database.
5. Create the `articles` collection.
6. Add the connection string to `.env`.

### 5. Seed the database

```bash
npm run seed:articles
```

The seed script inserts the initial articles into MongoDB. Existing articles are skipped to prevent duplicate records.

### 6. Start the application

```bash
npm start
```

Development mode:

```bash
npm run dev
```

Open the application:

http://localhost:3000

## MongoDB Database Structure

Database: `homework65`

Collection: `articles`

### Article Schema

| Field       | Type     | Description                 |
| ----------- | -------- | --------------------------- |
| \_id        | ObjectId | MongoDB document identifier |
| id          | Number   | Unique article identifier   |
| title       | String   | Article title               |
| description | String   | Short description           |
| content     | String   | Article content             |
| author      | String   | Article author              |
| category    | String   | Article category            |
| createdAt   | Date     | Creation timestamp          |
| updatedAt   | Date     | Update timestamp            |

The schema includes required field validation, string length restrictions, unique article IDs, and database indexes.

## Application Routes

### MongoDB Routes

| Method | Route                      | Description                       |
| ------ | -------------------------- | --------------------------------- |
| GET    | /database                  | Redirect to MongoDB articles      |
| GET    | /database/articles         | Render database articles          |
| GET    | /database/articles/:id     | Render article details            |
| GET    | /database/api/articles     | Retrieve articles as JSON         |
| GET    | /database/api/articles/:id | Retrieve a single article as JSON |

### Existing Routes

| Method | Route          | Description                |
| ------ | -------------- | -------------------------- |
| GET    | /              | Application entry point    |
| GET    | /users         | Users page                 |
| GET    | /users/:id     | User details               |
| GET    | /articles      | Original articles page     |
| GET    | /articles/:id  | Original article details   |
| GET    | /auth/login    | Login page                 |
| POST   | /auth/login    | Authenticate user          |
| GET    | /auth/register | Registration page          |
| POST   | /auth/register | Register user              |
| POST   | /auth/logout   | Logout                     |
| GET    | /auth/profile  | Personal profile           |
| GET    | /auth/me       | Current authenticated user |
| GET    | /auth/admin    | Administrator resource     |
| GET    | /protected     | Protected resource         |
| POST   | /theme         | Change application theme   |

## Search, Filtering and Pagination

The MongoDB article list and JSON API support the following query parameters:

| Parameter | Description                            | Default |
| --------- | -------------------------------------- | ------- |
| search    | Search title, description, and content | Empty   |
| category  | Filter by category                     | All     |
| author    | Filter by author                       | All     |
| sort      | Sorting option                         | id_asc  |
| page      | Current page                           | 1       |
| limit     | Articles per page                      | 6       |

### Supported Sorting Options

- `id_asc`
- `id_desc`
- `newest`
- `oldest`
- `title_asc`
- `title_desc`

Supported page sizes: `2`, `6`, `12`, and `24`.

### Request Examples

Search articles:

```http
GET /database/articles?search=Node.js
```

Filter by category:

```http
GET /database/articles?category=Backend
```

Filter by author:

```http
GET /database/articles?author=Alex%20Johnson
```

Sort articles:

```http
GET /database/articles?sort=title_asc
```

Pagination:

```http
GET /database/articles?limit=2&page=2
```

Combined JSON API request:

```http
GET /database/api/articles?category=Backend&sort=newest&limit=6&page=1
```

## HTTP Status Codes

| Status | Description                       |
| ------ | --------------------------------- |
| 200    | Successful request                |
| 302    | Redirect                          |
| 400    | Invalid request parameters        |
| 401    | Authentication required           |
| 403    | Access denied                     |
| 404    | Resource not found                |
| 500    | Internal server or database error |

## Project Structure

```text
Homework65/
├── public/
│   ├── css/
│   └── js/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── data/
│   ├── middleware/
│   ├── models/
│   │   └── Article.js
│   ├── routes/
│   │   └── databaseRoutes.js
│   ├── seeds/
│   │   └── seedArticles.js
│   ├── services/
│   │   └── articleService.js
│   ├── utils/
│   │   └── articleQuery.js
│   └── app.js
├── tests/
│   ├── articleModel.test.js
│   ├── articleQuery.test.js
│   ├── articleService.test.js
│   ├── databaseController.test.js
│   ├── databaseRoutes.test.js
│   └── database.test.js
├── views/
│   ├── ejs/
│   └── pug/
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Testing

Run all automated tests:

```bash
npm test
```

Generate a code coverage report:

```bash
npm run test:coverage
```

Run MongoDB-related tests separately:

```bash
node --test tests/articleModel.test.js tests/articleQuery.test.js tests/articleService.test.js tests/databaseController.test.js tests/databaseRoutes.test.js tests/database.test.js
```

### Test Coverage Areas

- Mongoose schema validation
- Database connection configuration
- Article service operations
- Query parameter validation
- Search and filtering
- Sorting and pagination
- Controller responses
- Express routing
- Database error handling
- Authentication and authorization
- Existing application functionality

MongoDB-related unit and route tests use mocked database operations and do not require a live MongoDB Atlas connection.

## Security

- Environment variables for sensitive configuration
- Password hashing
- Session-based authentication
- Role-based authorization
- Input validation
- Escaped regular expression search
- Whitelisted sorting options
- Pagination limits
- Database credentials excluded from version control

## Current Limitations

- User accounts and sessions are stored in memory.
- MongoDB article routes currently support read operations.
- Mock-based tests do not replace live database integration testing.
- The default session storage is intended for development.

## Author

GitHub: https://github.com/mmf2003/Homework65.git
