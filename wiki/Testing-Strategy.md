# Testing Strategy

This project employs a Test-Driven Development (TDD) approach,
focusing on building a reliable, "bulletproof" backend.
We use `vitest` as our primary testing framework to ensure fast execution and developer feedback.

## Testing Hierarchy

The project follows a tiered testing approach to maintain high quality:

### 1. Integration & API Testing (Primary Focus)

We use `supertest` to perform integration tests on API endpoints.
These tests ensure that the entire stack—from the route,
through the controller and services, to the data storage (repository)—works as expected.

- **Location:** `tests/notes.test.ts`, `tests/render.test.ts`, `tests/grammar.test.ts`
- **Goal:** Verify that inputs result in correct status codes and payloads.

### 2. Functional/Unit Testing

Individual services and utilities are tested to ensure core logic
(like markdown rendering or grammar checking) is correct.

- **Location:** `tests/health.test.ts`
- **Goal:** Isolated validation of specific units of functionality.

## Testing Workflow

1. **Requirement Definition:**
   Before implementing any new feature, define the desired behavior in a test file using `vitest` and `supertest`.

2. **Implementation:**
   Write the minimal code required to satisfy the failing test.

3. **Verification:**
   - Always run `npm run check` (TypeScript compilation/type verification) before running tests to catch type errors.
   - Run `npm test` to execute the full test suite.

4. **Refactoring:** Ensure tests remain green after refactoring the code structure (e.g., extracting logic into services/repositories).

## Automation & Integrity

- **CI/CD Readiness:**
  The project structure allows for easy integration into CI/CD pipelines by running the `test` and `check` scripts.

- **Independence:**
  Each test file is designed to be independent.
  `afterAll` hooks are used to properly close connections/servers to prevent port conflicts or memory leaks during the test run.
