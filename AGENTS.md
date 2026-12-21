# Engineering conventions (harness-agnostic)

- Before planning or implementing, read `requirements.txt` and `technology-stack.yaml`.
- Keep business behavior in requirements and technical choices in the stack file; never invent scope.
- Develop in small reviewable increments. Use OpenSpec proposals/specifications/design/tasks before substantial code changes.
- Trace implementation and tests to the relevant `BR-xx.yy` identifiers.
- Use clear code boundaries, input validation, meaningful errors, and focused automated tests.
- Keep secrets out of source control and avoid public exposure of development services.
- Update documentation if build/run commands change.
- Skills under `.agents/skills/` describe generic engineering workflows, not project-specific behavior.
