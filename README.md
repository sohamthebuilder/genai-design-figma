# Figma MCP + Cursor: Design System to Code

A reference project showing how to connect Figma's MCP server to Cursor IDE, extract a design system, and build a production-style React application that faithfully follows the Figma source of truth.

The result is a **school admission form** (Greenwood Academy) built entirely from design tokens, typography, color, spacing, and component specs pulled from a Figma design system file.

<img width="816" height="553" alt="Screenshot 2026-03-09 at 10 02 45 PM" src="https://github.com/user-attachments/assets/cc58c779-901d-45f1-aaf5-9a7e84f6621a" />


![React](https://img.shields.io/badge/React-19-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue) ![Vite](https://img.shields.io/badge/Vite-7-purple) ![Vitest](https://img.shields.io/badge/Tested_with-Vitest-green)

---

## What This Repo Demonstrates

1. **Figma MCP integration** — connecting Cursor to Figma so the AI agent can read design files directly.
2. **Design system extraction** — using the AI agent to inspect Figma frames (typography, colors, spacing, components) and produce a structured `DESIGN_SYSTEM.md` and CSS tokens.
3. **Building with the design system** — asking the AI agent to generate a real application that follows every token and guideline from the extracted system.
4. **Testing** — unit tests written with Vitest + React Testing Library.

---

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Cursor IDE](https://cursor.com/) (latest version)
- A [Figma](https://www.figma.com/) account with access to a design system file

---

## Step 1 — Set Up the Figma MCP Server in Cursor

The Figma MCP (Model Context Protocol) server lets Cursor's AI agent read your Figma files — layouts, styles, tokens, and screenshots — without you having to copy-paste anything.

### 1.1 Get a Figma Personal Access Token

1. Go to [Figma Account Settings](https://www.figma.com/settings).
2. Scroll to **Personal access tokens** and generate a new token.
3. Copy the token (you'll need it in the next step).

### 1.2 Add the Figma MCP server to Cursor

1. Open **Cursor Settings** → **MCP**.
2. Click **+ Add new MCP server**.
3. Configure the server:
   - **Name:** `Figma` (or any name you prefer)
   - **Type:** `command`
   - **Command:** `npx -y figma-developer-mcp --figma-api-key=YOUR_TOKEN_HERE`

   Replace `YOUR_TOKEN_HERE` with the token from step 1.1.

4. Save and verify the server shows a green "connected" indicator.

> **Tip:** You can also add it via the project-level `.cursor/mcp.json` file:
> ```json
> {
>   "mcpServers": {
>     "Figma": {
>       "command": "npx",
>       "args": ["-y", "figma-developer-mcp", "--figma-api-key=YOUR_TOKEN_HERE"]
>     }
>   }
> }
> ```

### 1.3 Verify the connection

In Cursor's chat, paste any Figma design URL and ask:

> "What's in this Figma file?"

The agent should call `get_design_context` (or similar MCP tools) and describe the contents of the file. If it works, you're connected.

----

## Step 2 — Extract a Design System from Figma

With the MCP server connected, the AI agent can now inspect individual frames in your Figma file and produce a structured design system document.

### 2.1 Identify the Figma frames

Open your Figma design system file and note the URLs (or node IDs) for each section you want to extract. For example, this project used:

| Section | Figma Node |
|---------|-----------|
| Typography (Type Scale) | `node-id=10-68` |
| Type Pairing | `node-id=13-20` |
| Grids & Spacers | `node-id=12-0` |
| Color Schema | `node-id=11-181` |
| Forms | `node-id=15-1002` |
| Dialog | `node-id=49-929` |
| Media | `node-id=69-2614` |

### 2.2 Ask the agent to extract each section

Paste the Figma URL for each frame into Cursor's chat and prompt the agent. For example:

> "Read this Figma frame and document the full typography scale — font family, weights, sizes, line heights, letter spacing, and usage guidelines: `https://www.figma.com/design/VcspUplz571h4zmABSyKH8/?node-id=10-68`"

Repeat for colors, spacing, components, etc. The agent will call the Figma MCP tools behind the scenes to retrieve the design data.

### 2.3 Compile into a DESIGN_SYSTEM.md

Ask the agent to combine everything into a single Markdown document. This project's result is [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md), which covers:

- **Typography** — font family, type scale (10 styles from Title/Header 1 down to Link), type pairing recipes
- **Colors** — brand (Fuschia, Iris, Peach), semantic (Onyx, Evergreen), text (Slate, Light Slate), surfaces (Dorian, Cloud, White)
- **Spacing** — linear 8px scale (8–64px) and golden ratio scale
- **Layout** — column widths, border radii
- **Components** — form fields, buttons, toggles, checkboxes, dialogs, media
- **CSS variables** — a ready-to-use token reference

### 2.4 Generate CSS design tokens

The agent also created `src/index.css` with CSS custom properties matching the Figma tokens:

```css
:root {
  --font-work-sans: "Work Sans", system-ui, sans-serif;

  --color-fuschia: #ed4b9e;
  --color-iris: #4b4ded;
  --color-iris-light: #efeffd;
  --color-peach: #f3d9da;

  --color-onyx: #0e0e2c;
  --color-success: #31d0aa;

  --color-text: #4a4a68;
  --color-text-subtle: #8c8ca1;

  --color-accent: #ecf1f4;
  --color-light: #fafcfe;
  --color-border: #e5e7eb;

  --space-8: 8px;
  --space-16: 16px;
  --space-24: 24px;
  --space-32: 32px;
  --space-40: 40px;
  --space-48: 48px;
  --space-56: 56px;
  --space-64: 64px;
}
```

These tokens are the bridge between Figma and code — every component references them instead of hard-coded values.

---

## Step 3 — Build an Application with the Design System

With the design system documented and tokenized, you can now ask the AI agent to build UI that follows it precisely.

### 3.1 Describe what you want to build

Give the agent a prompt that references both the design system and the page you want:

> "Using the design system in DESIGN_SYSTEM.md and the Figma forms frame, build a student admission form page for a fictional school. Include a hero header, stat cards, the form with validation, and a footer. Use all the CSS tokens from index.css."

### 3.2 What the agent produces

The agent generates components that faithfully implement the design system:

- **`AdmissionPage.tsx`** — a full-page form component with 13 field types (text, date, radio, select, email, tel, range, file, textarea, checkbox), client-side validation, success state, plus Header, SchoolInfo, and Footer sub-components
- **`AdmissionPage.css`** — styles built entirely on the design tokens (`var(--color-iris)`, `var(--space-16)`, etc.) with proper form states (default, active, valid, error, disabled)
- **`AdmissionPage.test.tsx`** — unit tests covering rendering, validation, and submission

### 3.3 Iterate with the agent

You can continue prompting the agent with the Figma MCP connected:

- *"The button padding doesn't match the Figma specs — check node 15-1002 and fix it."*
- *"Add the dialog component from the Figma file."*
- *"The color for error states should use Fuschia per the design system."*

The agent reads the Figma file each time and cross-references with `DESIGN_SYSTEM.md`.

---

## Running the Project

### Install dependencies

```bash
npm install
```

### Start the dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Run tests

```bash
npm test
```

### Build for production

```bash
npm run build
```

---

## Project Structure

```
├── DESIGN_SYSTEM.md              # Extracted design system from Figma
├── index.html                    # Entry HTML (loads Work Sans from Google Fonts)
├── src/
│   ├── index.css                 # Design tokens (CSS custom properties)
│   ├── App.tsx                   # Root component
│   ├── App.css                   # App shell styles
│   ├── components/
│   │   ├── AdmissionPage/
│   │   │   ├── AdmissionPage.tsx       # Main page component
│   │   │   ├── AdmissionPage.css       # Page styles using design tokens
│   │   │   └── AdmissionPage.test.tsx  # Unit tests
│   │   └── TypeScale/
│   │       ├── TypeScale.tsx           # Typography specimen component
│   │       └── TypeScale.css           # Type scale styles
│   └── test/
│       └── setup.ts              # Vitest setup
├── package.json
├── vite.config.ts
└── tsconfig.json
```

---

## Key Takeaways

1. **MCP is the glue.** The Figma MCP server gives the AI agent direct read access to your design files — no screenshots, no manual spec copying.

2. **Document first, build second.** Extracting the design system into a Markdown doc (`DESIGN_SYSTEM.md`) creates a persistent reference the agent (and your team) can use across all future prompts.

3. **Tokens keep things honest.** CSS custom properties derived from Figma tokens ensure the code stays aligned with the design. When Figma changes, update the tokens and everything follows.

4. **Iterate with context.** Because the agent can re-read Figma at any time, you can point it at specific frames to fix mismatches or add new components.

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| [React 19](https://react.dev/) | UI framework |
| [TypeScript 5.9](https://www.typescriptlang.org/) | Type safety |
| [Vite 7](https://vite.dev/) | Build tool and dev server |
| [Vitest](https://vitest.dev/) | Unit testing |
| [React Testing Library](https://testing-library.com/react) | Component testing |
| [Figma MCP](https://www.npmjs.com/package/figma-developer-mcp) | Design-to-code bridge |
| [Cursor](https://cursor.com/) | AI-powered IDE |

---

## License

MIT
