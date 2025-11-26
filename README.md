![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=fff) 
![CSS](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=fff) 
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=000) 
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff) 
![SCSS](https://img.shields.io/badge/SCSS-CF649A?logo=sass&logoColor=fff) 
![LESS](https://img.shields.io/badge/LESS-1D365D?logo=less&logoColor=fff) 
![ESLint](https://img.shields.io/badge/ESLint-4B32C3?logo=eslint&logoColor=fff) 
![Babel](https://img.shields.io/badge/Babel-F9DC3E?logo=babel&logoColor=000) 
![Webpack](https://img.shields.io/badge/Webpack-8DD6F9?logo=webpack&logoColor=000) 
![npm](https://img.shields.io/badge/npm-CB3837?logo=npm&logoColor=fff)

# Webpack Advanced Configuration Project

A comprehensive Webpack configuration supporting modern web development with TypeScript, CSS preprocessors, Babel transpilation, ESLint code checking, and bundle analysis.

## Features

- ✅ **DevServer** - Automatic page reload on code changes
- ✅ **CSS Support** - External CSS files with extraction
- ✅ **Preprocessors** - LESS and Sass/SCSS support
- ✅ **TypeScript** - Full TypeScript compilation
- ✅ **Babel** - JavaScript transpilation for older browsers
- ✅ **ESLint** - Code quality checking
- ✅ **Bundle Analyzer** - Visual representation of bundle size and content

## Project Structure

```
project-root/
├── src/
│   ├── index.ts              # Main TypeScript entry point
│   ├── styles/
│   │   ├── main.css          # Regular CSS
│   │   ├── theme.scss        # Sass/SCSS styles
│   │   └── components.less   # LESS styles
│   ├── components/
│   │   └── example.ts        # Example TypeScript component
│   └── utils/
│       └── helpers.ts        # Utility functions
├── public/
│   └── index.html            # HTML template
├── dist/                     # Build output (generated)
├── webpack.config.js         # Webpack configuration
├── babel.config.js           # Babel configuration
├── .eslintrc.js              # ESLint configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Project dependencies
```

## Installation

1. Clone the repository:
```bash
git clone <github.com/mihuilsu/homework-35>
cd <homework-35>
```

2. Install dependencies:
```bash
npm install
```

## Available Scripts

### Development
```bash
npm start
```
Starts the development server with hot reloading at 
`http://localhost:8080`

### Production Build
```bash
npm run build
```
Creates optimized production build in the `dist` folder

### Bundle Analysis
```bash
npm run analyze
```
Builds the project and opens bundle analyzer visualization

### Code Linting
```bash
npm run lint
```
Runs ESLint to check code quality

```bash
npm run lint:fix
```
Automatically fixes ESLint errors where possible

### Type Checking
```bash
npm run type-check
```
Runs TypeScript compiler for type checking without emitting files

## Configuration Details

### Webpack Features

- **Mode-specific builds**: Separate configurations for development and production
- **Source maps**: Full source maps in development, source maps in production
- **Code splitting**: Automatic vendor code splitting
- **Asset optimization**: Image and font handling with asset modules
- **Hot Module Replacement (HMR)**: Enabled in development mode

### CSS Processing

- CSS files are extracted into separate files
- PostCSS with autoprefixer for vendor prefixes
- SCSS/Sass support via sass-loader
- LESS support via less-loader
- CSS minification in production

### TypeScript

- Configured for ES2020+ features
- Strict type checking enabled
- Source maps for debugging
- Module resolution for clean imports

### Babel

- Preset-env for browser compatibility
- Targets modern browsers (> 0.25% market share)
- TypeScript preset included
- Class properties and optional chaining support

### ESLint

- TypeScript ESLint parser
- Recommended rules for TypeScript
- Prettier integration for code formatting
- Automatic fixing capabilities

## Browser Support

The build targets browsers with:
- More than 0.25% market share
- Not dead browsers
- Not IE 11

You can adjust this in `.browserslistrc` or `package.json`.

## Environment Variables

Create a `.env` file in the root directory for environment-specific variables:

```env
NODE_ENV=development
PORT=8080
```

## Production Optimization

The production build includes:
- Minification of JavaScript and CSS
- Tree shaking to remove unused code
- Asset optimization and compression
- Long-term caching with content hashing
- Split chunks for better caching strategy

## Troubleshooting

### Port Already in Use
If port 8080 is occupied, modify the port in `webpack.config.js` under `devServer.port`

### TypeScript Errors
Run `npm run type-check` to see detailed TypeScript errors

### Build Errors
Check that all dependencies are installed: `npm install`

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Submit a pull request

## License

MIT License - feel free to use this project for learning and development.

## Additional Resources

- [Webpack Documentation](https://webpack.js.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Babel Documentation](https://babeljs.io/docs/)
- [ESLint Rules](https://eslint.org/docs/rules/)
