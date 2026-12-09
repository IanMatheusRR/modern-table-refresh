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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Keep movement details in a dedicated presentation component using the shared dialog primitive and semantic color tokens; this isolates the detail layout and provides focus containment and dismissal behavior.
- Keep multi-select product groups in a controlled presentation component using the shared dropdown primitive; this preserves keyboard navigation and keeps selection owned by the filter form.
- Keep DRE classification decisions in the pure `applyDecision` helper beside the DRE data, not inside the screen component; this keeps the move rule testable without rendering.
- Scope the large-screen dashboard theme to the `.wallboard` class in `src/styles.css` instead of the global `.dark` tokens; this keeps the other screens' light theme untouched.
- Size wallboard text and spacing with viewport-based `clamp()` values and keep the layout within one viewport height on large screens; it is read from a distance without scrolling.

- Keep fleet mileage charts in a reusable presentation component and reference data in a separate module; this shares chart styling without mixing telemetry examples into the page layout.

- Keep the regional TV display separate from operational screens, with geographic source data and rotation helpers in dedicated modules; this keeps regional navigation testable and avoids leaking the dark theme.
