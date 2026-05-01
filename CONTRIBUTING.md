# Contributing to TablePoint

Thank you for your interest in contributing to TablePoint! This document provides guidelines and standards for contributing to this project.

## 🎯 Project Overview

TablePoint is a Visual & Contactless Restaurant Ecosystem that bridges the gap between customer phones and kitchen workflow through real-time interfaces.

## 🏗️ Architecture

- **Frontend**: Next.js 16 with TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Real-time**: Supabase WebSockets
- **Deployment**: Vercel

## 📋 Development Standards

### Code Style
- Use TypeScript for all new code
- Follow the existing component structure
- Use meaningful variable and function names
- Add JSDoc comments for complex functions

### Component Structure
```
src/
├── app/                 # Next.js app router
├── components/         # Reusable UI components
│   ├── customer/       # Customer-facing components
│   ├── kitchen/        # Kitchen dashboard components
│   └── admin/          # Admin portal components
├── lib/               # Utilities and configurations
└── supabase/          # Database schema and migrations
```

### Commit Message Format
Follow conventional commits with emojis:
- `feat:` New features
- `fix:` Bug fixes
- `docs:` Documentation changes
- `style:` Code style changes
- `refactor:` Code refactoring
- `test:` Test additions
- `chore:` Maintenance tasks

Examples:
```
feat: 🍔 Add menu item search functionality
fix: 🐛 Resolve table status update issue
docs: 📝 Update API documentation
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account (for production)

### Setup
1. Clone the repository
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env.local`
4. Configure environment variables
5. Run development server: `npm run dev`

## 📱 Testing the Application

### Customer Interface
- Access: `http://localhost:3000/menu?table_id=101`
- Test menu browsing, cart functionality, order placement

### Kitchen Dashboard
- Access: `http://localhost:3000/kitchen`
- Test floor plan visualization, order management

### Admin Portal
- Access: `http://localhost:3000/admin`
- Test menu builder, table manager, analytics

## 🔄 Development Workflow

1. Create a new branch: `git checkout -b feature/your-feature-name`
2. Make your changes following the code standards
3. Test your changes thoroughly
4. Commit with conventional commit message
5. Push to your branch: `git push origin feature/your-feature-name`
6. Create a pull request

## 🐛 Bug Reports

When reporting bugs, please include:
- Description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Environment details
- Screenshots if applicable

## 💡 Feature Requests

Feature requests should:
- Clearly describe the proposed feature
- Explain the use case and benefits
- Consider implementation complexity
- Align with project goals

## 📊 Performance Considerations

- Optimize images for web (Next.js Image component)
- Use React.memo for expensive components
- Implement proper loading states
- Consider mobile performance

## 🔒 Security

- Never commit sensitive information
- Use environment variables for secrets
- Validate user inputs
- Follow Supabase RLS policies

## 📚 Documentation

- Update README.md for major features
- Add inline comments for complex logic
- Update API documentation
- Keep changelog updated

## 🤝 Code Review Process

- All changes require code review
- Review for functionality, style, and standards
- Ensure tests pass
- Verify documentation is updated

## 🎨 UI/UX Guidelines

- Mobile-first responsive design
- Consistent color scheme and typography
- Accessible design principles
- Smooth transitions and micro-interactions

## 📦 Deployment

- Main branch deploys to production via Vercel
- Feature branches deploy to preview environments
- Ensure environment variables are configured
- Test deployment thoroughly

## 🆘 Getting Help

- Create an issue for bugs or questions
- Check existing issues and documentation
- Join our community discussions
- Reach out to maintainers

## 📜 License

By contributing, you agree that your contributions will be licensed under the project's MIT License.

---

Thank you for contributing to TablePoint! Your contributions help make restaurant dining safer and more efficient. 🍽️✨
