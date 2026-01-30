# Next.js Project Structure

## Folder Organization

```
src/
├── app/                          # Next.js App Router
│   ├── (routes)/                 # Route groups for organization
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Home page
│   └── globals.css               # Global styles
│
├── components/                   # React components
│   ├── common/                   # Reusable common components (Button, Badge, etc.)
│   ├── layouts/                  # Layout components (MainLayout, SidebarLayout, etc.)
│   └── ui/                       # UI components (Form, Modal, Card, etc.)
│
├── hooks/                        # Custom React hooks
│   └── useLocalStorage.ts        # Example custom hook
│
├── lib/                          # Utility functions and helpers
│   └── utils/
│       └── cn.ts                 # Class name utility
│
├── services/                     # API calls and external service integration
│   └── api.ts                    # API service methods
│
├── types/                        # TypeScript type definitions
│   └── index.ts                  # Global types and interfaces
│
├── constants/                    # Application constants
│   └── index.ts                  # Constants (API URLs, app names, etc.)
│
└── styles/                       # Global styles (if not using Tailwind)
    └── (reserved for future use)

public/                           # Static assets
├── images/
├── icons/
└── fonts/

```

## Key Directories

### `app/`
- Contains all your routes and page components
- Uses Next.js App Router (folder-based routing)
- `layout.tsx` wraps routes with shared UI
- `page.tsx` is the actual page content

### `components/`
- **common/**: Buttons, badges, spinners, tooltips - things used everywhere
- **layouts/**: Page layouts, navigation wrappers, sidebars
- **ui/**: Complex UI components like forms, modals, dropdowns

### `hooks/`
- Store custom React hooks
- Examples: `useFetch`, `useLocalStorage`, `useTheme`

### `lib/utils/`
- Pure utility functions
- Helpers for formatting, validation, transformation
- No React components here

### `services/`
- API client functions
- External service integrations (auth, payment, etc.)
- Data fetching and caching logic

### `types/`
- Global TypeScript interfaces and types
- Prevents circular dependencies
- Shared across the application

### `constants/`
- Environment variables and config constants
- Magic strings (routes, error messages)
- App metadata

## Best Practices

1. ✅ Keep components small and focused
2. ✅ Use TypeScript for type safety
3. ✅ Organize by feature when the app grows
4. ✅ Use custom hooks to share component logic
5. ✅ Centralize API calls in services
6. ✅ Keep styles close to components or use Tailwind CSS
7. ✅ Use layout groups `(name)` to organize routes without affecting URLs

## Example Route Organization

```
app/
├── layout.tsx                    # Root layout
├── page.tsx                      # Home page
├── (routes)/
│   ├── dashboard/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── settings/
│   │       └── page.tsx
│   └── auth/
│       ├── login/
│       │   └── page.tsx
│       └── register/
│           └── page.tsx
```

This structure scales well and keeps your project organized as it grows!
