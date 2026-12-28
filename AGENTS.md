<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Developer conventions
- For standalone Next.js deliveries, use App Router, React, strict TypeScript, Tailwind and shadcn/ui, Node.js, PostgreSQL with Prisma and its pg adapter where version-appropriate; Prisma owns migrations only in that standalone project. Preserve this Lovable project's supported TanStack Start and Cloud migration setup so preview and publishing remain supported.
- Prefer Server Components and server-side fetching in Next.js; isolate business logic, validate client and server inputs with shared Zod schemas, use React Hook Form with resolvers, enforce authorization server-side, reuse database clients, and store timestamps in UTC to keep data handling safe and consistent.
- Reuse existing components, aliases and dependencies; add Query, Table, Zustand, Axios, Redis, Express, Auth.js or other optional packages only when needed, and preserve the store's existing visual identity to avoid needless restructuring. Use npm for the standalone delivery; this Lovable workspace uses bun as required by its tooling.
- Keep the standalone Next.js export generator under `scripts/`; it assembles source only in `/tmp` so the supported Lovable application and its live data remain untouched.
