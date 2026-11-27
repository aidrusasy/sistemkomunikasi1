## Project rules

- Keep user roles in a dedicated roles table checked by a security-definer
  function; never store or infer a role from profile rows or account metadata,
  because that lets a user raise their own privileges.
- Every rule that limits who may change data is checked both in database access
  policies and in the server function that writes it, so a direct call cannot
  bypass the UI.
- Keep dashboard navigation and module workflows in the dashboard feature; use a shared responsive shell so visual redesign does not weaken existing access checks.
- Keep build configuration host-agnostic using standard Vite, TanStack Start, and Nitro presets without proprietary platform lock-in.
