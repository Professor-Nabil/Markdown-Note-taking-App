# API Documentation

This API allows for managing, grammar checking, and rendering Markdown-based notes.

## Base URL

`http://localhost:3000`

---

## 1. Save Note

Saves a new note either via raw JSON or multipart file upload.

- **Endpoint:** `POST /notes`
- **Content-Type:** `application/json` OR `multipart/form-data`
- **Inputs:**
  - `content` (JSON): String content of the note.
  - `file` (Multipart): Markdown file upload (field name: `file`).
- **Outputs:**
  - `201 Created`: `{ "message": "Note saved successfully", "id": "<uuid>" }`
  - `400 Bad Request`: `{ "error": "Content or file is required" }`
  - `500 Internal Server Error`: `{ "error": "Failed to save note" }`

---

## 2. List Notes

Retrieves a list of all saved note files.

- **Endpoint:** `GET /notes`
- **Inputs:** None
- **Outputs:**
  - `200 OK`: `{ "notes": ["<uuid>.md", "..."] }`
  - `500 Internal Server Error`: `{ "error": "Failed to list notes" }`

---

## 3. Render Note

Returns the HTML representation of a stored note.

- **Endpoint:** `GET /notes/:id/render`
- **Inputs:**
  - `id` (Path Parameter): The UUID of the note.
- **Outputs:**
  - `200 OK`: HTML string.
  - `400 Bad Request`: `{ "error": "Invalid ID" }`
  - `404 Not Found`: `{ "error": "Note not found" }`

---

## 4. Check Grammar

Checks the grammar of provided text using a local prose linter.

- **Endpoint:** `POST /notes/check-grammar`
- **Content-Type:** `application/json`
- **Inputs:**
  - `content`: String content to analyze.
- **Outputs:**
  - `200 OK`: `{ "suggestions": [...] }` (Array of linting objects)
  - `400 Bad Request`: `{ "error": "Content is required" }`

---

## Security Considerations

- **Local Storage:** Files are stored in the `./data` directory. Ensure the server process has appropriate restricted permissions.
- **Payload Limits:** Note content is processed in memory; ensure appropriate server-side limits (e.g., Express body-parser size limits) are set if handling large files.
- **Input Validation:** Basic check for content presence implemented; no complex sanitization beyond Markdown rendering.
