# Contributing to Modern Ecommerce

Thank you for your interest in contributing! This document provides guidelines for contributing to this project.

## Getting Started

1. Fork the repository
2. Clone your fork: \`git clone https://github.com/your-username/ecommerce-website.git\`
3. Create a branch: \`git checkout -b feature/your-feature-name\`
4. Make your changes
5. Push to your fork: \`git push origin feature/your-feature-name\`
6. Open a Pull Request

## Development Setup

See [DEVELOPMENT.md](./DEVELOPMENT.md) for detailed setup instructions.

## Code Style

### TypeScript
- Use TypeScript for all new files
- Avoid \`any\` type when possible
- Use interfaces for component props
- Use types for function parameters

### React Components
- Use functional components with hooks
- Use TypeScript for prop types
- Keep components small and focused
- Use descriptive names

### File Naming
- Components: PascalCase (e.g., \`ProductCard.tsx\`)
- Utilities: camelCase (e.g., \`formatPrice.ts\`)
- Pages: kebab-case or lowercase

### Code Formatting
- Use Prettier for formatting
- Run \`npm run lint\` before committing
- Follow existing code patterns

## Commit Messages

Use conventional commit format:

\`\`\`
feat: add user profile page
fix: resolve cart calculation bug
docs: update README
style: format code with prettier
refactor: improve product card component
test: add cart tests
chore: update dependencies
\`\`\`

## Pull Request Process

1. Update documentation if needed
2. Add tests if applicable
3. Ensure all tests pass
4. Update CHANGELOG.md
5. Request review from maintainers

## Testing

### Manual Testing
- Test on multiple browsers
- Test responsive design
- Test authentication flow
- Test payment integration (use Stripe test mode)

### Automated Testing (Future)
- Write unit tests for utilities
- Write integration tests for API routes
- Write E2E tests for critical flows

## Reporting Bugs

Include:
- Description of the bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots (if applicable)
- Environment details (OS, browser, etc.)

## Feature Requests

Include:
- Description of the feature
- Use case / problem it solves
- Proposed solution
- Alternative solutions considered

## Code Review

All submissions require review. We use GitHub pull requests for this purpose.

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
