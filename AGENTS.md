# AI Agent Instructions for api

## What this project is

- A NestJS backend application written in TypeScript.
- Uses Prisma with PostgreSQL as the ORM/data layer.
- Includes modules for authentication, asset management, and reviews.
- Main runtime configuration is in `src/app.module.ts` and `src/prisma/prisma.module.ts`.

## Key files and directories

- `package.json`: build, start, lint, and test scripts.
- `src/app.module.ts`: root Nest module importing `AuthModule`, `AssetsModule`, `ReviewsModule`, `PrismaModule`, and global config.
- `src/prisma/`: Prisma module and service.
- `src/auth/`: JWT-based authentication, user login/register flow, `JwtStrategy`, and auth controller.
- `src/assets/`: asset controller and service.
- `src/reviews/`: review controller and service.
- `prisma/schema.prisma`: source of truth for database models and relations.

## Recommended workflow

- Use `npm install` before making changes if dependencies are not installed.
- Use `npm run build` to compile the app.
- Use `npm run lint` and `npm run format` to keep code consistent.
- Use `npm run test` for unit tests and `npm run test:e2e` for end-to-end tests.

## Important conventions

- Preserve NestJS patterns: modules, controllers, services, and providers.
- Do not introduce a new architecture style unless the change clearly improves maintainability.
- Prefer existing application boundaries: `AuthModule`, `AssetsModule`, `ReviewsModule`, `PrismaModule`.
- Use the Prisma schema and generated client instead of inventing new persistence models.
- `ConfigModule.forRoot({ isGlobal: true })` is used for environment config.
- `JwtModule.register(...)` currently uses `process.env.JWT_SECRET || "secret"`; be cautious when changing auth configuration.

## What not to do

- Do not rely on the README for business-specific details; it is a generic Nest starter template.
- Do not modify unrelated root-level files unless the change is necessary for the feature or fix.
- Avoid adding new dependencies unless the task cannot be completed with the existing stack.

## Helpful command references

- `npm run start:dev` — run with live reload.
- `npm run start:prod` — run the compiled production build.
- `npm run test:cov` — run coverage.
- `npm run test:debug` — debug tests.
