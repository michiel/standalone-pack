# Commands and Guidelines for standalone-pack

## Build Commands
- `npm run build` - Build the project using webpack
- `npm run package` - Create a standalone package with timestamp in /out directory

## Code Style
- **Formatting**: Use 2-space indentation, no semicolons at line ends
- **Naming**: camelCase for variables/functions, PascalCase for classes
- **Imports**: Group imports by type (external libraries first, then internal)
- **Functions**: Keep functions small and focused on single responsibility
- **Error Handling**: Use consistent error handling with specific error messages
- **Comments**: Only use comments for complex logic, avoid TODOs in production code
- **Node/DOM**: Use modern ES6+ syntax, encapsulate DOM manipulation in functions

## Project Structure
- `/src` - Source JavaScript code
- `/dist` - Webpack output directory
- `/target` - Target HTML/JS files to be packaged
- `/out` - Output directory for packages

This project creates standalone HTML/JS applications that work via `file://` protocol.