# Contributing to Sora Publisher

First off, thank you for considering contributing to Sora Publisher! It's people like you that make Sora Publisher such a great tool.

## Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the existing issues to avoid duplicates. When you create a bug report, include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps to reproduce the problem**
- **Provide specific examples**
- **Describe the behavior you observed and what you expected**
- **Include screenshots if relevant**
- **Note your environment** (OS, Node version, etc.)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, include:

- **Use a clear and descriptive title**
- **Provide a detailed description of the suggested enhancement**
- **Explain why this enhancement would be useful**
- **List any examples of similar features in other tools**

### Pull Requests

1. **Fork the repo** and create your branch from `main`
2. **If you've added code**, add tests
3. **If you've changed APIs**, update the documentation
4. **Ensure the test suite passes**
5. **Make sure your code lints**
6. **Issue that pull request!**

## Development Setup

See [SETUP.md](SETUP.md) for detailed setup instructions.

## Styleguides

### Git Commit Messages

- Use the present tense ("Add feature" not "Added feature")
- Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
- Limit the first line to 72 characters or less
- Reference issues and pull requests liberally after the first line

Examples:
```
feat: Add Instagram Reels support
fix: Resolve watermark detection issue #123
docs: Update API documentation
refactor: Improve video processing pipeline
test: Add tests for caption generation
```

### TypeScript Styleguide

- Use TypeScript for all new code
- Follow the existing code style
- Use meaningful variable names
- Add JSDoc comments for public APIs
- Prefer `const` and `let` over `var`
- Use async/await over promises where possible

### Component Guidelines

- Use functional components with hooks
- Keep components small and focused
- Use TypeScript interfaces for props
- Add prop validation
- Include comments for complex logic

Example:
```typescript
interface VideoPlayerProps {
  videoId: string
  autoPlay?: boolean
  onEnd?: () => void
}

/**
 * VideoPlayer component for displaying processed videos
 * @param props - Component props
 */
export function VideoPlayer({ videoId, autoPlay = false, onEnd }: VideoPlayerProps) {
  // Component logic here
}
```

## Project Structure

```
src/
├── app/              # Next.js pages and API routes
├── components/       # React components
├── lib/
│   ├── services/    # Core business logic
│   └── utils.ts     # Utility functions
├── types/           # TypeScript type definitions
└── prisma/          # Database schema
```

## Testing

We use Jest for testing. Run tests with:

```bash
npm test
```

Write tests for:
- New features
- Bug fixes
- Critical functionality

## Documentation

- Update README.md for new features
- Add JSDoc comments for functions
- Update API documentation
- Include examples in documentation

## Areas for Contribution

Looking for ideas? Here are some areas we'd love help with:

### High Priority
- [ ] Improve watermark detection with ML
- [ ] Add more platform integrations
- [ ] Enhance caption generation with context awareness
- [ ] Implement video analytics dashboard
- [ ] Add batch processing support

### Medium Priority
- [ ] Create mobile app
- [ ] Add video editing features
- [ ] Implement content scheduling
- [ ] Build team collaboration features
- [ ] Add webhook support

### Good First Issues
- [ ] Improve error messages
- [ ] Add more unit tests
- [ ] Update documentation
- [ ] Fix UI/UX issues
- [ ] Add loading states

## Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Project website (when available)

## Questions?

Feel free to open an issue with your question or reach out to the maintainers.

Thank you for contributing! 🎉
