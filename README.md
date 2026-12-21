# Kanban Board: Codespaces + OpenSpec starter

## Local MVP

Start the backend and frontend in separate terminals:

```bash
cd backend && mvn spring-boot:run
cd frontend && npm install && npm run dev
```

The frontend runs on port 5173 and proxies `/api` to the backend on port 8080.

Run verification:

```bash
cd backend && mvn test
cd frontend && npm run build
```

H2 file data is stored under `backend/data/`, which is non-committed and survives backend restarts.

## Start
1. Create a GitHub repository and commit the contents of this starter directory to its root.
2. On GitHub, choose **Code > Codespaces > Create codespace on main**.
3. The devcontainer installs Java 21, Maven, Node.js 22 and the OpenSpec CLI.
4. In the Codespace terminal run `bash scripts/init-openspec.sh` once to initialize
   project-scoped OpenSpec skills for GitHub Copilot. Inspect any generated changes
   and commit them. If `openspec init` changes CLI syntax, consult `openspec init --help`.
5. Run `openspec --version` and `openspec status` to verify installation and project status.
6. Open GitHub Copilot Chat and request an OpenSpec proposal. Based on installed
   OpenSpec instructions, try `/openspec-propose` or ask in plain language.

## First suggested Copilot prompt

> Read `requirements.txt`, `technology-stack.yaml`, `AGENTS.md` and
> `openspec/config.yaml`. Create an OpenSpec proposal, specifications, design,
> and phased tasks for the Phase 1 Kanban MVP. Preserve every BR identifier.
> Plan an empty frontend/backend scaffold first, followed by task CRUD,
> comments, four fixed columns, drag ordering and persistence, then UI parity
> and tests. Follow the ReUI dynamic overlay reference closely.
> Do not implement anything until I review the artifacts.

## Intended layout after implementation

- `backend/`: Spring Boot REST API, Maven, Spring Data JPA, seeded H2.
- `frontend/`: Vite React TypeScript SPA, Tailwind and shadcn/ReUI.
- `requirements.txt`: authoritative business requirements.
- `technology-stack.yaml`: authoritative technology decisions.
- `openspec/`: spec-driven planning and change record.

## Development conventions

- Backend port: 8080; frontend Vite port: 5173. Both are private forwarded ports.
- When frontend code exists, configure Vite `server.host` as `0.0.0.0` and proxy
  `/api` to `http://localhost:8080` so the browser uses a same-origin API path.
- Plan persistent H2 **file storage** under a non-committed data directory,
  not H2 `mem`, so tasks survive server restarts. Codespace deletion is not a backup.
- Use `npx shadcn@latest add @reui/c-kanban-2` **after frontend initialize**,
  subject to the current ReUI registry instructions. Remove column drag handles.
- Never open this unauthenticated Phase 1 app to the public internet.

## References

- OpenSpec: https://openspec.dev/docs/installation
- GitHub dev containers: https://docs.github.com/en/codespaces
- ReUI dynamic board: https://reui.io/components/kanban
