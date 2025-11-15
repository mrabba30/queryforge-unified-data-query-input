# QueryForge: Unified Data Query Input

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/mrabba30/queryforge-unified-data-query-input)

QueryForge is a single, advanced, minimalist input component designed for a high-throughput data query platform. It consolidates all necessary query parameters—global time range, value type, value input, table and column selection with overrides, and file saving—into one cohesive, enterprise-grade user experience. The component uses progressive disclosure to maintain a clean, uncluttered interface while providing deep functionality on demand. It is built for performance, supporting large datasets and lists, and is designed with accessibility and responsiveness as core principles.

## Key Features

- **Unified Mega-Input**: A single, clean component for building complex data queries, simplifying the user experience.
- **Advanced Time Range Control**: Set a global time range with presets, and override it on a per-table basis for granular control.
- **Dynamic Value Handling**: Searchable value types (e.g., IP, Phone, IMSI) with live, type-aware validation.
- **Smart Table Selection**: Select up to 80 tables from collapsible, searchable categories. Includes compatibility warnings for time ranges.
- **Granular Column Customization**: A dedicated modal allows users to search, select, and deselect from hundreds of columns for each table.
- **Integrated File Saving**: Seamlessly save query results to an existing file or create a new one directly within the input component.
- **Performance-Optimized**: Built to handle large lists of value types, tables, and columns efficiently.
- **Responsive & Accessible**: Flawless user experience across all device sizes with full keyboard support and ARIA compliance.

## Technology Stack

- **Frontend**: React, Vite, TypeScript
- **UI Framework**: Tailwind CSS with shadcn/ui
- **State Management**: Zustand
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Date/Time**: `react-day-picker`, `date-fns`
- **Deployment**: Cloudflare Workers & Pages

## Getting Started

Follow these instructions to get the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- [Bun](https://bun.sh/) (v1.0 or later)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd queryforge_mega_input
    ```

2.  **Install dependencies:**
    This project uses `bun` for package management.
    ```bash
    bun install
    ```

### Running the Development Server

To start the Vite development server, run the following command:

```bash
bun dev
```

The application will be available at `http://localhost:3000`.

## Project Structure

-   `src/`: Contains all the frontend application code.
    -   `components/`: Reusable React components, including shadcn/ui components.
    -   `hooks/`: Custom React hooks.
    -   `lib/`: Utility functions and libraries.
    -   `pages/`: Top-level page components. The main logic resides in `HomePage.tsx`.
    -   `stores/`: Zustand state management stores.
-   `worker/`: Contains the Cloudflare Worker server-side code.

## Development

The core of the application is the `QueryForge` component, located within `src/pages/HomePage.tsx`. All sub-components and state logic are managed from this central point.

-   **Components**: New UI elements should be created within `src/components/` and composed using shadcn/ui primitives where possible.
-   **Styling**: Styling is handled via Tailwind CSS utility classes. Custom styles and theme variables are defined in `tailwind.config.js` and `src/index.css`.
-   **State Management**: Global application state is managed with Zustand. The main store is defined in `src/stores/queryForgeStore.ts`. When using the store, select only the primitive values needed to prevent unnecessary re-renders.

## Deployment

This project is configured for seamless deployment to the Cloudflare network using Wrangler.

1.  **Login to Cloudflare:**
    If you haven't already, authenticate with your Cloudflare account.
    ```bash
    npx wrangler login
    ```

2.  **Deploy the application:**
    Run the deploy script, which will build the project and deploy it to Cloudflare.
    ```bash
    bun deploy
    ```

Alternatively, you can deploy directly from your GitHub repository.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/mrabba30/queryforge-unified-data-query-input)

## Available Scripts

-   `bun dev`: Starts the local development server.
-   `bun build`: Builds the application for production.
-   `bun deploy`: Deploys the application to Cloudflare Workers.
-   `bun lint`: Runs ESLint to check for code quality issues.