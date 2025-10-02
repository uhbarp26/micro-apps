# SIYA Micro-Frontends V2

A modern micro-frontend architecture built with Next.js 14, React 18, TypeScript, and Module Federation, featuring the advanced SIYA Design System.

## 🏗️ Architecture Overview

This monorepo combines the **best of both worlds**: the advanced SIYA Design System from micro-apps-v2 with the proven monorepo structure and Module Federation setup from the original micro-frontends implementation.

```
micro-fe-v2/
├── apps/
│   ├── host/           # Shell application (port 3000)
│   └── purchase/       # Purchase microfrontend (port 3001)
├── packages/
│   ├── ui/             # SIYA Design System components
│   ├── data-context/   # Redux state management
│   ├── utils/          # Shared utilities
│   ├── eslint-config/  # ESLint configuration
│   └── typescript-config/ # TypeScript configuration
├── package.json        # Root with Yarn workspaces
├── turbo.json         # Turbo build configuration
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Yarn 1.22+

### Installation

1. Clone and navigate to the project:
```bash
cd /Users/prabhuramachandran/Documents/micro-fe-v2
```

2. Install dependencies for all packages:
```bash
yarn install
```

3. Build the UI package first (required by all apps):
```bash
cd packages/ui
yarn build
```

4. Start development servers:
```bash
# Terminal 1: Start all apps in development mode
yarn dev

# OR start individual apps:
# Terminal 1: Start purchase microfrontend
yarn dev:purchase

# Terminal 2: Start host application
yarn dev:host
```

The applications will be available at:
- **Host App (Shell)**: http://localhost:3000
- **Purchase MFE**: http://localhost:3001

## 📦 Packages

### 🎨 UI Package (@repo/ui)

The SIYA Design System converted to a shared package format:

- **Advanced Components**: Button, Card, Input, DataTable, Badge, Modal
- **Design Tokens**: Colors, typography, spacing, shadows
- **Tailwind Preset**: Custom design system configuration
- **TypeScript**: Full type definitions for all components

```typescript
import { Button, Card, DataTable } from '@repo/ui';
import '@repo/ui/styles';

export function MyComponent() {
  return (
    <Card>
      <Button variant="primary" size="lg">
        Click me
      </Button>
    </Card>
  );
}
```

### 🗃️ Data Context (@repo/data-context)

Redux Toolkit state management with persistence:

- **Redux Toolkit**: Modern Redux with RTK
- **Redux Persist**: Automatic localStorage persistence
- **Type-safe**: Full TypeScript integration
- **Shared State**: Cart and user state across micro-frontends

### 🛠️ Utils (@repo/utils)

Shared utility functions:

- **Number formatting**: Currency and numeric utilities
- **Date helpers**: Date formatting and manipulation
- **Type utilities**: Common TypeScript utilities

## 🏠 Host Application

The shell application built with Next.js 14 and Pages Router:

- **Module Federation Consumer**: Loads remote micro-frontends
- **Shared Layout**: Common navigation and theming
- **Error Boundaries**: Graceful handling of remote failures
- **Redux Provider**: Shared state management

## 🛒 Purchase Microfrontend

Purchase management micro-frontend with Module Federation:

- **Exposed Components**: PurchasePage, PurchaseDashboard
- **Standalone Operation**: Can run independently
- **Shared Dependencies**: Uses design system and state
- **Business Logic**: Purchase orders, vendors, approvals

## 🔧 Module Federation

Advanced Module Federation setup with error handling:

### Host Configuration
```javascript
// apps/host/next.config.js
remotes: {
  purchase: `purchase@${PURCHASE_APP_URL}/_next/static/${location}/remoteEntry.js`,
}
```

### Remote Configuration
```javascript
// apps/purchase/next.config.js
exposes: {
  "./PurchasePage": "./pages/index",
  "./PurchaseDashboard": "./components/PurchaseDashboard",
}
```

## 🏃‍♂️ Development

### Build Commands

```bash
# Build all packages and apps
yarn build

# Build specific app
yarn build:host
yarn build:purchase

# Development mode
yarn dev

# Lint all packages
yarn lint

# Clean all node_modules
yarn clean
```

### Adding New Microfrontends

1. Create new app directory: `apps/new-mfe/`
2. Copy package.json structure from existing apps
3. Configure Module Federation in `next.config.js`
4. Add to Turbo pipeline in root `turbo.json`
5. Import shared packages: `@repo/ui`, `@repo/data-context`, `@repo/utils`

## 🎯 Key Features

### ✅ Advanced Design System
- **Professional component library** with comprehensive variants
- **HSL color system** with semantic tokens
- **Custom animations** and micro-interactions
- **Tailwind preset** for consistent styling

### ✅ Modern Architecture
- **Next.js 14** with Pages Router for proven stability
- **TypeScript** throughout the entire stack
- **Yarn workspaces** for efficient dependency management
- **Turbo** for optimized builds and caching

### ✅ Production-Ready Module Federation
- **Error boundaries** with retry logic
- **Shared dependencies** for optimal bundle sizes
- **Type-safe remotes** with proper TypeScript definitions
- **Development-friendly** error messages

### ✅ Developer Experience
- **Hot reload** across federated modules
- **Shared linting** and TypeScript configuration
- **Automated build pipelines** with proper dependencies
- **Clear documentation** and setup guides

## 🚀 Production Deployment

### Build Order
```bash
# 1. Build UI package (required first)
cd packages/ui && yarn build

# 2. Build all apps
yarn build
```

### Environment Variables
```bash
# apps/host/.env.local
NEXT_PUBLIC_PURCHASE_APP_URL=https://purchase.example.com

# apps/purchase/.env.local
NEXT_PUBLIC_API_BASE_URL=https://api.example.com
```

## 📊 Migration Benefits

This implementation combines the strengths of both previous architectures:

| Feature | Original micro-frontends | micro-apps-v2 | **micro-fe-v2** |
|---------|-------------------------|---------------|-----------------|
| **Design System** | Basic shared packages | Advanced standalone | ✅ **Advanced + Shared** |
| **Architecture** | Proven monorepo | Modern individual | ✅ **Proven + Modern** |
| **Module Federation** | Basic setup | Advanced error handling | ✅ **Advanced + Proven** |
| **Build System** | Turbo monorepo | Individual builds | ✅ **Turbo + Optimized** |
| **State Management** | Redux + Persist | Minimal | ✅ **Redux + Design System** |

## 🤝 Contributing

1. Create feature branches from `main`
2. Follow the established patterns for new components
3. Use the design system components exclusively
4. Run type checking and linting before commits
5. Test Module Federation integration

## 📄 License

MIT License - see individual package.json files for details.

---

**🎉 Successfully migrated micro-apps-v2 to micro-frontends structure with enhanced SIYA Design System!**