# RangeMaster Demo

A poker range visualization tool that displays a canvas-based grid representing poker hand actions. This interactive demo allows users to visualize poker strategies through a color-coded grid system showing different actions (FOLD, CALL, RAISE, and MIX combinations).

## Demo / Screenshot

![RangeMaster Demo Screenshot](https://raw.githubusercontent.com/hafizmuhammadaslam10/upload-public-assets/master/rangemaster-demo/s2.jpg)

## Features

- **Interactive Canvas Grid**: 13×13 grid visualization using HTML5 Canvas
- **Color-Coded Actions**: 
  - 🔴 **FOLD** (Red) - Indicates folding action
  - 🟡 **CALL** (Yellow) - Indicates calling action
  - 🟢 **RAISE** (Green) - Indicates raising action
  - 🟠 **MIX** - Blended colors showing mixed strategies with raise/call percentages
- **Hover Information**: Real-time action details displayed on mouse hover
- **High-DPI Support**: Optimized rendering for retina displays
- **Random Strategy Generation**: Generates random action distributions for demonstration purposes

## Tech Stack

- **React** ^19.1.1 - UI library
- **TypeScript** ~5.9.3 - Type-safe JavaScript
- **Vite** ^7.1.7 - Build tool and dev server
- **ESLint** ^9.36.0 - Code linting
- **HTML5 Canvas API** - Grid rendering and visualization

### Development Tools

- `@vitejs/plugin-react` - React plugin for Vite
- `typescript-eslint` - TypeScript ESLint integration
- `eslint-plugin-react-hooks` - React Hooks linting rules
- `eslint-plugin-react-refresh` - React Fast Refresh support

## Installation

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** or **yarn** package manager

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd rangemaster-demo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Verify installation**
   ```bash
   npm run lint
   ```

## Environment Variables

This project does not require any environment variables for basic functionality. All configuration is handled through the application code.

## Usage

### Development Mode

Start the development server with hot module replacement (HMR):

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the next available port).

### Production Build

Build the application for production:

```bash
npm run build
```

The optimized production build will be created in the `dist` directory.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

### Linting

Run ESLint to check code quality:

```bash
npm run lint
```

## API / Modules Overview

This is a frontend-only application with no backend API. The main components are:

### Core Modules

- **`App.tsx`** - Main application component containing:
  - Canvas grid rendering logic
  - Cell action state management
  - Color blending algorithm for MIX actions
  - Mouse hover event handling

- **`main.tsx`** - Application entry point with React StrictMode

### Configuration Files

- **`vite.config.ts`** - Vite build configuration
- **`tsconfig.json`** - TypeScript compiler configuration
- **`eslint.config.js`** - ESLint linting rules

## Folder Structure

```
rangemaster-demo/
├── public/                 # Static assets
│   └── vite.svg           # Favicon
├── src/
│   ├── assets/            # Application assets
│   │   └── react.svg      # React logo
│   ├── App.tsx            # Main application component
│   ├── App.css            # Application styles
│   ├── main.tsx           # Application entry point
│   └── index.css          # Global styles
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
├── vite.config.ts         # Vite configuration
├── tsconfig.json          # TypeScript configuration
├── eslint.config.js       # ESLint configuration
└── README.md              # Project documentation
```

### Key Directories

- **`src/`** - Source code directory containing all React components and application logic
- **`public/`** - Public static assets served directly
- **`dist/`** - Production build output (generated after build)

## Contributing

Contributions are welcome! Please follow these guidelines:

### Getting Started

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Ensure code passes linting (`npm run lint`)
5. Commit your changes (`git commit -m 'Add some amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

### Code Style

- Follow TypeScript best practices
- Use React hooks appropriately
- Ensure all code passes ESLint checks
- Maintain consistent code formatting
- Add comments for complex logic

### Development Guidelines

- Write clear, descriptive commit messages
- Test your changes locally before submitting
- Update documentation if adding new features
- Keep the codebase clean and maintainable

## License

This project is licensed under the MIT License.

## Author / Credits

Developed by [Your Name or Team Name]

---

**Note:** This is a demo application showcasing poker range visualization. For production use, consider adding features like:
- Data persistence
- Custom range editing
- Import/export functionality
- Additional visualization modes
- Backend integration for strategy storage
