# Markdown Note-taking App

A simple, local-first RESTful API for managing, validating, and rendering Markdown notes.

## API Documentation

See the `wiki/` directory for full details:

- [API Docs](wiki/API-Docs.md)
- [API Schema](wiki/API-Schema.md)
- [File Structure](wiki/File-Structure.md)
- [Testing Strategy](wiki/Testing-Strategy.md)

## Features

- **Save Notes:** Upload Markdown files or raw text.
- **List Notes:** View all stored Markdown files.
- **Render Notes:** Convert stored Markdown to HTML.
- **Grammar Check:** Local prose linting for your notes.

## Tech Stack

- **Language:** TypeScript
- **Framework:** Express
- **Markdown:** markdown-it
- **Grammar:** write-good
- **Testing:** Vitest + Supertest

## Getting Started

### Prerequisites

- Node.js (v18+)

### Installation

```bash
npm install
```

### Running the App

```bash
npm run dev
```

### Running Tests

```bash
# Run type checking
npm run check

# Run test suite
npm test
```

---

[Roadmap.sh](https://roadmap.sh/projects/markdown-note-taking-app)
