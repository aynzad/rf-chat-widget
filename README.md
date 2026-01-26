# RF Chat Widget

A React-based AI chat widget packaged as a web component for easy integration into any web application.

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
    <link rel="stylesheet" href="./dist/rf-chat-widget.css" />
  </head>
  <body>
    <ai-chat-widget
      initial-message="Hello! How can I help you?"
    ></ai-chat-widget>

    <script type="module" src="./dist/index.es.js"></script>
  </body>
</html>
```

### Attributes

| Attribute         | Type   | Default         | Description              |
| ----------------- | ------ | --------------- | ------------------------ |
| `initial-message` | string | "Hello, world!" | Initial greeting message |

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
│   ├── components/       # React components
│   │   └── ui/          # shadcn/ui components
│   ├── lib/             # Utility functions
│   │   └── utils.ts     # cn() helper for classnames
│   ├── hooks/           # Custom React hooks
│   ├── App.tsx          # Main chat widget component
│   ├── index.css        # Tailwind CSS entry point
│   └── web-components.ts # Web component registration
├── dist/                # Build output
├── example/             # Usage examples
│   └── index.html
├── components.json      # shadcn/ui configuration
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript configuration
├── prettier.config.js   # Prettier configuration
├── eslint.config.js     # ESLint configuration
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
- `dist/rf-chat-widget.css` - Compiled CSS styles

## Testing Locally

After building, open `example/index.html` in a browser to test the widget.

## License

MIT
