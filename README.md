# Splashes Academy — WEB802 Project 2

This is the **WEB802 copy** of our WEB801 Splashes Academy website. It adds a small Node.js/Express and MongoDB backend for member accounts, swim tips, events, and event registration. The original WEB801 repository is separate.

## Run locally

1. Install Node.js 20 or newer and start a local MongoDB server.
2. Run `npm install`.
3. Create `.env` file under project folder
3. Copy `.env.example` to `.env`. Set `MONGO_URI` and replace `SESSION_SECRET` with a private random string of at least 32 characters. website to generate 32 char random string -> https://randomkeygen.com/random-string and Keep `.env` out of Git.
4. Run `npm run build:css`, then `npm start`.
5. Open `http://localhost:3000`.

To make an administrator, set `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `ADMIN_NAME` in `.env`, then run `npm run create-admin`. Remove the admin password from `.env` after the command succeeds. Run `npm run seed` to add fictional sample swim tips and events. The seed is safe to run more than once.

Run `npm test` for validation and database integration tests. The integration test starts an isolated temporary MongoDB instance and may download a MongoDB binary on its first run.

## Features and course concepts

| Area | Implementation |
| --- | --- |
| Accounts | Signup, login, logout, password hashes, role checks |
| Sessions | MongoDB-backed sessions and HTTP-only cookies |
| Content | Swim tips blog and event catalog, each with admin create/edit/delete |
| Forms | Server-side validation and saved event registration; one request per member per event |
| Frontend | Responsive pages, ES6 JavaScript, jQuery Ajax event loading, compiled Sass |
| PWA | Manifest and service worker for a basic cached page shell |
| Security | Production HTTPS redirect behind a configured proxy, secure cookies in production, origin check on state-changing API requests |
| Tests | Validation tests and member/admin integration flow |

The site is a class demonstration. The sample events and locations are fictional. Deploying it requires a MongoDB connection, HTTPS hosting, and production environment variables; a GitHub repository alone only displays the source code.
