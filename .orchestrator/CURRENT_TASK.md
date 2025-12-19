# Current Task: Initialize Next.js project with package.json and all required configuration files

**Task ID:** task-bc3629f0
**Status:** pending
**Priority:** 50

## Description
You need to set up a complete Next.js project from scratch. Follow these exact steps: **Step 1: Create package.json** Create a file named `package.json` in the root directory (/workspace/project) with the following content: ```json { "name": "test-project", "version": "0.1.0", "private": true, "scripts": { "dev": "next dev", "build": "next build", "start": "next start", "lint": "next lint" }, "dependencies": { "react": "^18.3.1", "react-dom": "^18.3.1", "next": "^15.0.0" }, "devDependencies": { "typescript": "^5.7.0", "@types/node": "^20.16.0", "@types/react": "^18.3.0", "@types/react-dom": "^18.3.0", "eslint": "^8.57.0", "eslint-config-next": "^15.0.0" } } ``` **Step 2: Create tsconfig.json** Create a file named `tsconfig.json` in the root directory with this configuration: ```json { "compilerOptions": { "target": "ES2022", "useDefineForClassFields": true, "lib": ["ES2022", "DOM", "DOM.Iterable"], "module": "ESNext", "skipLibCheck": true, "esModuleInterop": true, "allowSyntheticDefaultImports": true, "strict": true, "noImplicitAny": true, "strictNullChecks": true, "strictFunctionTypes": true, "noUnusedLocals": true, "noUnusedParameters": true, "noImplicitReturns": true, "noFallthroughCasesInSwitch": true, "resolveJsonModule": true, "isolatedModules": true, "jsx": "preserve", "incremental": true, "plugins": [ { "name": "next" } ], "paths": { "@/*": ["./*"] } }, "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"], "exclude": ["node_modules"] } ``` **Step 3: Create next.config.ts** Create a file named `next.config.ts` in the root directory: ```typescript import type { NextConfig } from "next"; const nextConfig: NextConfig = {}; export default nextConfig; ``` **Step 4: Create .gitignore** Create a file named `.gitignore` in the root directory: ``` node_modules/ .pnp .pnp.js .next/ out/ build/ .env .env.local .env.development.local .env.test.local .env.production.local .vscode/ .idea/ *.swp *.swo .DS_Store Thumbs.db ``` **Step 5: Create app directory structure** Create the following directories: - `/workspace/project/app` - `/workspace/project/app/api` (for future API routes) **Step 6: Create app/layout.tsx** Create file `app/layout.tsx` with this content: ```typescript import type { Metadata } from "next"; import "./globals.css"; export const metadata: Metadata = { title: "Test Project", "Welcome to test project", }; export default function RootLayout({ children, }: { children: React.ReactNode; }) { return ( <html lang="en"> <body>{children}</body> </html> ); } ``` **Step 7: Create app/page.tsx** Create file `app/page.tsx` with this content: ```typescript export default function Home() { return ( <main className="flex min-h-screen flex-col items-center justify-center p-24"> <h1 className="text-4xl font-bold mb-4">Welcome to Test Project</h1> <p className="text-lg text-gray-600">This is your homepage</p> </main> ); } ``` **Step 8: Create app/globals.css** Create file `app/globals.css` with this content: ```css @tailwind base; @tailwind components; @tailwind utilities; * { margin: 0; padding: 0; box-sizing: border-box; } html, body { height: 100%; } ``` **Step 9: Install dependencies** Run the command: `npm install` in the root directory to install all packages listed in package.json. **Expected Outcome:** After completing all these steps, you will have a fully configured Next.js project with TypeScript support, a homepage that displays "Welcome to Test Project", and all necessary configuration files. You can then run `npm run dev` to start the development server on http://localhost:3000 and see your homepage.

## Instructions
- Complete this task fully before moving to the next
- Write clean, well-documented code
- Follow best practices and project conventions
- Run tests if applicable
- When done, the code will be reviewed

## Notes
- This is an atomic task - focus only on this specific functionality
- Do NOT work on other tasks until this one is complete
- If you need clarification, document assumptions in comments

