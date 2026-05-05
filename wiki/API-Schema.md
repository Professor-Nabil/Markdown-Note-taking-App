# API Schema

This file defines the request and response structures for the Markdown Note-taking App.

---

## 1. POST /notes

**Save a new note.**

### Request

- **Headers:** `Content-Type: application/json` OR `multipart/form-data`

**JSON Body:**

```json
{
  "content": "string"
}
```

**Multipart Form-Data:**

- Field: `file` (File type)

### Response

**201 Created**

```json
{
  "message": "string",
  "id": "uuid"
}
```

**400 Bad Request**

```json
{
  "error": "string"
}
```

---

## 2. GET /notes

**List all saved notes.**

### Request

- None

### Response

**200 OK**

```json
{
  "notes": ["uuid.md", "uuid.md"]
}
```

---

## 3. GET /notes/:id/render

**Render a specific note as HTML.**

### Request

- **Path Param:** `id` (uuid)

### Response

**200 OK**

- Content: `text/html` (The rendered HTML string)

**404 Not Found**

```json
{
  "error": "string"
}
```

---

## 4. POST /notes/check-grammar

**Check grammar of the provided text.**

### Request

- **Headers:** `Content-Type: application/json`

**JSON Body:**

```json
{
  "content": "string"
}
```

### Response

**200 OK**

```json
{
  "suggestions": [
    {
      "index": "number",
      "offset": "number",
      "reason": "string"
    }
  ]
}
```
