# Lumara Labs Website

AI-Powered Supply Chain Intelligence platform website built with React, TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Routing**: React Router
- **Forms**: React Hook Form + Zod
- **Code Quality**: ESLint + Prettier

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint

# Format code
npm run format
```

## Project Structure

```
src/
├── components/     # Reusable UI components
├── sections/       # Page sections (Hero, Problem, Solution, etc.)
├── hooks/          # Custom React hooks
├── utils/          # Utility functions and helpers
└── types/          # TypeScript type definitions
```

## Design System

### Colors

- **Primary Green**: #22c55e (with shades 50-900)
- **Neutral Gray**: #6b7280 (with shades 50-900)
- **Navy**: #0f172a, #1e293b

### Typography

- **Font Family**: Inter (sans-serif), JetBrains Mono (monospace)
- **Font Sizes**: xs (12px) to 6xl (64px)

### Breakpoints

- **sm**: 640px
- **md**: 768px
- **lg**: 1024px
- **xl**: 1280px
- **2xl**: 1536px

## Development

The project uses TypeScript in strict mode for type safety. All components should be properly typed.

## Deployment

### Quick Deploy

The project is configured for deployment on Vercel or Netlify with automatic CI/CD via GitHub Actions.

#### Vercel (Recommended)

1. Push your code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Configure environment variables
4. Deploy!

#### Netlify

1. Push your code to GitHub
2. Import project on [Netlify](https://netlify.com)
3. Configure environment variables
4. Deploy!

### Environment Variables

Required environment variables (see `.env.example`):

```bash
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX  # Optional
```

### Deployment Verification

Before deploying, run the verification script:

```bash
npm run verify-deployment
```

### Documentation

- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Complete deployment guide
- **[DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md)** - Pre/post-deployment checklist

### CI/CD

GitHub Actions workflow automatically:
- Runs linter and type checks
- Builds the project
- Deploys to preview (on PRs)
- Deploys to production (on push to main)

See `.github/workflows/deploy.yml` for configuration.

## License

Private - Lumara Labs
