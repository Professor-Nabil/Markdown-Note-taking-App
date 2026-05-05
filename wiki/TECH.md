# Tech Stack & Tools

This document outlines the technologies, libraries, and tools used in the Markdown Note-taking App.

## Core Stack

- **Language:** [TypeScript](https://www.typescriptlang.org/) (Strict mode, NodeNext module resolution)
- **Runtime:** [Node.js](https://nodejs.org/)
- **Framework:** [Express](https://expressjs.com/) (Modular routing)

## Dependencies

- **Markdown Processing:** [markdown-it](https://github.com/markdown-it/markdown-it) - Fast and extensible Markdown parser.
- **File Uploads:** [multer](https://github.com/expressjs/multer) - Middleware for handling `multipart/form-data`.
- **Grammar/Style Linting:** [write-good](https://github.com/btford/write-good) - Local prose linter for English.
- **Utilities:**
  - [uuid](https://github.com/uuidjs/uuid) - Generation of unique note identifiers.

## Development Tools

- **Runner/Transpiler:** [tsx](https://tsx.is/) - For running TypeScript files directly during development.
- **Testing:** [vitest](https://vitest.dev/) - Blazing-fast unit and integration testing framework.
- **API Testing:** [supertest](https://github.com/ladjs/supertest) - HTTP assertions for Express.
- **Type Checking:** [tsc](https://www.typescriptlang.org/docs/handbook/compiler-options.html) (via `npm run check`) - Ensuring type safety without emit.

## Version Control

- **Git:** Used for source management, with `/data/*.md` ignored to keep the repository clean.
