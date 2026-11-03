# MT1-LABEXAM — Library Book Management

## Setup
```bash
npm install
```

## Run Part A (Node HTTP + FS)
```bash
node httpServer.js
```
Open `http://localhost:3000/`, `/books`, `/about`, and `/home`.

To test `POST /add-book`, use EchoAPI/Postman:
- Method: POST
- URL: `http://localhost:3000/add-book`
- Body: raw JSON
```json
{
  "id": 4,
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "price": 550
}
```

## Run Part B (Express REST API)
Open a second terminal:
```bash
node expressApp.js
```
Base URL: `http://localhost:4000`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/books` | Get all books |
| GET | `/books/1` | Get book with ID 1 |
| POST | `/books` | Add a book |
| PUT | `/books/1` | Update book 1 |
| DELETE | `/books/1` | Delete book 1 |

For POST and PUT, select Body → raw → JSON in EchoAPI.
