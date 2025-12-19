import React from 'react';

/**
 * Home component that serves as the main landing page of the application.
 * It displays a welcome message and a short description centered on the screen.
 */
export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center">
      {/* Hero section with main heading */}
      <h1 className="text-4xl font-bold">Welcome to Test Project</h1>
      
      {/* Optional description below the heading */}
      <p className="text-gray-600 text-lg mt-4">
        This is your test Next.js application
      </p>
    </main>
  );
}
