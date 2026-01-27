# RF Chat Widget

A React-based AI chat widget packaged as a web component for easy integration into any web application. [see the live demo here 🚀](https://rf-chat-widget.vercel.app/)

## Features

- **Web Component**: Use as a native HTML element `<ai-chat-widget>`
- **React 19**: Built with the latest React features
- **TypeScript**: Full type safety with strict mode
- **Tailwind CSS v4**: Modern utility-first styling
- **shadcn/ui**: Beautiful, accessible UI components

## Usage

### As a Web Component

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Chat Widget Example</title>
  </head>
  <body>
    <ai-chat-widget dark="true"></ai-chat-widget>

    <script
      type="module"
      src="https://rf-chat-widget.vercel.app/index.umd.js"
    ></script>
  </body>
</html>
```

### Attributes

| Attribute       | Type    | Default | Description                                                        |
| --------------- | ------- | ------- | ------------------------------------------------------------------ |
| `button-style`  | string  | -       | Inline CSS for positioning the trigger button (e.g., `right: 2em`) |
| `dark`          | boolean | `false` | Enable dark mode                                                   |
| `header-height` | string  | -       | Height of the page header to offset the chat panel (e.g., `65px`)  |

## Development

### Prerequisites

- Node.js 18+
- npm 9+

### Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Lint code
npm run lint

# Fix lint issues
npm run lint:fix

# Format code
npm run format

# Check formatting
npm run format:check
```

### Project Structure

```
rf-chat-widget/
├── src/
│   ├── components/
│   │   ├── ai-elements/    # AI chat UI components (message, reasoning, etc.)
│   │   ├── chat-widget/    # Main chat widget component
│   │   └── ui/             # shadcn/ui base components
│   ├── lib/
│   │   └── utils.ts        # Utility functions (cn helper, etc.)
│   ├── App.tsx             # Root component with Sheet trigger
│   ├── index.css           # Tailwind CSS entry point
│   └── web-components.ts   # Web component registration with Shadow DOM
├── dist/                   # Build output
├── components.json         # shadcn/ui configuration
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript configuration
├── prettier.config.js      # Prettier configuration
├── eslint.config.js        # ESLint configuration
└── package.json
```

### Adding shadcn/ui Components

```bash
npx shadcn@latest add button
npx shadcn@latest add input
npx shadcn@latest add card
```

## Building

```bash
npm run build
```

This generates:

- `dist/index.es.js` - ES module build
- `dist/index.umd.js` - UMD build for script tags
- `dist/index.html` - An Example of how to use this widget in your web page

After building, open `dist/index.html` in a browser to test the widget.

## License

MIT
