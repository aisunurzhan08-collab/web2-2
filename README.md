# Assignment 2 - Recipes API with Express

- Name: Nurzhan Aisu
- Group: SE-2530
- Last digit of student ID: 3
- Variant: Recipes, filter by difficulty

## Install and run

```
npm install
npm start
npm run dev
```

## Endpoints

| Method | Path | Description |
|---|---|---|
| GET | / | API info |
| GET | /api/recipes | List, optional ?difficulty=easy |
| GET | /api/recipes/:id | One recipe |
| POST | /api/recipes | Create |
| PUT | /api/recipes/:id | Replace all fields |
| PATCH | /api/recipes/:id | Update sent fields |
| DELETE | /api/recipes/:id | Delete |

## Architecture

A request first gets an ID and is registered by the logger, then express.json() parses the body. The router matches the method and path, and for POST, PUT and PATCH runs the validation middleware with the rules from the model. The controller reads req, calls the model and sends the JSON response. The model reads and writes data/recipes.json. Unknown paths go to the 404 middleware, and errors go to the central error handler.

## What Express replaced

1. Reading the request body from the stream (express.json()).
2. Checking method and URL with if statements (express.Router()).
3. Cutting the id out of the URL (req.params).
4. Parsing the query string (req.query).
5. Setting Content-Type and JSON.stringify for responses (res.json()).

## AI usage statement

Claude (Anthropic) was used to generate the code, README and Postman collection.
