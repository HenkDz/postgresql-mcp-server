# Changelog

## 2.0.0

2.0.0 is a security-focused major release. It changes default behaviour; read **Breaking changes** before you upgrade.

### Security

- `pg_execute_query` now enforces read-only execution in every security mode and with any `enabledTools` allow-list, including allow-list-only configurations carried over from 1.x and connections that use a write-capable role. Queries run as a single statement inside a PostgreSQL `READ ONLY` transaction, which is always rolled back. The EXPLAIN tools use the same enforcement. 1.x releases did not enforce read-only execution for this tool. Thanks to **Jorge Cordova Pelayo** for privately reporting the `pg_execute_query` read-only issue.
- Read tools send queries with PostgreSQL's extended query protocol, so the database itself rejects more than one statement per call.
- Pooled connections are reset with `DISCARD ALL` before reuse. A connection is destroyed instead of being reused if the reset fails or a client-side query timeout fires. Session settings, advisory locks, temporary objects and prepared statements no longer carry over between tool calls.
- Default `readonly` security mode, explicit `allowDestructive` opt-in, disabled per-tool connection strings, connection target allowlists, filesystem workspace sandboxing and sanitized audit logging are also new in 2.0.0.
- Dependencies updated to clear all known advisories: `@modelcontextprotocol/sdk` 1.32.3, `zod` 4.6.7 and the development toolchain (`vitest` 4). `zod-to-json-schema` and `nodemon` were removed. `npm audit` reports 0 vulnerabilities.

### Fixes

- Per-call `timeout` values on `pg_execute_query` and `pg_execute_sql` were ignored before this release. They are now enforced on the client and as a transaction-local `statement_timeout`, and they can only shorten, never extend, the configured server limits.
- The SQL lexer now treats a `$` that continues an identifier the way PostgreSQL does.

### Breaking changes

- The server starts in `readonly` mode. Write, DDL, role and filesystem tools require an explicit `securityMode`, and destructive operations also require `allowDestructive`.
- Queries that relied on side effects through `pg_execute_query` now fail. Use `pg_execute_mutation`, or `pg_execute_sql` in `unsafe` mode, for writes.
- Session state no longer persists between tool calls.
- Node.js 20 or later is required.
- Validation error messages follow Zod 4 wording.
- See the README section "Breaking Changes in 2.0.0" for the full list and upgrade guidance, and `docs/POSTGRES_ROLES.md` for least-privilege role templates.

### Support

The 1.x line no longer receives security fixes. Upgrade to 2.0.0.
