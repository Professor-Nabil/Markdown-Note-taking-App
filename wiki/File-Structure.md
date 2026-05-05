# File Structure

This document outlines the project file structure for the Markdown Note-taking App.

```text
/
├── data/                  # Local storage for Markdown files (Ignored by Git)
├── node_modules/          # Project dependencies
├── src/
│   ├── controllers/       # Request handling and response logic
│   │   └── noteController.ts
│   ├── repositories/      # Data access layer (File system operations)
│   │   └── noteRepository.ts
│   ├── routes/            # API endpoint definitions
│   │   └── noteRoutes.ts
│   ├── services/          # Business logic and external service integrations
│   │   ├── grammarService.ts
│   │   ├── noteService.ts
│   │   └── renderService.ts
│   └── index.ts           # Server entry point
├── tests/                 # Vitest test files
│   ├── grammar.test.ts
│   ├── health.test.ts
│   ├── notes.test.ts
│   ├── render.test.ts
│   └── smoke.test.ts
├── wiki/                  # Project documentation
│   ├── API-Docs.md
│   ├── API-Schema.md
│   ├── File-Structure.md
│   ├── Project-Details.md
│   └── TECH.md
├── .gitignore             # Git ignore patterns
├── package-lock.json      # Dependency lockfile
├── package.json           # NPM configuration
└── tsconfig.json          # TypeScript configuration
```
