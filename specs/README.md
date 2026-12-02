# Test plans

Markdown test plans written by the **planner** agent (and reviewed by a human) live here.
The **generator** agent turns an approved plan into specs under `tests/ui/`.

Workflow:

1. Ask the planner for a plan, e.g. _"Create a test plan for the Form Authentication page"_.
2. Review and edit the plan in this folder before generating anything.
3. Ask the generator to implement the approved plan using the existing page objects and fixtures.
4. Run the suite. If something breaks, ask the healer to investigate and propose a fix.
5. Review every diff: the healer may fix locators and waits, but must never weaken an assertion.
