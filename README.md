# Ray Travel Frontend

A modern travel booking and tour management application built with React.

## Tech Stack

- **Vite** - Fast build tool and development server
- **TypeScript** - Type-safe JavaScript
- **React** - UI library
- **shadcn-ui** - Accessible component library
- **Tailwind CSS** - Utility-first CSS framework

## Getting Started

### Prerequisites

- Node.js & npm - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

### Installation

```sh
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to the project directory
cd ray-travel-frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run test` - Run tests

## Deployment

For Vercel and **admin on a separate domain** (e.g. `admin.ravlankatravels.com`), see [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for required env (`VITE_API_URL`) and API CORS setup so login and refresh token work.
