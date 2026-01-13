# Compliance Document Editor

A high-performance document editor built for handling large compliance documents with virtualized rendering, real-time editing, commenting, and AI-assisted content generation.

## Features

- **Virtualized Rendering**: Efficiently handles documents with thousands of blocks using `react-window` with dynamic row heights
- **Block-based Editing**: Edit headings, paragraphs, lists, tables, and sections inline
- **Comment System**: Add and manage comments on specific document blocks
- **AI Assist Panel**: Transform content with AI-powered actions:
  - Improve wording
  - Make formal
  - Summarize
  - Expand content
- **Undo Functionality**: Revert changes with undo support
- **Dynamic Document Generation**: Generate test documents of configurable size (100-50,000 blocks)
- **Hierarchical Structure**: Support for nested blocks with parent-child relationships

## Tech Stack

- **React 19** with TypeScript
- **Vite** for build tooling and HMR
- **react-window** for virtual scrolling and performance optimization
- **Tailwind CSS** for styling
- **React Compiler** enabled for optimized rendering

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
