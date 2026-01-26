# RF Chat Widget - Project Documentation

## Project Overview

RF Chat Widget is a React-based AI chat interface packaged as a web component using `@r2wc/react-to-web-component`. This allows the widget to be embedded in any web application regardless of the framework used.

## Tech Stack

- **React 19.2.0** - UI framework
- **TypeScript 5.9.3** - Type safety with strict mode
- **Vite 7.2.4** - Build tool configured for library output (UMD + ES modules)
- **Tailwind CSS v4** - Utility-first CSS framework via `@tailwindcss/vite` plugin
- **shadcn/ui** - Component library built on Radix UI primitives
- **@r2wc/react-to-web-component v2.1.0** - Converts React components to web components
- **Prettier** - Code formatting with Tailwind CSS plugin
- **ESLint** - Linting with TypeScript and React support

## Architecture

### Web Component Registration

The entry point `src/web-components.ts` uses r2wc to wrap the main App component:

```typescript
import './index.css';
import r2wc from '@r2wc/react-to-web-component';
import App from './App';

const WebChatWidget = r2wc(App, {
  props: {
    initialMessage: 'string',
  },
});

customElements.define('ai-chat-widget', WebChatWidget);
```

### Important: Shadow DOM Considerations

Currently, the widget does NOT use Shadow DOM for simplicity. This means:

- Styles are global and must be included via external CSS
- The widget's styles can be affected by page CSS
- Page CSS can be affected by widget CSS

To enable Shadow DOM in the future, add `shadow: 'open'` to r2wc options and implement CSS injection into the shadow root.

### Build Output

- **ES Module**: `dist/index.es.js` - For modern bundlers
- **UMD**: `dist/index.umd.js` - For script tag usage
- **CSS**: `dist/rf-chat-widget.css` - Required styles

## Directory Structure

```
src/
├── components/          # Feature components
│   └── ui/             # shadcn/ui base components
├── lib/
│   └── utils.ts        # Utility functions (cn helper for classnames)
├── hooks/              # Custom React hooks
├── App.tsx             # Main widget component
├── index.css           # Tailwind CSS with custom properties
└── web-components.ts   # Web component entry point
```

## Key Patterns

### Using shadcn/ui Components

Import from the UI directory using the `@/` path alias:

```typescript
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
```

### Adding New shadcn Components

```bash
npx shadcn@latest add button
npx shadcn@latest add input
npx shadcn@latest add card
```

### Tailwind CSS v4 Configuration

Tailwind v4 uses CSS-based configuration. The entry point is `src/index.css`:

```css
@import 'tailwindcss';

:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  /* ... other CSS variables */
}
```

To customize themes, modify the CSS variables in `:root` or add dark mode variants.

### Using the cn() Utility

The `cn()` function merges Tailwind classes intelligently:

```typescript
import { cn } from '@/lib/utils';

<div className={cn('p-4 bg-white', isActive && 'bg-blue-500', className)} />;
```

## Common Tasks

### Adding a New Prop to the Web Component

1. Update the React component interface in `App.tsx`:

   ```typescript
   interface AppProps {
     initialMessage?: string;
     newProp?: string;
   }
   ```

2. Add the prop type to r2wc options in `web-components.ts`:

   ```typescript
   const WebChatWidget = r2wc(App, {
     props: {
       initialMessage: 'string',
       newProp: 'string', // or 'number', 'boolean', 'json', 'function'
     },
   });
   ```

3. Use kebab-case in HTML: `<ai-chat-widget new-prop="value">`

### Testing Locally

1. Run `npm run build`
2. Open `example/index.html` in a browser
3. Or serve with `npx serve .` and navigate to `/example/`

### Running Development Server

```bash
npm run dev
```

This starts Vite's dev server with HMR. Note that web component registration happens on page load.

## Available Scripts

| Script               | Description                             |
| -------------------- | --------------------------------------- |
| `npm run dev`        | Start development server                |
| `npm run build`      | Build for production                    |
| `npm run lint`       | Run ESLint                              |
| `npm run lint:fix`   | Run ESLint with auto-fix                |
| `npm run format`     | Check code formatting                   |
| `npm run format:fix` | Format code with Prettier               |
| `npm run type-check` | Check TypeScript types                  |
| `npm run check:all`  | Run type-check, lint, and format checks |
| `npm run preview`    | Preview production build                |
| `npm run prepare`    | Setup Husky git hooks                   |

## Dependencies Notes

- React and React DOM are externalized in the build (consumers must provide them for UMD usage)
- The CSS file must always be included when using the widget
- For npm package consumers, peer dependencies should be specified

## Path Aliases

The project uses `@/` as a path alias to `src/`:

- Configured in `tsconfig.app.json` for TypeScript
- Configured in `vite.config.ts` for Vite bundling

## Rules:

- Always use Context7 MCP when I need library/API documentation, code generation, setup or configuration steps without me having to explicitly ask.
- Always use named export, never re-export stuff in index.ts files
- Check the changes with chrome-devtools MCP after running the dev server via `npm run dev`
