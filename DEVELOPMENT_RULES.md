# Development Rules: Modular Monolith

To maintain the integrity of our 14-domain architecture and ensure a future migration to microservices is seamless, all developers must adhere to these rules.

## 1. Domain Isolation
- **No Direct DB Access**: A service in `Domain A` (e.g., Booking) MUST NOT query a Prisma model belonging to `Domain B` (e.g., Catalog).
- **Service-to-Service Only**: If `Booking` needs data from `Catalog`, it must inject `CatalogService` and call a public method.
- **Transactional Consistency**: Use the `OutboxService` for any side effects that need to happen in another domain. Never perform cross-domain writes in a single transaction unless absolutely unavoidable (and documented).

## 2. Directory Structure
- **Internal remains Internal**: Do not import files from `src/modules/<other-domain>/internal/*`. Only import from the main module file or public DTOs.
- **Common Libs**: Shared logic belongs in `src/common`.

## 3. Coding Standards
- **Naming**: Use PascalCase for classes, camelCase for methods/variables.
- **Validation**: All controllers must use `ValidationPipe` with Class-Validator DTOs.
- **Error Handling**: Use NestJS standard exceptions (`NotFoundException`, `BadRequestException`).

## Enforcement
- **Linting**: ESLint rules are configured to prevent illegal cross-domain imports.
- **Build Check**: A custom script `npm run check-isolation` runs during CI/CD to detect direct Prisma model leakage.
